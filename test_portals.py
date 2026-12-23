import os,tempfile,io
temp=tempfile.TemporaryDirectory()
os.environ['LB_DATA']=temp.name
from app import app,data,pyotp
app.testing=True
def state(c):
    return c.get('/state').get_json()
def post(c,path,code=200,**kw):
    r=c.post('/'+path,data=kw,headers={'X-CSRF':state(c)['csrf']})
    assert r.status_code==code,(path,r.status_code,r.data[:100])
    if code==200:
        assert 'error' not in r.json,r.json
        return r.json
def login(n):
    c=app.test_client()
    email,pw=(data/'pilot-logins.txt').read_text().splitlines()[n-1].split()
    post(c,'account/login',email=email,password=pw)
    return c
a,b,s,x=map(login,range(1,5))
y=app.test_client()
pw='long enough for test'
post(y,'account/register',type='client',name='Another',email='new@example.test',password=pw)
assert not state(y)['cases']
assert y.post('/matter/enquire').status_code==403
mid=post(x,'matter/enquire',lawyer='1',subject='Fictional records',party='Test firm',when='Tuesday')['mid']
def act(c,action,code=200,**kw):
    return post(c,'matter/'+action,code,mid=mid,**kw)
def events(c):
    return next(m for m in state(c)['cases'] if m['id']==mid)['events']
act(x,'upload',403)
act(x,'accept',403)
act(b,'offer',403)
act(a,'offer',check='internal clearance',text='terms')
act(x,'accept')
act(x,'upload',file=(io.BytesIO(b'Example invoice'),'invoice.txt'))
fid=events(x)[-1]['file']
url='/file/'+mid+'/'+fid
for client in [b,s,y,app.test_client()]:
    assert client.get(url).status_code==403
assert a.get(url).data==b'Example invoice'
act(a,'team',member='3')
assert s.get(url).status_code==200
act(a,'entry',kind='Task',owner='3',text='Check the invoice')
assert events(s)[-1]['assignee']=='Kai Lee'
act(a,'entry',403,kind='Task',owner='2',text='Wrong firm')
assert all('pages' not in e and 'digest' not in e for e in events(x))
from unittest.mock import patch
os.environ['LB_MODEL']='test'
with patch('app.generate',return_value='0'):
    assert post(x,'guide-match',question='pay')['guide']==0
with patch('app.generate',return_value='unsupported output'):
    assert post(x,'guide-match',question='pay')['guide'] is None
with patch('app.generate',return_value='unverified sample') as model:
    for blocked in (x,y,b):
        post(blocked,'assist',403,mid=mid,task='Evidence review',text='dates')
    assert not model.called
    assert post(s,'assist',mid=mid,task='Evidence review',text='dates')['suggestion']=='unverified sample'
    assert 'Example invoice' in model.call_args.args[0]
act(s,'entry',kind='Draft',text='private content')
eid=events(s)[-1]['id']
act(s,'approve',403,eid=eid,text='unreviewed')
act(x,'approve',403,eid=eid,text='unreviewed')
act(a,'approve',eid=eid,text='released')
act(s,'upload',file=(io.BytesIO(b'private file'),'note.txt'),share='on')
assert x.get('/file/'+mid+'/'+events(s)[-1]['file']).status_code==403
assert 'private content' not in str(events(x)) and 'internal clearance' not in str(events(x))
assert events(x)[-1]['text']=='released'
act(a,'team',member='3')
assert s.get(url).status_code==403
act(a,'entry',400,kind='Timeline',ref='missing',text='May')
act(a,'entry',kind='Timeline',ref=next(e['id'] for e in events(x) if e.get('file'))+' p.1',text='Check May',due='2026-05-01T12:00')
act(a,'verify',eid=events(a)[-1]['id'])
assert events(a)[-1]['done']
entry=events(a)[-1]['id']
act(x,'correct',403,eid=entry,text='Edit')
act(a,'correct',eid=entry,text='Corrected date',due='2026-05-02T12:00')
assert not events(a)[-2]['done'] and events(a)[-1]['kind']=='Timeline revision'
assert all(e['kind']!='Timeline revision' for e in events(x))
act(a,'close')
act(x,'message',403,text='closed')
secret=post(y,'account/setup')['secret']
post(y,'account/enable',email='new@example.test',password=pw,otp=pyotp.TOTP(secret).now())
assert state(y)['me']['mfa']
post(y,'account/logout')
assert 'me' not in state(y)
from app import db,get,save
candidate=app.test_client()
post(candidate,'account/register',email='pro@example.test',password=pw,type='professional',
     category='Paralegal',name='Tester',listing='Harbour Legal',profile='private-test-credential')
assert state(candidate)['me']['role']=='pending'
assert 'private-test-credential' not in str(state(candidate))
assert candidate.get(url).status_code==403
person=state(candidate)['me']['id']
with __import__('contextlib').closing(db()) as c, c:
    applicant=get(c,'users',person)
    applicant.update(role='staff',firm_id='verified-other')
    save(c,'users',applicant)
assert person not in [t['id'] for t in state(a)['team']]
with __import__('contextlib').closing(db()) as c, c:
    applicant.update(role='lawyer')
    save(c,'users',applicant)
assert 'private-test-credential' not in str(state(app.test_client()))
assert 'Harbour Legal'==next(t['profile'] for t in state(x)['lawyers'] if t['id']==person)
assert app.test_client().get('/private/pilot-logins.txt').status_code==404
assert x.get('/state').headers['Cache-Control']=='no-store'
print('Passed portal workflow, access, file isolation, approval, timeline, closure, MFA and CSRF checks')
