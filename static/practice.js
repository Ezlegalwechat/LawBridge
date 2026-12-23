// Loaded only by GitHub Pages. Fictional records live in this document's memory.
const practice = (() => {
 let matters=[]
 const staff={id:'kai',name:'Kai Lee'}
 const id=()=>crypto.randomUUID()
 const now=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,16).replace('T',' ')
 function seed(){
  const sample=exampleMatter(true)
  Object.assign(sample,{lawyer:'Clara Tan',staff:['kai'],when:'2026-05-12T14:00'})
  for(const e of sample.events){
   e.private=['Draft','Timeline'].includes(e.kind)
   if(e.kind==='Record')Object.assign(e,{file:e.id,pages:[e.excerpt],folder:'Contracts',digest:'original'})
  }
  sample.events.push({id:'revision',file:'revision',kind:'Record',text:T('Revised agreement','修订合同'),by:'Clara Tan',at:'2026-05-03',folder:'Contracts',digest:'revision',private:true,pages:[T('Signed on 1 April. Salary is paid on the last Friday of each month.','4月1日签署。每月最后一个星期五发薪。')]})
  matters=[sample]
 }
 function sync(){
  if(!matters.length)seed()
  const pro=route==='pro'||(route==='case'&&mid?.startsWith('firm-'))
  S.team=[staff]
  S.cases=matters.map(m=>({...m,id:(pro?'firm-':'client-')+m.id,pro,
   members:[{name:m.lawyer,id:'lead'},...(m.staff.includes(staff.id)?[staff]:[])],
   events:m.events.filter(e=>pro||!e.private)}))
 }
 function notice(m){
  const next=m?link('case/'+m.id.replace(/^(firm|client)-/,m.pro?'client-':'firm-'),m.pro?T('Switch to client','切换至客户'):T('Switch to firm','切换至律所'),'btn'):btn('reset-practice',T('Reset example','重置示例'))
  return `<div class="notice bar"><div><b>${T('Practice mode · fictional data only','练习模式 · 仅使用虚构资料')}${m?' · '+(m.pro?T('Firm view','律所视图'):T('Client view','客户视图')):''}</b><br>${T('Both roles share this tab. Nothing is sent to a lawyer. Reloading clears changes.','两个角色在此标签页内切换。不会发送给律师。刷新后清空。')}</div>${next}</div>`
 }
 async function submit(path,body){
  const field=k=>String(body.get(k)||'').trim()
  const action=path.split('/')[1], text=field('text'),due=field('due')
  const pro=M?.pro && action!=='enquire'
  let m=matters.find(x=>M?.id===(pro?'firm-':'client-')+x.id)
  function add(kind,value,hidden=false,more={}){
   m.events.push({id:id(),kind,text:value,by:pro?m.lawyer:'Alex Chen',at:now(),private:hidden,...more})
  }
  if(action==='enquire'){
   const lawyer=S.lawyers.find(x=>x.id===field('lawyer')).name
   m={id:id(),lawyer,subject:field('subject'),party:field('party'),when:field('when'),status:'Enquiry',names:'Alex Chen · '+lawyer,staff:[],events:[]}
   matters.unshift(m)
   add('Enquiry',m.subject)
  }else{
   if(!m)return
   const e=m.events.find(x=>x.id===field('eid'))
   switch(action){
    case 'message':add('Message',text);break
    case 'offer':
     m.status='Offered'
     add('Conflict check',field('check'),true)
     add('Engagement terms',text)
     break
    case 'decline':m.status='Declined';break
    case 'accept':m.status='Active';add('Engagement','Example terms accepted');break
    case 'close':m.status='Closed';break
    case 'team':m.staff=m.staff.length?[]:[staff.id];break
    case 'entry':{
     const kind=field('kind')
     if(['Deadline','Appointment'].includes(kind)&&!due)return alert('Choose a date and time.')
     const shared=body.has('share')&&['Task','File request','Appointment'].includes(kind)
     const owner=M.members.find(x=>x.id===field('owner'))
     add(kind,text,!shared,{due,ref:field('ref'),done:false,assignee:kind==='Task'?(shared?'Alex Chen':owner?.name):''})
     break
    }
    case 'upload':{
     const f=body.get('file')
     if(!f?.size||f.size>1024*1024||!f.name.toLowerCase().endsWith('.txt'))return alert('Choose a fictional text file (.txt) up to 1 MB.')
     const data=await f.text()
     if(data.includes('\0'))return alert('Use a plain text file.')
     const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data)))).join('.')
     if(m!==matters.find(x=>M?.id===(pro?'firm-':'client-')+x.id))return
     add('Record',f.name,pro&&!body.has('share'),{file:id(),digest,pages:[data],folder:'Evidence'})
     break
    }
    case 'folder':e.folder=field('folder');break
    case 'done':case 'verify':e.done=!e.done;break
    case 'approve':e.done=true;add('Approved update',text);break
    case 'correct':add('Timeline revision',(e.due||'')+' '+e.text,true);Object.assign(e,{text,due,done:false});break
    default:return
   }
  }
  dialog.close()
  const dest='#case/'+(pro?'firm-':'client-')+m.id
  if(location.hash!==dest)location.hash=dest
  else {render();scrollTo(0,0)}
 }
 function click(action,value){
  if(action==='reset-practice'&&confirm(T('Discard this tab’s practice changes?','确定清空本次练习？'))){seed();render()}
  if(action==='record'){
   const e=M.events.find(x=>x.id===value)
   if(e)pop(esc(e.text),`<div class="pre">${esc(e.pages[0])}</div>${btn('export-record',T('Download text','下载文本'),e.id)}`)
  }
  if(action==='export-record')saveNotes(M.events.find(x=>x.id===value).pages[0],'practice-record')
  if(action==='export-case')saveNotes([M.subject,M.names,matterStatus(),...M.events.map(e=>[e.at,e.by,e.kind,e.due||'',e.text].join(' · '))].join('\n\n'),'fictional-case')
 }
 function matterStatus(){return 'Fictional practice · '+M.status}
 return {sync,notice,submit,click}
})()
