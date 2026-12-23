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
 return `<ol class="rail">${items.map(([date,title,state,action])=>`<li class="status${state}"><div class="bar"><time>${esc(date)}</time><small>${states[state]}</small></div><strong>${esc(title)}</strong>${action}</li>`).join('')}</ol>`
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
 const list=preview?[exampleMatter(pro)]:S.cases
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
 const place=(m,e)=>preview?btn('source',T('View example','查看示例'),e.id,'plain'):link('case/'+m.id+'/'+e.id,T('Open entry →','查看 →'))
 const rows=items=>items.map(({m,e})=>`<div class="entry" data-search="${esc([m.subject,e.text,e.folder,e.kind].join(' '))}"><div><small>${esc(m.subject)} · ${esc(e.folder||e.kind)} · ${esc(e.by)}${e.assignee?' → '+esc(e.assignee):''}</small><strong>${esc(e.text.slice(0,150))}</strong><time>${esc((e.due||e.at).replace('T',' '))}${e.done?' ✓':''}</time></div>${place(m,e)}</div>`).join('')||empty
 const matters=list.map(m=>{
  const content=`<span class="badge">${esc(m.status)}</span> ${!preview&&localStorage[U.id+m.id]!=m.events.length?T('● New activity','● 新动态'):''}<h3>${esc(m.subject)}</h3><small>${esc(m.names)}</small>${stage(m.status)}`
  return `<a class="card" href="#${preview?base+'/'+(pro?'timeline':'inbox'):'case/'+m.id}" data-search="${esc([m.names,m.subject,m.party,m.status].join(' '))}">${content}</a>`
 }).join('')||empty
 const metrics=[['matters',list.length],['tasks',todos.length],['calendar',agenda.length],['files',files.length]]
 const menu=Object.entries(labels).map(([k,v])=>link(base+'/'+k,v,tab===k?'chosen':'')).join('')
 const title=tab==='overview'?(pro?T('Professional workspace','专业工作台'):T('My cases','我的案件')):labels[tab]
 let content=''
 if(tab==='overview')content=`<div class="stats">${metrics.map(([k,num])=>link(base+'/'+k,`<strong>${num}</strong>${labels[k]} ↗`)).join('')}</div><h3>${T('Needs attention','需要处理')}</h3>${rows(todos.slice(0,3))}<h3>${labels.matters}</h3><div class="grid">${matters}</div>`
 if(tab==='matters')content=search('filter',T('Name, topic or status','姓名、主题或状态'))+`<div class="grid">${matters}</div>`
 if(['inbox','files','tasks','drafts'].includes(tab))content=search('filter',T('Filter entries','搜索记录'))+rows(({inbox:messages,files,tasks:todos,drafts})[tab])
 if(tab==='drafts')content+=`<p>${T('Open an active matter for drafting, comparison and optional local model tools.','进入进行中的案件起草文件、比较版本和使用可选的本地模型。')}</p>`+link(base+'/matters',labels.matters+' →')
 if(tab==='calendar')content=calendarGrid(agenda)+`<p>${T('Singapore time · scheduled events and outstanding deadlines','新加坡时间 · 日程与待办截止日期')}</p>`+rows(agenda)
 if(tab==='timeline')content=list.map(m=>`<h3>${esc(m.subject)}</h3>${chronology(m,preview)}${preview?'':link('case/'+m.id,'Open matter →')}`).join('')||empty
 if(tab==='plan')content=`<div class="card"><span class="badge">${T('Proposed pricing · no charges','建议定价 · 不收费')}</span><h2>S$399 / ${T('month','月')}</h2>
 <p>${T('Up to five staff accounts and 20 new case timelines per month. Client access is free. Professional fees are separate.','最多五个员工账户，每月20条新案件时间线。客户免费使用。专业费用另计。')}</p>
 ${S.trial?`<p>Trial end date · ${esc(S.trial.until)}</p>`:''}
 <small>${T('No subscription will start automatically.','不会自动订阅。')}</small></div>`
 if(tab==='team')content=preview?'<p>Clara Tan · Lead<br>Kai Lee · Paralegal</p>':(S.team||[]).map(x=>`<p>${esc(x.name)} · ${esc(x.category)}</p>`).join('')||empty
 return wrap(`<div class="desk"><div class="side"><div class="bar"><b>${preview?'LawBridge':esc(U.name)}</b>${btn('fold','☰','','plain')}</div><div class="menu">${menu}${pro&&!preview?link('research','Research ↗'):''}${preview?link(pro?'cases':'pro',pro?T('Client view','客户视图'):T('Firm view','律师视图')):btn('profile',T('Settings','设置'),'','plain')}</div></div>
 <div class="work">${preview?`<p class="notice">${T('Interactive example · Fictional records only. Sign-in, private messages and uploads are unavailable here.','互动示例 · 仅供演示，无法登录、私信或上传。')}</p>`:''}
 <div class="bar"><h1>${title}</h1>${pro?'':link('lawyers',titles()[2],'btn primary')}</div>${content}</div></div>`)
}
function landingExtras(){
 const labels=[T('Ask','提问'),T('Connect','联系律师'),T('Manage','管理案件')]
 return wrap(`<div class="journey"><div><span class="tag">${T('A worked example','案例演示')}</span><h2>${T('Which Friday did they mean?','他们说的是哪一个星期五？')}</h2>
 <p>${T('An employer promises to pay “this Friday”. Walk through a fictional salary enquiry and check the original records.','雇主承诺“本周五”发薪。通过虚构案例查看原始记录。')}</p>
 <div class="row">${labels.map((l,i)=>btn('walk',l,i,i===0?'primary':'')).join('')}</div><p id="lesson" aria-live="polite">${lesson(0)}</p>
 ${link(preview?'pro/timeline':'pro',T('Explore the professional portal →','探索专业门户 →'))}</div>
 <div class="paper"><strong>${T('Evidence timeline','证据时间线')}</strong>${chronology(exampleMatter(true),true)}</div></div>
 <div class="grid"><div class="card"><h3>${T('For individuals','个人客户')}</h3><p>${T('Prepare a checklist, request a meeting and track shared tasks.','准备清单、预约咨询并跟进任务。')}</p>${link('guides',titles()[1]+' →')}</div>
 <div class="card"><h3>${T('For legal teams','法律团队')}</h3><p>${T('Review evidence, delegate work and approve client updates.','审核证据、分配工作并批准客户更新。')}</p>${link('pro',T('View workspace →','查看工作台 →'))}</div></div>
 <h2>${T('Common questions','常见问题')}</h2>
 ${details(T('Is this legal advice?','这是法律建议吗？'),T('No. Guides point to official resources. Speak with a qualified professional about your situation.','不是。指南提供官方资源。请向专业人士咨询。'))}
 ${details(T('Who sees my records?','谁可以查看我的记录？'),T('In the pilot, shared entries are visible to the client and assigned team. Firm notes and drafts stay within the assigned team. Use fictional information only.','试用版共享记录仅供客户和相关团队查看。内部笔记和草稿仅限团队成员查看。仅使用虚构资料。'))}
 ${details(T('Can I submit a claim here?','可以在这里提交索赔吗？'),T('No. Follow the official links in each guide for filing information.','不可以。请查看各指南中的官方链接。'))}`)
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
