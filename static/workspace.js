function displayTime(value){
 if(!value)return ''
 const match=/^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2}))?$/.exec(value)
 if(!match)return esc(value)
 const date=new Date(match[1]+'T00:00:00Z')
 if(!Number.isFinite(date.valueOf()))return esc(value)
 return date.toLocaleDateString(zh?'zh-CN':'en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})+(match[2]?' · '+match[2]:'')
}
function eventLabel(kind){
 const labels={'File request':'文件请求',Message:'信息',Appointment:'预约',Task:'任务',Draft:'草稿',Record:'文件',Deadline:'截止日期',Enquiry:'咨询','Approved update':'已批准的更新',Active:'进行中',Closed:'已结案',Offered:'已邀约',Declined:'已拒绝'}
 return esc(zh&&Object.hasOwn(labels,kind)?labels[kind]:kind)
}
function exampleMatter(pro){
 const make=(kind,text,day,extra={})=>({kind,text,id:'sample'+day,at:'2026-05-'+day,by:'Clara Tan',...extra})
 const events=[
  make('Record',T('Employment agreement','劳动合同'),'01',{excerpt:T('Signed on 1 April. Salary is paid monthly.','4月1日签署。按月支付工资。')}),
  make('Message',T('The message says “We will pay this Friday.” Which date does that mean?','短信说“我们这周五付款”。这是指哪一天？'),'04',{by:'Alex Chen'}),
  make('File request',T('Please bring the April payslip.','请带上四月工资单。'),'05',{due:'2026-05-11T09:00'}),
  make('Task',T('Confirm the pay period','确认工资期'),'06',{done:true}),
  make('Appointment',T('Video consultation with Clara Tan','与 Clara Tan 视频咨询'),'07',{due:'2026-05-12T14:00'})
 ]
 if(pro)events.push(make('Timeline',T('Employment agreement signed','签署劳动合同'),'08',{ref:'sample01 p.1',due:'2026-04-01',done:true}),
 make('Timeline',T('Possible payment date • check which Friday','可能的付款日期 • 确认哪个周五'),'09',{ref:'sample04',due:'2026-05-08'}),
 make('Draft',T('Confirm the payment date before sending the update.','发送进展前请确认付款日期。'),'10'))
 return {id:'example',status:'Active',names:'Alex Chen · Clara Tan',subject:T('April salary enquiry','四月薪资咨询'),party:'Sample Workshop',events}
}
function timeline(items){
 const states=[T('Verified','已核实'),T('Needs review','待核实'),T('Requested','已请求')]
 return `<ol class="rail">${items.map(([date,title,state,action])=>`<li class="status${state}"><div class="bar"><time>${displayTime(date)}</time><small>${states[state]}</small></div><strong>${esc(title)}</strong>${action}</li>`).join('')}</ol>`
}
function chronology(m,demo=false){
 const points=m.events.filter(e=>['Timeline','File request'].includes(e.kind))
 return timeline(points.sort((a,b)=>(a.due||'z').localeCompare(b.due||'z')).map(e=>{
  const [id,page]=(e.ref||e.id).split(' p.')
  const src=m.events.find(x=>x.id===id)
  const label=esc((src?.kind||'Record')+(page?' · p.'+page:''))+' ↗'
  return [(e.due||T('Undated','无日期')).replace('T',' '),e.text,e.done?0:e.kind=='Timeline'?1:2,
   demo?btn('source',label,id,'plain'):link('case/'+m.id+'/'+id,label)]
 }))||''
}
function stage(status){
 const phases=['Enquiry','Offered','Active','Closed']
 if(status==='Declined')return '<p>Enquiry declined</p>'
 return `<ol class="stages">${phases.map((p,i)=>`<li class="${i<=phases.indexOf(status)?'reached':''}">${zh?['已咨询','已邀约','进行中','已结案'][i]:p}</li>`).join('')}</ol>`
}
function workspace(pro){
 const list=S.cases
 const base=preview&&pro?'pro':'cases'
 const labels={overview:T('Overview','概览'),matters:T('Matters','案件'),inbox:T('Inbox','收件箱'),tasks:T('Tasks','任务'),calendar:T('Calendar','日程'),files:T('Documents','文件')}
 if(pro)Object.assign(labels,{timeline:T('Timeline','时间线'),drafts:T('Drafts & AI','草稿与人工智能'),team:T('Team','团队'),plan:T('Firm plan','律所方案')})
 const tab=Object.hasOwn(labels,mid)?mid:'overview'
 const all=list.flatMap(m=>m.events.map(e=>({m,e})))
 const open=all.filter(({m,e})=>m.status=='Active'&&!e.done)
 const todos=open.filter(({e})=>['Task','File request','Deadline'].includes(e.kind))
 const messages=all.filter(({e})=>['Message','Enquiry','Approved update'].includes(e.kind)).sort((a,b)=>b.e.at.localeCompare(a.e.at))
 const agenda=open.filter(({e})=>e.due&&['Task','File request','Deadline','Appointment'].includes(e.kind)).sort((a,b)=>a.e.due.localeCompare(b.e.due))
 const files=all.filter(({e})=>e.kind==='Record')
 const drafts=all.filter(({e})=>e.kind==='Draft')
 const empty=`<p class="muted">${T('Nothing here yet.','暂无记录。')}</p>`
 const place=(m,e)=>link('case/'+m.id+'/'+e.id,T('Open entry →','查看 →'))
 const rows=items=>items.map(({m,e})=>`<div class="entry" data-search="${esc([m.subject,e.text,e.folder,e.kind].join(' '))}"><div><small>${esc(m.subject)} · ${eventLabel(e.folder||e.kind)} · ${esc(e.by)}${e.assignee?' → '+esc(e.assignee):''}</small><strong>${esc(e.text.slice(0,150))}</strong><time>${displayTime(e.due||e.at)}${e.done?' ✓':''}</time></div>${place(m,e)}</div>`).join('')||empty
 const matters=list.map(m=>{
  const content=`<span class="badge">${eventLabel(m.status)}</span> ${!preview&&localStorage[U.id+m.id]!=m.events.length?T('● New activity','● 新动态'):''}<h3>${esc(m.subject)}</h3><small>${esc(m.names)}</small>${stage(m.status)}`
  return `<a class="card" href="#${'case/'+m.id}" data-search="${esc([m.names,m.subject,m.party,m.status].join(' '))}">${content}</a>`
 }).join('')||empty
 const metrics=[['matters',list.length],['tasks',todos.length],['calendar',agenda.length],['files',files.length]]
 const glyphs={overview:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',inbox:'M2 5h20v14H2z M2 6l10 8L22 6',tasks:'M3 6l2 2 4-5M12 6h9M3 15l2 2 4-5M12 15h9',calendar:'M3 5h18v16H3zM3 10h18M8 2v6M16 2v6',files:'M2 5h8l2 3h10v12H2z',timeline:'M6 8v8M6 3a2.5 2.5 0 1 1-.01 0M6 16a2.5 2.5 0 1 1-.01 0M12 6h9M12 19h9',matters:paths.bag,drafts:paths.paper,team:paths.people,plan:'M2 5h20v14H2zM2 10h20M6 15h4'}
 const menu=Object.entries(labels).map(([k,v])=>link(base+'/'+k,`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="${glyphs[k]}"/></svg>${v}`,tab===k?'chosen':'')).join('')
 const title=tab==='overview'?(pro?T('Professional workspace','专业工作台'):T('My cases','我的案件')):labels[tab]
 let content=''
 if(tab==='overview')content=`<div class="stats">${metrics.map(([k,num])=>link(base+'/'+k,`<strong>${num}</strong>${labels[k]} ↗`)).join('')}</div><div class="priority"><div><div class="bar"><h3>${T('Open tasks','待办任务')}</h3>${link(base+'/tasks',T('All tasks →','所有任务 →'))}</div>${rows(todos.slice(0,3))}</div>
 <div><div class="bar"><h3>${T('Meetings','会面安排')}</h3>${link(base+'/calendar',T('Calendar →','日程 →'))}</div>${rows(agenda.filter(({e})=>e.kind==='Appointment').slice(0,2))}</div></div>
 <div class="bar"><h3>${labels.matters}</h3>${link(base+'/matters',T('View all →','查看全部 →'))}</div><div class="grid">${matters}</div>`
 if(tab==='matters')content=search('filter',T('Name, topic or status','姓名、主题或状态'))+`<div class="grid">${matters}</div>`
 if(['inbox','files','tasks','drafts'].includes(tab))content=search('filter',T('Filter entries','搜索记录'))+rows(({inbox:messages,files,tasks:todos,drafts})[tab])
 if(tab==='drafts'&&!preview)content+=`<p>${T('Open an active matter for drafting, comparison and optional local model tools.','进入进行中的案件起草文件、比较版本和使用可选的本地模型。')}</p>`+link(base+'/matters',labels.matters+' →')
 if(tab==='calendar')content=calendarGrid(agenda)+`<p>${T('Singapore time · scheduled events and outstanding deadlines','新加坡时间 · 日程与待办截止日期')}</p>`+rows(agenda)
 if(tab==='timeline')content=list.map(m=>`<h3>${esc(m.subject)}</h3>${chronology(m,false)}${link('case/'+m.id,T('Open matter →','查看案件 →'))}`).join('')||empty
 if(preview&&['tasks','files','drafts','inbox','calendar'].includes(tab))content+=`<p>${link('case/'+list.find(m=>m.id.endsWith('-example')).id,T('Open sample case →','查看示例案件 →'),'btn')}</p>`
 if(tab==='plan')content=`<div class="card"><span class="badge">${T('Proposed pricing · no charges','建议定价 · 不收费')}</span><h2>S$399 / ${T('month','月')}</h2>
 <p>${T('Up to five staff accounts and 20 new case timelines per month. Client access is free. Professional fees are separate.','最多五个员工账户，每月20条新案件时间线。客户免费使用。专业费用另计。')}</p>
 ${S.trial?`<p>Trial end date · ${esc(S.trial.until)}</p>`:''}
 <small>${T('No subscription will start automatically.','不会自动订阅。')}</small></div>`
 if(tab==='team')content=preview?'<p>Clara Tan · Lead<br>Kai Lee · Paralegal</p>':(S.team||[]).map(x=>`<p>${esc(x.name)} · ${esc(x.category)}</p>`).join('')||empty
 return wrap(`<div class="desk"><div class="side"><div class="bar"><b>${preview?(pro?T('Firm workspace','律所工作台'):T('Client portal','客户门户')):esc(U.name)}</b><button data-do="fold" aria-label="${T('Toggle workspace menu','切换工作台菜单')}" aria-expanded="true" class="plain">☰</button></div><div class="menu">${menu}${link('dispute',T('Dispute room →','争议模拟室 →'))}${pro?link('research',T('Research →','法律研究 →')):''}${preview?link(pro?'cases':'pro',pro?T('Client view','客户视图'):T('Firm view','律师视图')):btn('profile',T('Settings','设置'),'','plain')}</div></div>
 <div class="work">${preview?practice.notice():''}
 <div class="bar"><h1>${title}</h1>${pro?'':link('lawyers',titles()[2],'btn primary')}</div>${content}</div></div>`)
}
function tour(){
 const labels=[T('Ask','提问'),T('Connect','联系律师'),T('Manage','管理案件')]
 return wrap(`<p>${link("home",T("← Home","← 首页"))}</p><div class="journey"><div><span class="tag">${T('Guided tour · sample case','使用演示 · 示例案件')}</span><h1>${T('From a missed payment to a case timeline','从拖欠工资到案件时间线')}</h1>
 <p>${T('An employer promises to pay “this Friday”. Walk through a fictional salary enquiry and check the original records.','雇主承诺“本周五”发薪。通过虚构案例查看原始记录。')}</p>
 <div class="row">${labels.map((l,i)=>btn('walk',l,i,i===0?'primary':'')).join('')}</div><p id="lesson" aria-live="polite">${lesson(0)}</p>
 ${link(preview?'pro/timeline':'pro',T('Explore the professional portal →','探索专业门户 →'))}</div>
 <div class="paper"><strong>${T('Evidence timeline','证据时间线')}</strong>${chronology(exampleMatter(true),true)}</div></div>
 <div class="row">${link(preview?'case/client-example':'cases',T('Open client view','打开客户视图'),'btn primary')}${link(preview?'case/firm-example':'pro',T('Open professional view','打开专业视图'),'btn')}</div>`)
}
function landingExtras(){
 return `<section class="wrap questions"><div><h2>${T('Common questions','常见问题')}</h2>${link('guides',T('Browse all guides →','浏览所有指南 →'))}</div>
 <div>${details(T('Where should I start?','如何开始？'),T('Describe the topic in a few words, such as “unpaid salary” or “tenancy deposit”. Open a suggested guide for a checklist and links to the relevant Singapore authorities.','输入“拖欠工资”或“租房押金”等关键词，打开推荐指南，查看清单和新加坡相关机构的链接。'))}
 ${details(T('Can I speak to a lawyer here?','我能在这里联系律师吗？'),T('The directory currently uses sample profiles. You can practise preparing a consultation request. No request is sent to a law firm.','目前目录展示示例资料。您可以练习准备咨询申请，申请不会发送给律所。'))}
 ${details(T('How does the case workspace work?','案件工作台如何使用？'),(preview?T('Explore both sides of a sample case in one tab. Changes clear when you reload. Please leave out personal details and confidential documents.','在同一标签页体验示例案件的双方视角。刷新后更改会清空。请勿输入个人资料或机密文件。'):T('In this pilot, clients and assigned staff can view shared records. Use sample data only.','试用期间客户与获授权员工可查看共享记录。请仅使用示例数据。'))+' '+link('tour',T('View the tour →','查看演示 →')))}
 ${details(T('Can I file a claim through LawBridge?','可以通过 LawBridge 提交索赔吗？'),T('Filing takes place through the relevant authority. Each guide links to an official website where you can check the process and deadlines.','请通过相关机构提交申请。每份指南均提供官方网站链接，方便查阅流程及期限。'))}</div></section>`
}
function lesson(i){
 return [T('Start with the exact wording. Keep the message and its timestamp together.','保存原话与时间戳。'),T('Bring the contract and pay records to the meeting. Flag any missing months.','携带合同与工资记录，注明缺失月份。'),T('The team checks each date before approving an update. Select a source on the timeline to inspect it.','团队会核实每个日期。点击时间线上的来源查看原始记录。')][i]
}


function calendarGrid(events){
 const first=preview?'2026-05':new Date(Date.now()+8*3600000).toISOString().slice(0,7)
 let month=location.hash.split('/')[2]
 if(!/^20\d\d-(0[1-9]|1[012])$/.test(month))month=first
 const date=new Date(month+'-01T12:00:00Z')
 const shift=n=>new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+n,1)).toISOString().slice(0,7)
 const base=(preview&&route==='pro'?'pro':'cases')+'/calendar/'
 const count=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate()
 return `<section class="card"><div class="bar">${link(base+shift(-1),'←','btn')}<b>${date.toLocaleString(zh?'zh-CN':'en-SG',{month:'long',year:'numeric',timeZone:'UTC'})}</b>${link(base+shift(1),'→','btn')}</div>
 <div class="month">${(zh?'日一二三四五六':'SMTWTFS').split('').map(d=>`<small>${d}</small>`).join('')}${repeat(date.getUTCDay(),()=>'<span></span>')}
 ${repeat(count,i=>{
 const key=month+'-'+String(i+1).padStart(2,'0')
 return events.some(x=>x.e.due.startsWith(key))?btn('agenda',i+1,key,'primary'):`<span>${i+1}</span>`
 })}</div></section>`
}
function followUp(q,scores){
 const i=scores[0][0]
 const questions=[
 T('Is this about missing pay or a contract?','是拖欠工资还是合同问题？'),
 T('Is this about rent or a deposit?','是租金还是押金问题？'),
 T('Are you asking about divorce or maintenance?','您想了解离婚还是赡养问题？')]
 return `${U&&S.ai&&!U.locked?btn('model-guide',T('Match with local AI','使用本地模型匹配'),q):''}<form data-path="followup">
 <input type="hidden" name="previous" value="${esc(q)}">
 <label>${scores[0][1]&&questions[i]||T('What other issue would you like to explore?','您还想了解什么问题？')}<input name="q" maxlength="300" required autocomplete="off"></label>
 <button class="primary">${T('Find related guides','查找相关指南')}</button></form>`
}
