function preferences(){
 document.body.classList.toggle('night',localStorage.night==='true')
 document.body.classList.toggle('larger',localStorage.larger==='true')
}
function siteFooter(){
 preferences()
 $('footer').innerHTML=`<div class="foot-links">
 <div class="foot-brand"><a href="#home" class="logo"><span class="brand-icon"></span><span class="brand-word">LawBridge</span></a><p>${T('Singapore legal information in English and Chinese.','提供中英双语的新加坡法律信息。')}</p></div>
 <div><b>${T('Resources','资源')}</b>${link('guides',titles()[1])}${link('templates',titles()[3])}${link('guides/saved',T('Saved guides','收藏指南'))}</div>
 <div><b>${T('Platform','平台')}</b>${link('tour',T('Guided tour','使用演示'))}${link('cases',T('Client portal','客户门户'))}${link('pro',T('Professional portal','专业门户'))}</div>
 <div><b>${T('Preferences','偏好设置')}</b>${btn('night',T('Light / dark','日间 / 夜间'),'','plain')+btn('larger',T('Text size A+','字体 A+'),'','plain')}</div></div>
 <div class="foot-base"><small>© ${new Date().getFullYear()} LawBridge Singapore</small><div class="row">${btn('privacy',T('Security & privacy','安全与隐私'),'','plain')+btn('terms',T('Terms of use','使用条款'),'','plain')}</div></div>
 <small>${T('LawBridge provides general legal information. For advice on your circumstances, consult a qualified lawyer.','LawBridge 提供一般法律信息。如需针对个人情况的法律意见，请咨询合资格律师。')}</small>`
}
function saveNotes(text,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
 a.download=name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function guided(i){
 const ready=[...document.querySelectorAll('dialog .guide-body input[type=checkbox]')].map(el=>el.checked)
 const a=guides[i]
 pop(T('Prepare for your consultation','准备咨询'),`<small>${T('Guided questions · Fictional examples only. Answers stay on this page.','引导式问题 · 仅限虚构示例。答案仅留在此页面。')}</small>
 <div id="prep"><h3>${a[zh?4:3]}</h3>
 ${input('start',T('When did the issue begin?','问题何时开始？'),'date','',false)}
 ${input('goal',T('What would you like to resolve?','您想解决什么问题？'),'text','',false)}
 <strong>${T('Which records do you have?','您有哪些记录？')}</strong>
 ${a[7+Number(zh)].split('|').map(x=>check('ready',x)).join('')}
 ${btn('summary',T('Prepare my summary','生成摘要'),i,'primary')}</div>`)
 document.querySelectorAll('#prep input[type=checkbox]').forEach((el,n)=>el.checked=!!ready[n])
}
function summary(i){
 const a=guides[i]
 const notes=[a[zh?4:3],...[...document.querySelectorAll('#prep label')].map(l=>{
 const field=l.querySelector('input')
 return field.type=='checkbox'?(field.checked?T('Ready','已有'):T('To collect','待收集'))+' · '+l.textContent.trim():l.textContent.trim()+' · '+(field.value||T('Unknown','不确定'))
 }),a[6]+' '+a[5]].join('\n')
 pop(T('Meeting notes','会面记录'),area(T('Review and edit','查看并编辑'),notes)+btn('save',T('Download notes','下载笔记'))+' '+link('lawyers/'+i,T('Find a lawyer →','寻找律师 →')))
}
function extraClick(a,v,b){
 if(a==='walk'){
  $('#lesson').textContent=lesson(+v)
  for(const el of document.querySelectorAll('[data-do=walk]'))el.classList.toggle('primary',el===b)
 }
 if(a==='source'){
  const e=exampleMatter(true).events.find(x=>x.id===v)
  if(e)pop(esc(e.kind),`<small>${T('Fictional example','虚构示例')} · ${e.at}</small><h3>${esc(e.text)}</h3><p>${esc(e.excerpt||e.by)}</p>`)
 }
 if(a==='agenda'){
  const items=S.cases
  pop(esc(v)+' · SGT',items.filter(m=>m.status==='Active').flatMap(m=>m.events.filter(e=>!e.done&&['Appointment','Task','Deadline','File request'].includes(e.kind)&&e.due?.startsWith(v)).map(e=>`<p>${esc(e.due.slice(11))} · ${esc(e.text)}<br>${link('case/'+m.id+'/'+e.id,esc(m.subject))}</p>`)).join(''))
 }
 if(a==='fold'){
  const hidden=$('.menu').toggleAttribute('hidden')
  b.setAttribute('aria-expanded',String(!hidden))
  $('.desk').classList.toggle('folded',hidden)
 }
 if(a==='night'||a==='larger'){localStorage[a]=localStorage[a]!=='true';preferences()}
 if(a==='privacy')pop(T('Security & privacy','安全与隐私'),`<p>${T('Use fictional information only. This pilot has not been independently audited.','仅限虚构信息。此试用版尚未经过独立审核。')}</p><p>${preview?T('This preview cannot receive uploads or logins. Guide bookmarks and display choices are stored in this browser.','预览版无法上传或登录。指南收藏和显示选项保存在本浏览器中。'):T('The pilot encrypts stored case content. Operators control the server and keys. Sign out on shared devices. Accounts have one active session.','试用版加密保存案件内容。管理员控制服务器和密钥。在共享设备上请退出。每个账户仅允许一个会话。')}</p>
 <p>${T('Downloads remain on your device. Voice input may use your browser provider’s servers.','下载文件保存在您的设备上。语音识别可能使用浏览器供应商的服务器。')}</p>${btn('clear-prefs',T('Clear saved guides','清空收藏'))}`)
 if(a==='terms')pop(T('Terms of use','使用条款'),T('For testing with made-up examples only. No lawyer is retained and no filing, payment or real appointment is made here. Check all information with an appropriate professional.','仅用于虚构案例测试。此处不会产生律师委托、提交申请、付款或真实预约。请向专业人士核实信息。'))
 if(a==='clear-prefs'){guides.forEach((_,i)=>localStorage.removeItem('guide-'+i));dialog.close();render()}
 if(a==='bookmark'){
  const key='guide-'+v
  if(localStorage[key])localStorage.removeItem(key);else localStorage[key]='1'
  document.querySelectorAll(`[data-do="bookmark"][data-value="${Number(v)}"]`).forEach(el=>el.textContent=bookmarkLabel(v))
  if(route==='guides'&&mid==='saved')render()
 }
 if(a==='prep')guided(+v)
 if(a==='summary')summary(+v)
 if(a==='list'){
  const items=[...b.closest('.card').querySelectorAll('label')].map(l=>(l.querySelector('input').checked?'[x] ':'[ ] ')+l.textContent.trim())
  saveNotes([guides[v][zh?4:3],...items,guides[v][5]].join('\n'),'checklist')
 }
 if(a==='voice'){
  const Voice=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!Voice)return pop(T('Voice unavailable','无法使用语音'),T('Use your phone keyboard microphone or type a question.','请使用手机键盘的麦克风或输入问题。'))
  if(!confirm(T('Your browser may send speech to its provider. Use a fictional question only. Continue?','语音可能发送给浏览器供应商。请仅使用虚构问题。继续吗？')))return
  const speech=new Voice()
  speech.lang=zh?'zh-CN':'en-SG'
  b.disabled=true
  speech.onresult=e=>{const target=$('[name=q]');if(target){target.value=e.results[0][0].transcript;target.focus()}}
  speech.onend=()=>b.disabled=false
  speech.onerror=()=>{b.disabled=false;alert(T('Voice unavailable. Type your question instead.','无法使用语音，请输入问题。'))}
  speech.start()
 }
 if(a==='photo')b.parentElement.querySelector('input').click()
}
function bookmarkLabel(i){
 return localStorage['guide-'+i]?T('★ Saved','★ 已收藏'):T('☆ Save','☆ 收藏')
}
function guideTools(i){
 return `<div class="row guide-tools">${btn('prep',T('Prepare notes','准备笔记'),i,'primary')+btn('bookmark',bookmarkLabel(i),i,'plain')+btn('list',T('Checklist ↓','清单 ↓'),i,'plain')}</div>`
}
document.addEventListener('dragover',e=>{if(e.target.closest('.drop'))e.preventDefault()})
document.addEventListener('drop',e=>{
 const box=e.target.closest('.drop')
 if(!box)return
 e.preventDefault()
 if(e.dataTransfer.files.length!==1)return alert('Select one file at a time.')
 box.querySelector('input[type=file]').files=e.dataTransfer.files
})


