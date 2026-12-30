const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const preview=document.documentElement.hasAttribute('data-preview')
let S,U,M,zh=localStorage.lang=='zh',route,mid
const T=(a,b)=>zh?b:a, esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const paths={
 book:'M12 5Q7 2 2 4V20Q7 18 12 21Q17 18 22 20V4Q17 2 12 5V21',
 people:'M15 21v-2a6 5 0 0 0-13 0v2 M8.5 3a4 4 0 1 1-.01 0 M16 4q6 3 0 7 M17 14q5 0 5 7',
 paper:'M14 2H5V22H19V7L14 2V7H19 M8 11H16M8 15H16M8 19H13',
 bag:'M3 7H21V21H3Z M8 7V3H16V7 M3 12Q12 16 21 12 M12 12V16',
 star:'M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q11 12 10 3 M19 2V8M16 5H22',
 arrow:'M4 12H20M13 5L20 12L13 19', globe:'M12 2A10 10 0 1 1 11.99 2M2 12H22M12 2Q3 12 12 22Q21 12 12 2'
}
const icon=k=>`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
function landscape(){
 return `<svg aria-hidden="true" viewBox="0 0 800 550">
 <defs><linearGradient id="water" x2="0" y2="1"><stop stop-color="#aadcfb"/><stop offset="1" stop-color="#609cca"/></linearGradient>
 <pattern id="windows" width="8" height="11" patternUnits="userSpaceOnUse"><path stroke="#dceefa" opacity=".55" stroke-width="3" d="M3 1v7"/></pattern></defs>
 <defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#ffe9b9"/><stop offset="1" stop-color="#f5b879"/></linearGradient></defs>
 <circle fill="url(#dusk)"  cx="546" cy="185" r="107"/>
 <path fill="#f8fcff" opacity=".8" d="M70 202q60-8 73-27t46-5q30-51 74-7q43-9 68 21l61 10zM570 127q40-7 61-23t40-5q39-45 76 0l53 8v14z"/>
 <g stroke="#355575" fill="none" stroke-width="2">${repeat(5,i=>`<path transform="translate(${240+i*36} ${120-37*Math.sin(i)}) scale(${.55+i%3*.25})" d="M0 0q8-2 14 6q4-9 15-10"/>`)}</g>
 ${repeat(28,i=>{let h=55+(i*71%135)+Math.sin(i)*26;return `<rect x="${84+i*28}" y="${410-h}" width="39" height="${h}" fill="${['#b0d1ec','#bbdaf0','#96bcdf'][i%3]}"/>`})}
 <g stroke="#6b98be" fill="none" transform="translate(683 281)"><circle r="81" stroke-width="5"/>${repeat(24,i=>`<g transform="rotate(${15*i})"><path d="M0 0V81"/><rect x="-5" y="79" width="11" height="6" fill="#6b98be"/></g>`)}<path d="M-28 130L0 0L32 130" stroke-width="7"/></g>
 ${repeat(8,i=>{let h=[105,160,219,137,255,186,144,116][i];return `<g transform="translate(${145+33*i} ${413-h})"><path fill="#598aba" d="M0 0h35l12 9v${h}H0z"/><rect width="30" height="${h}" fill="url(#windows)"/><rect width="11" x="34" height="${h}" y="8" fill="#386996"/></g>`})}
 ${repeat(3,i=>`<g transform="translate(${388+i*66} ${172-i*5}) skewY(-4)"><path fill="#34618c" d="M6 0H51L60 240H-12Z"/><path fill="#86b4d8" d="M6 0H40L36 240H-12Q18 119 6 0"/><path fill="url(#windows)" d="M6 0H40L36 240H-12Q18 119 6 0"/><path stroke="#e2effc" stroke-width="5" fill="none" d="M6 0Q18 119-12 240"/></g>`)}
 <path fill="#234e74" d="M351 165Q421 146 608 144Q600 169 563 169L395 182Q365 183 351 165"/><path stroke="#426f96" stroke-width="8" d="M373 159L590 142"/>
 <path fill="#fff6df" d="M595 399Q546 390 536 345Q561 346 582 370L571 322Q604 335 606 365Q613 322 646 312L628 366Q650 335 680 340Q670 393 612 399Z"/>
 <path fill="url(#water)" d="M0 416Q280 390 800 395V550H0Z"/>
 ${repeat(115,i=>`<path stroke="${i%3?'#e3f4ff':'#3975a5'}" opacity=".5" stroke-width="${1+i%4}" d="M${i*139%800} ${402+i*37%149}h${10+i*19%64}"/>`)}
 <g fill="#285682">${repeat(35,i=>`<circle cx="${i*25}" cy="401" r="${8+i*17%19}"/>`)}</g>
 <path fill="#112e49" fill-rule="evenodd" d="M0 411L800 373V470H760Q688 340 602 470H565Q398 317 215 493H179Q99 411 0 486Z"/>
 <path stroke="#f7d399" stroke-width="5" fill="none" d="M0 411L800 373M212 484Q398 312 566 461M600 463Q685 334 764 462"/>
 <g stroke="#153957" fill="none"><path stroke-width="3" d="M0 396L800 358M0 392L800 354"/>${repeat(80,i=>`<path d="M${10*i} ${393-i*.48}v16"/>`)}
 ${[185,581,778].map((x,i)=>`<g transform="translate(${x} ${399-x*.048})"><path stroke-width="5" d="M0 0V-54"/><path fill="#ffdfa6" stroke-width="3" d="M-6-54L-9-71L0-78L9-71L6-54Z"/></g>`).join('')}</g>
 <g transform="translate(480 501)"><path fill="#183e62" d="M0 0h84l-15 11H14z"/><path stroke="#16395c" stroke-width="3" d="M36-60V0"/><path fill="#ffedca" d="M32-58L3-5h29z"/><path fill="#fff" d="M40-52L72-6H40z"/><path stroke="#fff" opacity=".75" stroke-width="3" d="M-6 13H86M9 19H55"/></g>
 <path fill="#173b59" d="M800 393Q747 474 612 550H800Z"/>
 ${repeat(52,i=>`<g transform="translate(${820-(i*83%196)} ${408+(i*83%196)*.75-(i*17%40)}) rotate(${i*137})"><path d="M0 0Q-21-16-7-41Q11-28 0 0" fill="${['#224f73','#3c7091','#102d47','#306186'][i%4]}"/><path d="M0 0L-6-31" stroke="#a2c0cf" opacity=".3"/></g>`)}
 </svg>`
}
const guides=[
 ['Employment','劳动','salary wages unpaid employer work employment termination pay 工资 薪水 工作 雇主 合同','Salary and pay records','工资与付款记录','https://www.mom.gov.sg/employment-practices/salary','Ministry of Manpower','Employment agreement|Payslips by month|Bank entries and messages','劳动合同|每月工资单|银行记录与信息'],
 ['Property','房屋','housing rent tenancy landlord tenant deposit 房租 租房 租约 押金','Tenancy disputes','租赁纠纷','https://www.judiciary.gov.sg/civil/small-claims','Singapore Courts','Signed tenancy and inventory|Deposit receipts|Move-in and move-out photos','租约和物品清单|押金收据|入住和退房照片'],
 ['Family','家庭','divorce family maintenance children custody 离婚 家庭 子女 抚养','Family proceedings','家庭诉讼','https://www.judiciary.gov.sg/family','Singapore Courts','Key family dates|Existing orders|Expenses and supporting records','重要日期|现有法庭命令|支出与相关记录'],
 ['Civil','民事','civil small claims refund compensation dispute 民事 小额 索赔','Small claims','小额索偿','https://www.judiciary.gov.sg/civil/small-claims','Singapore Courts','Name of each party|Receipts and contract|Attempts to resolve the issue','各方姓名|收据与合同|协商记录'],
 ['Business','商业','business company contract nda agreement 商业 公司 合约 保密','Business records','商业记录','https://www.acra.gov.sg/','ACRA','Entity and signatory details|Versions of the agreement|Deliverables and payment terms','公司和签署人资料|各版本的协议|交付与付款条款'],
 ['Criminal','刑事','police crime criminal report 报警 刑事 警察','Making a police report','报警程序','https://www.police.gov.sg/e-Services','Singapore Police Force','Time and location|First-hand account|Original records','时间与地点|亲历描述|原始记录'],
 ['Immigration','移民','immigration residency visa pass 移民 签证 准证','Immigration services','移民服务','https://www.ica.gov.sg/','ICA','Type of application|Reference number|Correspondence and dates','申请类别|参考编号|信件与日期'],
 ['Civil','民事','aid assistance help assistance 援助 帮助','Legal aid','法律援助','https://lab.mlaw.gov.sg/','Legal Aid Bureau','Nature of the problem|Income details|Letters from court','问题类型|收入资料|法院信件'],
 ['Civil','民事','lawsuit proceedings litigation 起诉 诉讼','Civil proceedings','民事诉讼','https://www.judiciary.gov.sg/civil','Singapore Courts','Parties and chronology|Requested outcome|Notices and case references','当事人与时间线|期望结果|通知与案件编号']
]

const link=(href,label,cls='')=>`<a class="${cls}" href="#${href}">${label}</a>`
const btn=(action,label,value='',cls='')=>`<button type="button" class="${cls}" data-do="${action}" data-value="${esc(value)}">${label}</button>`
const input=(key,label,type='text',v='',req=true)=>`<label>${label}<input type="${type}" name="${key}" value="${esc(v)}" ${req?'required':''}></label>`
const area=(label,v='')=>`<label>${label}<textarea required name="text">${esc(v)}</textarea></label>`
const select=(name,list)=>`<select aria-label="${name}" name="${name}">${list.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`
const check=(k,label)=>`<label><input type="checkbox" name="${k}"> ${label}</label>`
const form=(path,body,label,id='')=>`<form data-path="${path}">${body}<input type="hidden" name="eid" value="${id}"><button class="primary">${label}</button></form>`
const pop=(title,body)=>{$('dialog article').innerHTML=`<div class="bar"><h3>${title}</h3>${btn('dismiss','✕','','plain')}</div>`+body;dialog.showModal();dialog.scrollTop=0;dialog.setAttribute('aria-label',$('dialog article h3').textContent);$('dialog [data-do=dismiss]').setAttribute('aria-label',T('Close','关闭'))}
const wrap=s=>`<section class="wrap">${s}</section>`
const details=(title,s)=>`<details><summary>${title}</summary>${s}</details>`
const search=(name,hint)=>`<input aria-label="${hint}" placeholder="${hint}" type="search" id="${name}">`
const routes=['home','guides','lawyers','templates','cases']
const titles=()=>[T('Home','首页'),T('Legal guides','法律指南'),T('Find a lawyer','寻找律师'),T('Templates','模板'),T('My cases','我的案件')]
function header(){
 $('header').innerHTML=`<nav><a href="#home" aria-label="LawBridge" class="logo"><span class="brand-icon"></span><span class="brand-word">LawBridge</span></a>
 <div class="row links">${link('ai'+(route==='pro'||M?.pro||mid==='pro'||U&&U.role!=='client'?'/pro':''),icon('star')+'LawBridge AI','ai-link'+(route==='ai'?' active':''))}${routes.slice(0,4).map((r,i)=>link(r,titles()[i],route==r?'active':'')).join('')}</div>
 <div class="row">${btn('lang',icon('globe')+T('中文','EN'),'','plain')}${U?btn('profile',esc(U.name.slice(0,15)),'','plain')+link('cases',U.role=='client'?titles()[4]:'Workspace','btn primary'):(preview?link('cases',T('My cases','我的案件')):btn('login',T('Sign in','登录'),'','plain'))+link('pro',T('For professionals','专业门户'),'btn primary')}</div></nav>`
}
function home(){
 return `<section class="hero wrap">${landscape()}<div class="intro"><div class="tag">${T('Singapore legal guides','新加坡法律指南')}</div>
 <h1>${T('Legal help in<br><em>plain language.</em>','法律问题，<br><em>简单说清。</em>')}</h1>
 <p>${T('Start with a question in English or Chinese. Find the right guide and see what to bring to a consultation.','查阅新加坡法律指南，了解所需文件，用中文或英文准备咨询。')}</p>
 <form class="ask" role="search" data-path="ask" autocomplete="off">${icon('star')}<input name="q" aria-label="${T('Search legal guides','搜索法律指南')}" required maxlength="400" placeholder="${T('What would you like help with?','您需要什么帮助？')}"><button type="button" aria-label="Voice input" class="plain voice" data-do="voice"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></svg></button><button class="primary" aria-label="${T('Find guide','查找指南')}">${icon('arrow')}</button></form>
 <div class="row chips"><small>${T('Try','试试')}</small>${[T('Unpaid salary','拖欠工资'),T('Tenancy deposit','租房押金'),T('Small claims','小额索偿')].map(q=>btn('ask',q,q)).join('')}</div></div></section>`+
 `<section class="wrap explore"><div class="lab-banner"><div>${icon('people')}<div><h3>${T('Practise a dispute','模拟争议')}</h3><span>${T('Test your argument and compare settlement offers.','练习反驳并比较和解方案。')}</span></div></div>${link('dispute',T('Open dispute room →','进入模拟室 →'),'btn')}</div><div class="bar"><h2>${T('Explore LawBridge','探索 LawBridge')}</h2>${link('tour',T('Take a guided tour →','查看使用演示 →'))}</div><div class="grid">${['book','people','paper','bag'].map((k,i)=>link(routes[i+1],`<span class="arrow">${icon('arrow')}</span><span class="tile">${icon(k)}</span><h3>${titles()[i+1]}</h3><span class="muted">${[T('Check what to do next and where to get help.','了解下一步和求助渠道。'),preview?T('Filter sample profiles by language and practice area.','按语言和专业领域筛选示例资料。'):T('Search by area and language','按领域和语言搜索'),T('Turn your notes into a meeting brief.','将笔记整理成咨询摘要。'),preview?T('Follow a sample case from enquiry to review.','体验从咨询到审核的全过程。'):T('View messages, files and tasks','查看信息、文件和任务')][i]}</span>`,'card')).join('')}</div></section>`+landingExtras()
}
function topicIntro(i){
 return [
 T('Match the dates and amounts on your payslips to the payments you received.','核对工资单上的日期、金额与实际收款。'),
 T('Compare the handover inventory with your photos and note any disputed deductions.','对照交接清单和照片，列出有争议的扣款。'),
 T('List important family dates and any court orders already in place.','整理家庭重要日期和现有法院命令。'),
 T('Record what was agreed, what went wrong and what would resolve the dispute.','记录双方约定、争议原因和期望结果。'),
 T('Identify who signed the agreement and which obligations remain outstanding.','确认签署人及尚未履行的义务。'),
 T('Separate what you saw or heard yourself from what others told you.','区分亲身见闻与他人转述的信息。'),
 T('Find your application reference and arrange official notices by date.','找到申请编号并按日期整理官方通知。'),
 T('Prepare a short account of the issue and gather any letters from the court.','简述问题并整理法院来信。'),
 T('List the parties, key events and the outcome you would like to discuss.','列出各方、关键事件及期望结果。')
 ][i]
}
function guide(i){
 const a=guides[i],l=Number(zh)
 return `<div class="card guide-body"><span class="badge">${a[l]}</span><h3>${a[3+l]}</h3>
 <p>${topicIntro(i)}</p>
 <strong>${T('Records to gather','所需资料')}</strong>
 ${a[7+l].split('|').map(x=>check('item',x)).join('')}
 <p class="source-note">${T('Check the official process and deadlines with','请向以下机构核实流程与期限：')} <a href="${a[5]}" target="_blank" rel="noopener">${a[6]} ↗</a></p>
 ${guideTools(i)}${link('lawyers/'+i,T('Find a lawyer →','寻找律师 →'))}</div>`
}
function guideScores(q){
 return guides.map((a,i)=>[i,a[2].split(' ').reduce((n,w)=>{
  const pos=/^[a-z]+$/i.test(w)?q.toLowerCase().search(new RegExp('\\b'+w+'\\b')):q.indexOf(w)
  return n+(pos<0?0:1/(pos+1))
 },0)]).sort((a,b)=>b[1]-a[1])
}
function ask(q){
 const scores=guideScores(q)
 if(/[\u4e00-\u9fff]/.test(q)&&!zh){zh=true;localStorage.lang="zh";render()}
 pop(T('Suggested guide','推荐指南'),`<p>${esc(q)}</p><small>${T('Suggested from your search terms. Check the official source before acting.','按关键词匹配。请核对官方资料。')}</small>${scores[0][1]?guide(scores[0][0]):link('guides',T('No clear match. Browse all guides →','未找到匹配。查看全部指南 →'))}${followUp(q,scores)}`)
}
function library(){
 const saved=mid==='saved'
 if(route==='templates'){
 const sheets=[
 [T('Consultation notes','咨询笔记'),T('Organise your questions before a meeting.','整理会面前的问题。'),T('Key dates|People involved|Documents|Questions|Preferred outcome','关键日期|涉及人员|文件|问题|期望结果')],
 [T('Confidentiality agreement','保密协议'),T('Prepare talking points for an NDA review.','准备保密协议讨论要点。'),T('Parties|Purpose|Confidential information|Exceptions|Permitted use|Duration','双方|目的|保密范围|例外|允许用途|期限')],
 [T('Payment request','付款请求'),T('Gather details for a demand letter discussion.','整理催款函所需的资料。'),T('Recipient|Agreement|What happened|Amount and basis|Requested response','收件人|协议|经过|金额和依据|期望回复')]
 ]
 return wrap(`<div class="section-head"><h1>${titles()[3]}</h1><p>${T('Editable worksheets for your next meeting. Download your notes before leaving the page.','可编辑的会面准备表。离开前请下载笔记。')}</p></div>
 <div class="sheets">${sheets.map(([name,hint,fields])=>details(`<span>${name}<small>${hint}</small></span>`,area(T('Discussion notes · for professional review','讨论笔记 · 请专业人士审核'),fields.split('|').join(':\n\n')+':\n')+btn('save',T('Download notes ↓','下载笔记 ↓'),'','primary'))).join('')}</div>${link('guides',T('Browse topic checklists →','浏览分类清单 →'))}`)
 }
 const cards=guides.map((a,i)=>saved&&!localStorage['guide-'+i]?'':`<article class="card topic" data-search="${esc(a.join(' '))}"><div class="bar"><span class="badge">${a[Number(zh)]}</span>${btn('bookmark',bookmarkLabel(i),i,'plain')}</div><h3>${a[3+Number(zh)]}</h3><p>${topicIntro(i)}</p>${btn('topic',T('Open checklist →','查看清单 →'),i,'plain')}</article>`).join('')
 return wrap(`<div class="section-head"><h1>${saved?T('Saved guides','收藏指南'):titles()[1]}</h1><p>${T('Choose a topic for a preparation checklist and links to official Singapore resources.','选择主题，查看准备清单与新加坡官方资源。')}</p></div>
 <div class="row controls">${search('filter',T('Search by topic or keyword','搜索主题或关键词'))}${link(saved?'guides':'guides/saved',saved?T('All guides','全部指南'):T('★ Saved guides','★ 收藏指南'),'btn')}</div>
 <div class="grid topics">${cards||T('Select ☆ Save on any guide to add it here.','点击指南中的 ☆ 收藏即可添加。')}</div>${noMatches()}`)
}
function noMatches(){
 return `<div id="empty" class="card" hidden><h3>${T('No matches found','没有匹配结果')}</h3>${btn('reset-filter',T('Clear filters','清除筛选'))}</div>`
}
function directory(){
 const filterOptions=[
 ['Practice',T('All practice areas','全部领域'),...new Set(guides.map(a=>a[0]))],
 ['Language',T('All languages','全部语言'),'English','Mandarin','Malay'],
 ['Location',T('All locations','全部地区'),'Central','East'],
 ['Meeting',T('Meeting type','会面方式'),'Video','In person']]
 const cards=S.lawyers.map(l=>{
 const [firm,areas,languages,location,meeting]=l.profile.split('•').map(x=>x.trim())
 const initials=l.name.split(/\s+/).slice(0,2).map(w=>w[0]).join('')
 return `<article class="card lawyer" data-search="${esc([l.name,l.profile,l.category].join(' '))}">
 <div class="row"><span class="portrait">${esc(initials)}</span><div><h2>${esc(l.name)}</h2>${esc(firm)}</div></div>
 <small>${esc(l.category)} · ${l.demo?T('Sample profile','示例资料'):T('Operator reviewed','管理员已审核')}</small>
 <div class="row areas">${(areas||'').split(',').filter(Boolean).map(a=>`<span class="badge">${esc(a.trim())}</span>`).join('')}</div>
 <dl>${[[T('Languages','语言'),languages],[T('Location','地区'),location],[T('Consultation','咨询方式'),meeting]].filter(x=>x[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
 ${btn('enquire',preview?T('Practise an enquiry','模拟咨询'):T('Request consultation','申请咨询'),l.id,'primary')}</article>`
 }).join('')
 return wrap(`<div class="section-head"><h1>${titles()[2]}</h1><p>${preview?T('Compare sample profiles and practise an enquiry. No request is sent to a law firm.','比较示例资料并练习咨询。不会向律所发送申请。'):T('Pilot directory. Confirm fees and availability with the firm.','试用目录。请向律所确认费用与时间。')}</p></div>
 <div class="row controls">${search('filter',T('Name or firm','姓名或律所'))}${filterOptions.map(([k,...options])=>select(k,options)).join('')}${btn('reset-filter',T('Clear','清除'),'','plain')}</div>
 <div class="grid profiles">${cards||T('No profiles are available yet.','暂无资料。')}</div>${noMatches()}`)
}
function auth(register=false,pro=route=='pro'){
 if(preview)return
 pop(register?(pro?'Professional application':T('Create an account','注册')):T('Sign in','登录'),form('account/'+(register?'register':'login'),
 `<input type="hidden" name="type" value="${pro?'professional':'client'}">`+
 (register?input('name',T('Name','姓名'))+(pro?select('category',['Advocate & Solicitor','In-house Counsel','Paralegal','Legal Executive','Legal Secretary','Organisation','Other'])+input('listing','Public directory listing (firm, areas, languages, location)')+input('profile','Private credentials for operator review (fictional only)'):''):'')+
 input('email',T('Email','邮箱'),'email')+input('password',T('Password · 12+ characters','密码 · 至少12位'),'password')+(register?(S.mail?codeFields('register'):''):input('otp',T('Authenticator code if enabled','验证码（如已启用）'),'text','',false)),register?T('Register','注册'):T('Sign in','登录'))+
 (!register&&S.mail?btn('recover','Forgot password?','','plain'):'')+btn(register?'login':'register',register?T('Already registered? Sign in','已有账户？登录'):T('Create account','注册'),'','plain'))
}
function profile(){
 pop(esc(U.name),`<p>${esc(U.email)} · ${esc(U.role)}<br><small>Account ID · ${esc(U.id)}</small></p>${U.mfa?'Two-factor authentication enabled':btn('setup','Enable two-factor authentication')} ${btn('logout',T('Sign out','退出'))}<p>${U.verified?'Email verified':S.mail?btn('verify-email','Verify email'):'Email verification not configured'}</p>${details('Recent sign-ins · SGT', '<small>Only the latest session stays signed in.</small>'+U.activity.map(x=>`<p>${esc(x.at)} · ${esc(x.event)}<br><small>${esc(x.device)}</small></p>`).join(''))}`)
}
function enquire(id){
 if(!preview&&!U){sessionStorage.lawyer=id;return auth()}
 if(!preview&&U.role!='client')return pop('Client account required','Sign in with a client account.')
 pop(preview?T('Practice enquiry · this tab only','模拟咨询 · 仅限本页'):T('Consultation request','咨询申请'),form('matter/enquire',`<p>${T('Use fictional names only. Keep details general until engagement.','仅使用虚构姓名。委托前请勿提供详细资料。')}</p><input type="hidden" name="lawyer" value="${esc(id)}">`+input('subject',T('Brief issue','问题摘要'))+input('party',T('Other party for conflict check','对方姓名'))+input('when',T('Preferred meeting time (SGT)','希望会面时间'),'datetime-local'),preview?T('Create example','创建示例'):T('Send enquiry','发送申请')))
}
function dashboard(){
 if(preview)return workspace(route==='pro')
 if(!U)return wrap(`<h1>${route=='pro'?'Professional portal':titles()[4]}</h1><p>${route=='pro'?'Review enquiries, organise evidence and prepare drafts for lawyer approval. Applications require independent verification.':T('Sign in to follow your enquiries and active cases.','请登录以查看咨询与案件。')}</p><div class="row">${btn('login',T('Sign in','登录'),'','primary')}${btn('register',T('Create account','注册'))}</div>`)
 if(U.locked)return wrap('<h1>Secure your workspace</h1><p>Professional access requires an authenticator code. Enrol your device to continue.</p>'+btn('setup','Set up authenticator','','primary'))
 if(U.role==='admin')return management()
 if(U.role=='pending')return wrap('<h1>Application pending</h1>Professional tools remain locked until operator review.')
 return workspace(U.role!='client')

}

const research=()=>`<p>Check original texts and citation rights. These links do not constitute an exhaustive search.</p><div class="row"><a href="https://www.elitigation.sg/gd/" target="_blank" rel="noopener">Singapore judgments ↗</a><a href="https://sso.agc.gov.sg/" target="_blank" rel="noopener">Singapore Statutes Online ↗</a></div>
 ${area('First text or judgment')+area('Second text or judgment')+btn('compare','Compare lines')}<div id="diff"></div>`
const records=()=>M.events.filter(e=>e.file)
const filelink=(e,i=0)=>preview?btn('record',esc(e.text)+' ↗',e.id,'plain'):`<a href="/file/${M.id}/${e.file}#page=${i+1}">${esc(e.text)} · p.${i+1} ↓</a>`
const sources=()=>M.events.flatMap(e=>e.file?Array.from({length:Math.max(e.pages.length,1)},(_,i)=>[e.id+' p.'+(i+1),e.text+' p.'+(i+1)]):e.kind=='Message'?[[e.id,'Message · '+e.text.slice(0,55)]]:[])
function tools(lawyer){
 const kinds=lawyer?['Task','File request','Appointment','Deadline','Note']:['Note','Task','Deadline','Appointment']
 return details('Tasks, notes & calendar',form('matter/entry',select('kind',kinds)+area('Details')+`<label>Assign internal task<select name="owner"><option value="">Unassigned</option>${M.members.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select></label><small>Shared tasks are assigned to the client.</small>`+input('due','Date (required for deadlines and meetings, SGT)','datetime-local','',false)+(lawyer?check('share','Share task, request or appointment with client'):''),'Add entry'))+
 details('Local AI review',S.ai?form('assist',select('task',['Evidence review','Translate','Plain language','Draft','Counterarguments','Compare judgments','Edit'])+area('Question or excerpt')+'<p>Includes partial matter records in the local model request. Check every output.</p>','Prepare suggestion')+'<div class="pre" id="suggestion"></div>':'No local model configured. Search, comparison and draft outlines work offline.')+
 details('Evidence timeline',form('matter/entry',`<input type="hidden" name="kind" value="Timeline"><select name="ref" required><option value="">Choose original record</option>${sources().map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join('')}</select>`+input('due','Proposed date & time · leave blank if unclear','datetime-local','',false)+area('Event, translation or uncertainty'),'Save unresolved event')+
 M.events.filter(e=>e.kind=='Timeline').sort((a,b)=>a.due.localeCompare(b.due)).map(e=>`<p>${esc(e.due||'Undated')} · ${esc(e.text)} · ${e.done?'Verified':'Unresolved'}</p>`).join(''))+
 details('Search & compare evidence',search('evidence','Search words across pages')+'<div id="results"></div>'+[0,1].map(i=>`<label>Version ${i+1}<select class="version"><option value="">Choose file</option>${records().map(e=>`<option value="${e.id}">${esc(e.text)}</option>`).join('')}</select></label>`).join('')+btn('compare','Compare lines')+'<div id="diff"></div>')+
 details('Drafting & argument preparation',select('template',['Case summary','Letter of demand','Engagement letter','Non-disclosure agreement','Client correspondence','Contract','Internal memorandum','Submission'])+btn('outline','Build from verified events')+
 form('matter/entry','<input type="hidden" name="kind" value="Draft">'+area('Private working draft')+btn('refine','Remove repeated lines'),'Save draft'))+
 (lawyer?details('Matter access',S.team.map(x=>form('matter/team',`<input name="member" type="hidden" value="${x.id}">`,esc(x.name)+(M.staff.includes(x.id)?' · Remove':' · Assign'))).join('')||'No verified staff at this firm.')+details('Close matter',form('matter/close','<p>All entries will become read-only.</p>','Confirm closure')):'')+link('research','Research tools →')
}
function eventCard(e,pro,lawyer,active){
 let content=`<div class="pre">${esc(e.text)}</div>`
 if(e.text=='老板说周五发工资，但我还没收到。')content+='<small>Sample translation · My employer said Friday, but I still have not been paid. Which Friday remains unclear.</small>'
 if(e.file){
 const duplicate=pro&&records().some(f=>f.digest==e.digest&&f.id!=e.id)
 content=filelink(e)+(duplicate?' · Duplicate content':'')
 if(pro){
 const s=e.pages.join('\n')
 const dates=s.match(/\b(?:\d{1,4}[./-]\d{1,2}[./-]\d{1,4}|\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*)\b/gi)
 content+=`<p>${esc(e.folder)} · ${e.pages.length} indexed pages</p><small>${esc(s.slice(0,260))}<br>Possible dates · ${esc(dates?.slice(0,10).join(', ')||'None detected')}</small>`+(active?details('Change folder',form('matter/folder',input('folder','Folder','text',e.folder),'Move',e.id)):'')
 }}
 if(e.kind=='Timeline')content+=`<p>${e.done?'Verified':'Unresolved'} · <a href="#case/${M.id}/${e.ref.split(' ')[0]}">${esc(sources().find(x=>x[0]==e.ref)?.[1])}</a></p>`+(lawyer&&active&&e.due?form('matter/verify','',e.done?'Mark unresolved':'Verify date',e.id):'')
 if(e.assignee)content+=`<p>Assigned to ${esc(e.assignee)}</p>`
 if(e.kind==='Timeline'&&lawyer&&active)content+=details('Correct timeline entry',form('matter/correct',input('due','Date and time · SGT','datetime-local',e.due,false)+area('Event',e.text),'Save for re-verification',e.id))
 if(e.kind=='Draft'&&lawyer&&active&&!e.done)content+=details('Review for release',form('matter/approve',area('Check every source and remove private material before approval.',e.text),preview?'Show in client view':'Approve & share with client',e.id))
 if(['Deadline','Task','File request'].includes(e.kind)&&active)content+=form('matter/done','',e.done?'Reopen':'Mark complete',e.id)
 return `<div class="card activity-item" id="e${e.id}" data-kind="${esc(e.kind)}"><div class="bar"><b>${eventLabel(e.kind)} ${e.done?'✓':''}</b><span class="badge">${e.private?T('Firm only','仅限团队'):T('Shared','已共享')}</span></div><small class="byline">${esc(e.by)} · ${displayTime(e.at)}</small>${e.due?`<p class="date-line">${displayTime(e.due)} SGT</p>`:''}${content}</div>`
}
function casePage(){
 const pro=preview?M.pro:U.role!='client',lawyer=preview?M.pro:U.role=='lawyer',active=M.status=='Active'
 if(!preview)localStorage[U.id+M.id]=M.events.length
 let actions=''
 if(lawyer&&M.status=='Enquiry'){
 const hits=S.cases.filter(x=>x.id!=mid&&x.party.toLowerCase()==M.party.toLowerCase())
 actions=`<p>${hits.length} exact party matches among accessible matters. Check the firm register separately.</p>`+form('matter/offer',input('check','Conflict clearance record (internal)')+area('Proposed engagement terms'),'Confirm clearance & offer')+form('matter/decline','','Decline enquiry')
 }
 if(!pro&&M.status=='Offered')actions=form('matter/accept','<p>Review the engagement terms in the activity feed first.</p>','Accept terms & open case')
 if((!pro||lawyer)&&['Active','Offered','Enquiry'].includes(M.status))actions+=form('matter/message',area(active?T('Message','信息'):'Scheduling only · no confidential details'),preview?T('Add practice message','添加模拟信息'):T('Send message','发送信息'))
 if(active){
  const label=preview?T('Add a local text file','添加本地文本'):T('Upload a record','上传文件')
  const help=preview?T('Text files only · 1 MB · no server upload','仅限文本 · 1 MB · 不会上传至服务器'):'Fictional TXT, PDF, JPG or PNG · 5 MB max. First 30 PDF pages indexed.'
  const picker=`<small>${help}</small><div class="drop"><label>${T('Drop a file here or browse','拖放文件或选择文件')}<input type="file" name="file" required accept="${preview?'.txt':'.txt,.pdf,.jpg,.jpeg,.png'}"></label>${preview?'':'<small>Choose Camera on supported phones to photograph a page.</small>'}</div>`
  actions+=details(label,form('matter/upload',picker+(lawyer?check('share',preview?'Show in client view':'Reviewed for release to client'):''),preview?T('Add to example','添加至示例'):'Upload'))+(pro?tools(lawyer):'')
 }
 return wrap(`${preview?practice.notice(M):''}<div class="bar case-links">${link(preview&&pro?'pro':'cases','← '+(pro?T('Workspace','工作台'):titles()[4]))}${preview?btn('export-case',T('Download case notes','下载案件记录')):''}</div><div class="case-heading"><h1>${esc(M.subject)}</h1><span class="badge">${eventLabel(M.status)}</span></div>
 <dl class="case-info"><div><dt>${T('Client and lawyer','客户与律师')}</dt><dd>${esc(M.names)}</dd></div>
 <div><dt>${T('Other party','对方')}</dt><dd>${esc(M.party)}</dd></div>
 <div><dt>${T('Requested meeting · SGT','希望会面时间 · 新加坡时间')}</dt><dd>${displayTime(M.when)}</dd></div></dl>
 ${stage(M.status)}${pro&&M.events.some(e=>['File request','Timeline'].includes(e.kind))?details(T('Review evidence timeline','查看证据时间线'),chronology(M)):''}
 <div class="columns case-layout"><div class="stack"><div class="bar"><h2>${T('Activity','案件动态')}</h2>${search('filter',T('Search activity','搜索动态'))}</div>
 <div class="row activity-tabs">${[['all',T('All','全部')],['messages',T('Messages','信息')],['records',T('Files','文件')],['actions',T('Tasks & dates','任务与日期')]].map(([k,v])=>btn('activity',v,k,k==='all'?'primary':'')).join('')}</div>
 ${M.events.slice().reverse().map(e=>eventCard(e,pro,lawyer,active)).join('')}</div><aside class="stack">${actions}</aside></div>`)
}
function activityGroup(key){
 for(const button of document.querySelectorAll('[data-do=activity]')){
  const selected=button.dataset.value===key
  button.classList.toggle('primary',selected)
  button.setAttribute('aria-pressed',String(selected))
 }
}
function render(){
 let anchor
 ;[route,mid,anchor]=location.hash.slice(1).split('/')
 route=route||'home'
 lawBridgeAI.account(U?.id??U?.email)
 if(preview)practice.sync()
 M=S.cases?.find(x=>x.id==mid)
 document.documentElement.lang=zh?'zh-Hans':'en'
 document.body.classList.toggle("professional",route==="pro"||M?.pro||!!(U&&U.role!=="client"&&["cases","case","research"].includes(route)))
 header()
 const names={ai:'LawBridge AI',dispute:T('Dispute room','争议模拟室'),home:T('Home','首页'),guides:titles()[1],lawyers:titles()[2],templates:titles()[3],cases:titles()[4],pro:T('Professional workspace','专业工作台'),case:T('Case activity','案件动态'),tour:T('Guided tour','使用演示'),research:T('Research','法律研究')}
 document.title=(Object.hasOwn(names,route)?names[route]:'Singapore')+' · LawBridge'
 $('nav a.active')?.setAttribute('aria-current','page')
 siteFooter()
 main.innerHTML=route==='ai'?lawBridgeAI.view(mid==='pro'):route==='dispute'?disputeLab.view():route=='home'?home():route==='tour'?tour():route=='guides'||route=='templates'?library():route=='lawyers'?directory():route=='case'&&M?casePage():route=='research'&&(preview||U&&['lawyer','staff'].includes(U.role))?wrap((preview?link('pro','← Workspace')+practice.notice():'')+'<h1>Legal research</h1>'+research()):dashboard()
 if(route=='lawyers'&&guides[mid]?.[0]&&/^\d+$/.test(mid)){
 $('select').value=guides[mid][0];filter()
 }
 if(route==='ai')lawBridgeAI.init()
 if(route==='dispute')disputeLab.init()
 const activeTab=$('.menu .chosen')
 if(activeTab){
  activeTab.setAttribute('aria-current','page')
  const container=activeTab.parentNode
  container.scrollLeft=activeTab.offsetLeft-container.offsetLeft-10
 }
 if(anchor){
  const target=document.getElementById('e'+anchor)
  if(target){target.classList.add('spotlight');target.scrollIntoView({block:'center'})}
 }
}
async function refresh(){
 if(preview){
   S={lawyers:[
     {id:'1',name:'Clara Tan',category:'Advocate & Solicitor',demo:true,profile:'Harbour Legal • Employment, Civil, Business • English, Mandarin • Central • Video'},
     {id:'2',name:'Daniel Lim',category:'Advocate & Solicitor',demo:true,profile:'Orchard Chambers • Family, Property, Immigration, Criminal • English, Malay • East • In person'}
   ]}
   return render()
 }
 S=await (await fetch('/state')).json();if(U?.id!==S.me?.id)disputeLab.reset();U=S.me;render()
}
async function post(path,body){
 if(preview)return practice.submit(path,body)
 try{
 let r=await fetch('/'+path,{method:'POST',headers:{'X-CSRF':S.csrf},body})
 if(!r.ok)throw Error(r.status==403?'Access denied or session expired. Refresh and sign in again.':'Check required fields, file format and size.')
 let d=await r.json()
 if(d.error)throw Error(d.error)
 if(d.sent)return alert('Check your email for a code. It expires in ten minutes.')
 if(d.reset)return auth()
 if(path==='guide-match')return pop(T('Suggested guide · check the source','推荐指南 · 请核实来源'),d.guide===null?link('guides',titles()[1]):guide(d.guide))
 if(path=='assist'){
   if(M?.id===body.get('mid')&&$('#suggestion'))$('#suggestion').textContent='Unverified · internal only\n'+d.suggestion
   return
 }
 if(d.secret)return pop('Authenticator setup',form('account/enable',`<p>Enter this key in your authenticator app</p><code>${esc(d.secret)}</code><input name="email" type="hidden" value="${esc(U.email)}">`+input('password','Confirm password','password')+input('otp','Six-digit code'),'Enable'))
 dialog.close()
 if(d.mid)location.hash='case/'+d.mid
 else if(path=='account/logout')location.hash='home'
 else location.hash='cases'
 await refresh()
 if(U?.role=='client'&&sessionStorage.lawyer){
 let l=sessionStorage.lawyer;delete sessionStorage.lawyer;enquire(l)
 }
 }catch(e){alert(e.message)}
}
document.onsubmit=e=>{
 e.preventDefault()
 let f=e.target,b=new FormData(f),path=f.dataset.path
 if(path==='debate')return disputeLab.argue(f)
 if(path==='followup')return ask((b.get('q')+' '+b.get('previous')).slice(0,700))
 if(path=='ask')return ask(b.get('q'))
 if(M)b.set('mid',M.id)
 f.querySelector('button:last-child').disabled=true
 post(path,b).finally(()=>f.querySelector('button:last-child').disabled=false)
}
document.onclick=e=>{
 let b=e.target.closest('[data-do]')
 if(!b)return
 let {do:a,value:v}=b.dataset
 if(a==='activity'){activityGroup(v);filter()}
 if(a==='topic')pop(T('Preparation checklist','准备清单'),guide(Number(v)))
 if(a==='reset-filter'){
  activityGroup('all')
  $('#filter').value=''
  document.querySelectorAll('.controls select').forEach(x=>x.selectedIndex=0)
  filter()
  $('#filter').focus()
 }
 if(preview)practice.click(a,v)
 disputeLab.action(a,v)
 extraClick(a,v,b)
 accountTools(a,v,b)
 if(a=='lang'){
  if([...document.querySelectorAll('main textarea,main input:not([type=hidden])')].some(x=>x.value!==x.defaultValue||x.checked)&&!confirm(T('Switching languages clears unsaved edits. Continue?','切换语言将清除未保存的更改。继续吗？')))return
  zh=!zh;localStorage.lang=zh?'zh':'en';render()
 }
 if(a=='model-guide'){
  let data=new FormData()
  data.set('question',v)
  b.disabled=true
  post('guide-match',data).finally(()=>b.disabled=false)
 }
 if(a=='ask')ask(v)
 if(a=='dismiss')dialog.close()
 if(a=='login'||a=='register')auth(a=='register')
 if(a=='profile')profile()
 if(a=='logout'||a=='setup')post('account/'+a)
 if(a=='enquire')enquire(v)
 if(a==='save')saveNotes(b.parentNode.querySelector('textarea').value,'meeting-notes')
 if(a=='compare'){
 let texts=M?[...document.querySelectorAll('.version')].map(x=>records().find(e=>e.id==x.value)?.pages.join('\n')||''):[...document.querySelectorAll('textarea')].map(x=>x.value)
 let [one,two]=texts.map(s=>new Set(s.split('\n').map(x=>x.trim()).filter(Boolean)))
 $('#diff').className='pre'
 $('#diff').textContent=!one.size||!two.size?'Choose two readable texts.':('Only in first\n'+[...one].filter(x=>!two.has(x)).join('\n')+'\nOnly in second\n'+[...two].filter(x=>!one.has(x)).join('\n'))
 }
 if(a=='outline'){
 let t=$('[name=template]'),box=t.parentNode.querySelector('textarea')
 const prompts=['Issue • evidence • outstanding questions','Recipient • obligation • amount • requested response','Scope • fees • exclusions • acceptance','Parties • information • exceptions • duration','Purpose • progress • next action','Parties • obligations • payment • termination','Question • rule • analysis • conclusion','Relief • grounds • evidence • authorities']
 box.value=t.value+'\n'+prompts[t.selectedIndex]+'\n\nVerified timeline\n'+M.events.filter(x=>x.kind=='Timeline'&&x.done).sort((a,b)=>a.due.localeCompare(b.due)).map(x=>x.due+' '+x.text+' ['+x.ref+']').join('\n')+'\n\nGaps to resolve: '+M.events.filter(x=>!x.done&&['File request','Timeline'].includes(x.kind)).map(x=>x.text).join('; ')+'\nOpposing position: Could the date, authenticity or interpretation be disputed?\nResponse and checked authorities:\n'
 }
 if(a=='refine'){let t=b.form.querySelector('textarea');t.value=[...new Set(t.value.split('\n').map(x=>x.trim()))].join('\n')}
}
function filter(){
 if(!$('#filter'))return
 let words=[$('#filter').value.trim(),...[...document.querySelectorAll('main>.wrap>.row select')].filter(x=>x.selectedIndex>0).map(x=>x.value)]
 let list=[...document.querySelectorAll('[data-search],.stack>.card')]
 const groups={messages:['Message','Enquiry','Approved update'],records:['Record','File request'],actions:['Task','Deadline','Appointment','Timeline','File request']}
 const kinds=groups[$('[data-do=activity].primary')?.dataset.value]
 list.forEach(x=>x.hidden=!!(kinds&&!kinds.includes(x.dataset.kind))||!words.every(w=>(x.dataset.search||x.textContent).toLowerCase().includes(w.toLowerCase())))
 if(!$('#empty')&&list.length)list.at(-1).insertAdjacentHTML('afterend',noMatches())
 if($('#empty'))$('#empty').hidden=!list.length||list.some(x=>!x.hidden)
}
document.oninput=e=>{
 if(e.target.id=='filter'||route=='lawyers')filter()
 if(e.target.id=='evidence'){
 let q=e.target.value.trim().toLowerCase()
 $('#results').innerHTML=q?records().flatMap(f=>f.pages.map((p,i)=>{
 let j=p.toLowerCase().indexOf(q)
 return j<0?'':`<p>${filelink(f,i)}<br>${esc(p.slice(Math.max(0,j-60),j+120))}</p>`
 })).join('')||'No indexed match.':''
 }
}
window.onhashchange=()=>{
 dialog.close()
 const [next,key,entry]=location.hash.slice(1).split('/')
 if(route==='case'&&next===route&&M?.id===key&&entry){
  const target=document.getElementById('e'+entry)
  if(target){
   $('#filter').value=''
   activityGroup('all');filter()
   $('.spotlight')?.classList.remove('spotlight')
   target.classList.add('spotlight')
   target.scrollIntoView({block:'center'})
   return
  }
 }
 scrollTo(0,0);render()
}
window.onfocus=()=>{if(U&&!dialog.open&&route==='cases'&&!$('main form')&&!$('#filter')?.value)refresh()}
refresh()
