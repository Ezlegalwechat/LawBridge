"""Isolated smoke test using only disposable pilot accounts and storage."""
import os, secrets, subprocess, sys, tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as temp:
    os.environ.pop('RENDER',None)
    os.environ.update(LB_HOSTED='1',LB_MASTER_SECRET=secrets.token_hex(32),LB_DATA=temp,
                      RENDER_EXTERNAL_HOSTNAME='test.onrender.com')
    from app import app
    app.testing=True
    base='https://lawbridge.app'
    def state(client):
        return client.get('/state',base_url=base).get_json()
    def post(client,path,**form):
        response=client.post('/'+path,data=form,base_url=base,
                             headers={'X-CSRF':state(client)['csrf']})
        assert response.status_code==200 and 'error' not in response.json, response.data
        return response.json
    client=app.test_client()
    pro=app.test_client()
    assert client.get('/healthz',base_url='https://test.onrender.com').status_code==200
    assert client.get('/state',base_url='https://example.org').status_code==400
    assert b'data-preview' not in client.get('/',base_url=base).data
    assert state(client)['lawyers']==[]
    cookie=client.get_cookie('__Host-lawbridge',domain='lawbridge.app')
    assert cookie.secure and cookie.http_only and cookie.same_site=='Strict'
    assert not (Path(temp)/'pilot-logins.txt').exists()
    assert not (Path(temp)/'key').exists()
    password=secrets.token_hex(12)
    post(pro,'account/register',type='professional',name='Fictional Lead',
         email='lead@example.test',password=password,category='Advocate & Solicitor',
         listing='Test firm',profile='Private sample credentials')
    assert state(pro)['me']['role']=='pending'
    subprocess.run([sys.executable,'app.py','review'],input='lawyer\ntestfirm\n',
                   text=True,check=True,capture_output=True)
    assert 'me' not in state(pro)
    post(pro,'account/login',email='lead@example.test',password=password)
    import pyotp
    assert state(pro)['me']['locked']
    assert pro.post('/matter/entry',base_url=base,headers={'X-CSRF':state(pro)['csrf']}).status_code==403
    key=post(pro,'account/setup')['secret']
    post(pro,'account/enable',email='lead@example.test',password=password,otp=pyotp.TOTP(key).now())
    assert not state(pro)['me']['locked']
    post(client,'account/register',type='client',name='Fictional Client',
         email='client@example.test',password=password)
    lead=state(client)['lawyers'][0]
    mid=post(client,'matter/enquire',subject='Test enquiry',party='Sample Company',
             when='2027-01-08T11:00',lawyer=lead['id'])['mid']
    post(pro,'matter/offer',mid=mid,check='Test clearance',text='Fictional terms')
    post(client,'matter/accept',mid=mid)
    post(client,'matter/message',mid=mid,text='Test message')
    subprocess.run([sys.executable,'-c',
        "import app; assert app.rows(app.db(),'cases')[0]['events'][-1]['text']=='Test message'"],check=True)
    bad=subprocess.run([sys.executable,'-c','import app'],capture_output=True,
                       env=dict(os.environ,LB_MASTER_SECRET=secrets.token_hex(32)))
    assert bad.returncode!=0
    print('Hosted configuration, directory approval, consultation, restart and key checks passed')
