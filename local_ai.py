"""Optional local-only OpenAI demo. Never write a credential to disk."""
import getpass
import os
import sys
import warnings

def main():
    if os.getenv('LB_HOSTED')=='1' or os.getenv('RENDER')=='true':
        sys.exit('The demo launcher is for a local computer only.')
    if not sys.stdin.isatty():
        sys.exit('Run this launcher from an interactive terminal.')
    from app import app, db, get, serve
    from contextlib import closing
    with closing(db()) as conn:
        user=get(conn,'users','4')
        if not user or not user.get('demo') or user['role']!='client':
            sys.exit('The local practice account is unavailable.')
    print('OpenAI API usage may incur charges. Only use fictional facts.')
    print('The key stays in this process. Leave it blank to cancel.')
    with warnings.catch_warnings():
        warnings.simplefilter('error',getpass.GetPassWarning)
        secret=getpass.getpass('OpenAI API key (hidden): ').strip()
    if not secret:
        return
    if not secret.isascii() or not secret.isprintable() or ' ' in secret:
        sys.exit('Invalid key format.')
    os.environ['OPENAI_API_KEY']=secret
    os.environ['LB_AI_USERS']='4'
    print('Open http://127.0.0.1:8079/#dispute')
    print('Sign in as',user['email'],'using private/pilot-logins.txt.')
    print('Open Dispute room from the dashboard. Tick Use OpenAI for this round to send a request.')
    print('Press Ctrl+C to stop the service.')
    serve(app,host='127.0.0.1',port=8079,max_request_body_size=6500000)

if __name__=='__main__':
    main()
