import os, tempfile, re, secrets, sqlite3, subprocess, sys
from pathlib import Path
from unittest.mock import patch
from cryptography.fernet import Fernet

with tempfile.TemporaryDirectory() as temp:
    os.environ.pop('RENDER',None)
    os.environ.update(LB_DATA=str(Path(temp)/'db'),LB_HOSTED='1',LB_MASTER_SECRET=secrets.token_hex(32),
        LB_SMTP_USER='test',LB_SMTP_PASSWORD='fake',LB_FROM='from@example.test',LB_SMTP_HOST='example.test',
        LB_BACKUP_DIR=str(Path(temp)/'backup'),LB_BACKUP_KEY=Fernet.generate_key().decode())
    from app import app, pyotp, db, snapshot, scan_file
    app.testing=True
    client=app.test_client()
    url='https://lawbridge.app'
    def state():
        return client.get('/state',base_url=url).get_json()
    def post(action,status=200,**fields):
        result=client.post('/'+action,base_url=url,headers={'X-CSRF':state()['csrf']},data=fields)
        assert result.status_code==status, result.data
        return result.get_json()
    email='operator@example.test'
    password=secrets.token_hex(16)
    def code(purpose):
        with patch('protection.smtplib.SMTP_SSL') as server:
            assert post('account/code',email=email,purpose=purpose)['sent']
            msg=server.return_value.__enter__.return_value.send_message.call_args.args[0]
            return re.search(r'\d{8}',msg.get_content())[0]
    first=code('register')
    fields=dict(email=email,password=password,name='Pilot operator',type='client')
    assert post('account/register',code='wrong',**fields)['error']
    assert post('account/register',code=first,**fields)=={}
    assert state()['me']['verified']
    post('operator',403,person='any',decision='restore')
    recovery=code('reset')
    fields.update(password=secrets.token_hex(18))
    assert post('account/reset',code=recovery,**fields)['reset']
    assert not state().get('me')
    assert post('account/reset',code=recovery,**fields)['error']
    assert post('account/login',email=email,password=password)['error']
    assert post('account/login',**fields)=={}
    secret=post('account/setup')['secret']
    assert post('account/enable',otp=pyotp.TOTP(secret).now(),**fields)=={}
    subprocess.run([sys.executable,'app.py','admin'],text=True,input=email+'\n',check=True)
    assert not state().get('me')
    with patch('app.time.time',return_value=__import__('time').time()+60):
        otp=pyotp.TOTP(secret).at(__import__('time').time())
        assert post('account/login',otp=otp,**fields)=={}
        assert state()['counts']['Accounts']==1
    with patch.dict(os.environ,LB_CLAMDSCAN='dummy'):
        with patch('protection.subprocess.run') as scanner:
            scanner.return_value.returncode=1
            assert not scan_file(b'example')
            scanner.return_value.returncode=0
            assert scan_file(b'example')
    target=snapshot(db(),Path(os.environ['LB_DATA']))
    restored=sqlite3.connect(':memory:')
    restored.deserialize(Fernet(os.environ['LB_BACKUP_KEY']).decrypt(target.read_bytes()))
    assert restored.execute('select count(*) from users').fetchone()[0]==1
    restored.close()
    print('Verified email, recovery, administrator access, simulated scanning and backup restore passed')
