"""Operator-configured services. No messages are sent until SMTP is configured."""
import hashlib
import hmac
import os
import secrets
import smtplib
import sqlite3
import ssl
import subprocess
import time
from email.message import EmailMessage
from contextlib import closing
from flask import current_app

def mail_ready():
    return all(os.getenv(k) for k in ('LB_SMTP_HOST','LB_SMTP_USER','LB_SMTP_PASSWORD','LB_FROM'))

def digest(text):
    return hmac.new(current_app.secret_key,text.encode(),hashlib.sha256).hexdigest()

def issue_code(c,email,purpose):
    c.execute('create table if not exists codes (account text primary key, value text, expires integer, tries integer)')
    stamp=int(time.time())
    c.execute('delete from codes where expires<=?',(stamp,))
    key=digest(purpose+'|'+email)
    if c.execute('select 1 from codes where account=? and expires>?',(key,stamp+540)).fetchone():
        return dict(error='Wait a minute before requesting another code.')
    code=f'{secrets.randbelow(100000000):08d}'
    message=EmailMessage()
    message['To']=email
    message['From']=os.environ['LB_FROM']
    message['Subject']='LawBridge account confirmation'
    message.set_content(f'Your code for {purpose} is {code}. It expires in ten minutes. Never share it. Ignore unsolicited requests.')
    try:
        with smtplib.SMTP_SSL(os.environ['LB_SMTP_HOST'],int(os.getenv('LB_SMTP_PORT','465')),
                               timeout=6,context=ssl.create_default_context()) as client:
            client.login(os.environ['LB_SMTP_USER'],os.environ['LB_SMTP_PASSWORD'])
            client.send_message(message)
    except (OSError,ValueError,smtplib.SMTPException):
        return dict(error='Mail service unavailable. Please try later.')
    c.execute('insert or replace into codes values(?,?,?,5)',(key,digest(key+code),stamp+600))
    return dict(sent=True)

def use_code(c,email,purpose,code):
    key=digest(purpose+'|'+email)
    if not c.execute("select 1 from sqlite_master where name='codes'").fetchone():
        return False
    row=c.execute('select value from codes where account=? and tries>0 and expires>?',(key,int(time.time()))).fetchone()
    if not row:return False
    if not secrets.compare_digest(row[0],digest(key+code)):
        c.execute('update codes set tries=tries-1 where account=?',(key,))
        return False
    c.execute('delete from codes where account=?',(key,))
    return True

def scan_file(content):
    scanner=os.getenv('LB_CLAMDSCAN')
    if not scanner:return os.getenv('LB_REQUIRE_SCAN')!='1'
    try:
        return subprocess.run([scanner,'--no-summary','-'],input=content,stdout=subprocess.DEVNULL,
                              stderr=subprocess.DEVNULL,timeout=8).returncode==0
    except (subprocess.TimeoutExpired,OSError):
        return False

def snapshot(source,data):
    from cryptography.fernet import Fernet
    from pathlib import Path
    folder=Path(os.environ['LB_BACKUP_DIR']).resolve()
    if not folder.is_absolute() or folder.is_relative_to(data.resolve()):
        raise ValueError('Choose a separate backup location')
    cipher=Fernet(os.environ['LB_BACKUP_KEY'].encode())
    folder.mkdir(exist_ok=True,parents=True)
    with closing(source),closing(sqlite3.connect(':memory:')) as copy:
        source.backup(copy)
        if copy.execute('pragma integrity_check').fetchone()[0]!='ok':
            raise RuntimeError('Database failed integrity check')
        blob=cipher.encrypt(copy.serialize())
    path=folder/('lawbridge-'+str(time.time_ns())+'.backup')
    with path.open('xb') as out:
        out.write(blob)
    return path
