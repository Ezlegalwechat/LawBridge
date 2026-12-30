"""End-to-end exercise with a fake OpenAI HTTPS connection and isolated accounts."""
import json, os, tempfile
from unittest.mock import patch
from threading import Thread
from waitress import create_server
from playwright.sync_api import sync_playwright

temp=tempfile.TemporaryDirectory()
os.environ.update(LB_DATA=temp.name,LB_HOSTED='0',OPENAI_API_KEY='fake-test-secret',LB_AI_USERS='4')
os.environ.pop('RENDER',None)
import dispute_ai
from app import app,data
app.testing=True
accounts=(data/'pilot-logins.txt').read_text().splitlines()
def sign_in(n):
    c=app.test_client()
    email,password=accounts[n-1].split()
    c.post('/account/login',data=dict(email=email,password=password),headers={'X-CSRF':c.get('/state').json['csrf']})
    return c

body=dict(consent=True,topic=0,scope=0,lang='en',background='Fictional pay dispute',
          amounts=['3200','800','400','1800','2200'],turns=[dict(side=0,text='My payment was late')])
def post(c,payload):
    return c.post('/dispute/reply',json=payload,headers={'X-CSRF':c.get('/state').json['csrf']})
with patch('dispute_ai.http.client.HTTPSConnection') as https:
    c=sign_in(4)
    assert post(app.test_client(),body).status_code==403
    assert post(sign_in(1),body).status_code==403
    assert c.post('/dispute/reply',json=body).status_code==403
    for changes in (dict(consent=False),dict(turns=body['turns']*6),dict(amounts=['0']*5),dict(topic=-1)):
        assert post(c,dict(body,**changes)).status_code==400
    with patch.dict(os.environ,OPENAI_API_KEY=''):
        assert not c.get('/state').json['openai']
        assert post(c,body).status_code==403
    assert not https.called
    case=dispute_ai.exercise(dict(body,topic=1,lang='zh',turns=[dict(side=1,text='deposit')]))
    assert case['opponent']=='tenant' and list(case['notes'])==['SCT']
    assert case['SGD']['half_deduction']=='2200.00'
    connection=https.return_value
    response=connection.getresponse.return_value
    response.status=200
    response.read.return_value=b'{"status":"incomplete"}'
    with patch('dispute_ai.reserve',return_value=True):
        assert post(c,body).status_code==503
    answer={k:'Simulated '+k for k in dispute_ai.FIELDS}
    answer['question']='<b>Which payslip?</b>'
    response.read.return_value=json.dumps({'status':'completed','output':[{'type':'reasoning'},
        {'type':'message','content':[{'type':'output_text','text':json.dumps(answer)}]}]}).encode()
    server=create_server(app,host='127.0.0.1',port=0)
    Thread(target=server.run,daemon=True).start()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='msedge')
        page=browser.new_page()
        page.set_default_timeout(25000)
        page.on('pageerror',lambda e: print('Browser error',e))
        page.on('dialog',lambda d: (print(d.message),d.dismiss()))
        page.goto('http://127.0.0.1:'+str(server.effective_port)+'/#dispute')
        page.wait_for_selector('.lab')
        assert not page.locator('[name=cloud]').count()
        page.click('nav [data-do=login]')
        email,password=accounts[3].split()
        page.fill('[name=email]',email)
        page.fill('[name=password]',password)
        page.click('dialog form button')
        page.wait_for_selector('.desk')
        page.click('a[href="#dispute"]')
        page.check('[name=cloud]')
        page.fill('[name=position]','I completed all the shifts.')
        page.click('[data-path=debate] .primary')
        page.wait_for_selector('.ai-reply')
        assert not page.locator('.ai-reply b').count()
        assert not page.is_checked('[name=cloud]')
        assert page.locator('.ai-reply a').count()==2
        assert 'fake-test-secret' not in page.content()
        sent=json.loads(connection.request.call_args.kwargs['body'])
        assert sent['store'] is False and email not in str(sent)
        assert json.loads(sent['input'])['opponent']=='employer'
        assert connection.request.call_args.args==('POST','/v1/responses')
        assert https.call_args.args[0]=='api.openai.com'
        with patch('dispute_ai.reserve',return_value=False):
            page.check('[name=cloud]')
            page.fill('[name=position]','What about the schedule?')
            page.click('[data-path=debate] .primary')
            page.get_by_text('Request limit reached.',exact=False).first.wait_for()
        browser.close()
    server.close()
print('Dispute AI verification passed with simulated API responses.')