function codeFields(purpose){
 return btn('code','Send email code',purpose)+input('code','Eight-digit email code')
}
function accountTools(a,v,b){
 if(a==='code'){
  const email=b.form.elements.email
  if(!email.reportValidity())return
  const body=new FormData()
  body.set('purpose',v);body.set('email',email.value)
  b.disabled=true
  post('account/code',body).finally(()=>b.disabled=false)
 }
 if(a==='recover')pop('Reset password',form('account/reset',input('email','Verified email','email')+codeFields('reset')+input('password','New password · 12+ characters','password'),'Change password'))
 if(a==='verify-email')pop('Verify your email',form('account/verify',`<input type="hidden" name="email" value="${esc(U.email)}">`+codeFields('verify'),'Verify'))
}
function management(){
 const stats=Object.entries(S.counts).map(([label,n])=>`<div class="card"><strong>${n}</strong> ${label}</div>`).join('')
 return wrap(`<h1>Administration</h1><div class="grid">${stats}</div>
 ${details('Trial register',form('operator','<input type="hidden" name="decision" value="trial">'+input('firm','Firm ID without verified- prefix')+input('until','Trial end date','date'),'Record trial')+S.trials.map(t=>`<p>${esc(t.id)} · ${esc(t.until)}</p>`).join('')+'<small>Tracking only. No billing or automatic suspension.</small>')}
 <h2>Professional access</h2><p>Confirm professional credentials and current authority independently. Use the same firm ID only for verified colleagues.</p>
 ${S.applicants.map(x=>details(esc(x.name+' · '+x.role+(x.suspended?' · suspended':'')),
 `<p>${esc(x.email)} · ${esc(x.category)}</p><p>Listing · ${esc(x.profile)}</p><p>Private application · ${esc(x.credentials)}</p>`+
 form('operator',`<input type="hidden" name="person" value="${esc(x.id)}">`+
 (x.role==='pending'&&!x.suspended?select('decision',['staff','lawyer'])+input('firm','Verified firm ID')+check('reviewed','Identity, employer, listing and authority confirmed'):
 `<input type="hidden" name="decision" value="${x.suspended?'restore':'suspend'}">`),x.role==='pending'?'Approve application':x.suspended?'Restore access':'Suspend access'))).join('')||'No applications.'}`)
}
