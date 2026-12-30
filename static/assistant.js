const lawBridgeAI=(()=>{
 let owner,pro
 const notes=[[],[]]
 function account(id){
  if(owner!==id){notes.forEach(n=>n.length=0);owner=id}
 }
 function view(team){
  pro=team
  const samples=team?[
   T('A tenant disputes a $900 deduction from the deposit.','租客质疑从押金中扣除的900元。'),
   T('An employer disputes the hours on a salary claim.','雇主对工资索赔中的工时有异议。')
  ]:[
   T('My landlord kept my deposit.','房东扣留了我的押金。'),
   T('My salary is late.','我的工资迟发了。'),
   T('How do I prepare for a refund dispute?','退款纠纷需要准备什么？')
  ]
  const action=team?T('Build brief','生成摘要'):T('Find next steps','查看下一步')
  return wrap(`<div class="ai-hub">
   <div class="ai-brand">${icon('star')} LawBridge AI</div>
   <div class="ai-tabs">${link('ai',T('For individuals','个人'),team?'':'selected')}${link('ai/pro',T('For professionals','专业人士'),team?'selected':'')}</div>
   <h1>${team?T('Prepare a case brief','准备案件摘要'):T('Where should I start?','从哪里开始？')}</h1>
   <p>${team?T('Organise a fact pattern, identify potential issues and plan your next interview.','整理案情，识别潜在争点并准备面谈。'):T('Describe a situation to find a Singapore guide and a checklist for your first meeting.','描述情况，获取新加坡法律指南和首次咨询清单。')}</p>
   <form class="card" id="ai-form" autocomplete="off">
    <textarea id="ai-question" aria-label="${action}" required maxlength="1500" placeholder="${team?T('Summarise the parties, disputed facts and supporting documents…','概述各方、争议事实和相关文件…'):T('What happened? What would you like to resolve?','发生了什么？您想解决什么问题？')}"></textarea>
    <div class="bar"><small>${T('Use fictional or anonymised details.','请使用虚构或匿名信息。')}</small><button class="primary">${action} ${icon('arrow')}</button></div>
   </form>
   <div class="ai-samples">${samples.map(s=>`<button type="button">${s}</button>`).join('')}</div>
   <div id="ai-result" aria-live="polite" tabindex="-1"></div>
   <div class="ai-tools">
    ${link('dispute','<strong>'+T('Dispute room ↗','争议模拟室 ↗')+'</strong>'+T('Practise rebuttals and compare settlement scenarios.','练习反驳并比较和解方案。'),'card')}
    ${team&&(preview||['lawyer','staff'].includes(U?.role))?link('research','<strong>'+T('Research ↗','法律研究 ↗')+'</strong>'+T('Compare clauses and review source material.','比较条款并查阅资料。'),'card'):link(team?'templates':'lawyers','<strong>'+titles()[team?3:2]+' ↗</strong>'+ (team?T('Browse document templates.','浏览文件模板。'):T('Explore the directory by practice area.','按业务领域浏览律师名录。')),'card')}
   </div>
   <small>${T('On-device issue classification and keyword matching. Results can be incomplete. Verify with official sources before relying on them.','使用本地争点分类与关键词匹配。结果可能不完整，请核对官方资料。')}</small>
  </div>`)
 }
 function init(){
  const entries=notes[Number(pro)],input=$('#ai-question'),out=$('#ai-result')
  function update(){
   if(!entries.length){out.innerHTML='';return}
   const prompts={
    terms:T('Which version of the agreement did both sides accept?','双方接受了哪个版本的协议？'),
    payment:T('Which payments can be matched to a receipt or bank entry?','哪些付款有收据或银行记录？'),
    loss:T('How was each deduction calculated and documented?','每笔扣款如何计算并记录？'),
    work:T('What was promised, delivered and disputed?','承诺、履行及争议的内容分别是什么？'),
    proof:T('Which independent record supports the disputed fact?','哪些独立记录能支持争议事实？'),
    timing:T('Which dates can both sides confirm?','双方能确认哪些日期？'),
    offer:T('Which settlement terms are still open?','哪些和解条款尚未确定？'),
    other:T('What outcome does each side want?','双方希望得到什么结果？')
   }
   const q=entries.join('\n'), [i,score]=guideScores(q)[0],g=guides[i]
   const questions=[...new Set(entries.map(s=>prompts[disputeLab.classify(s)]||prompts.other))]
   const amounts=[...new Set(q.match(/(?:S?\$|SGD)\s*\d[\d,.]*|\d[\d,.]*元/gi)||[])]
   const list=items=>'<ul>'+items.map(v=>`<li>${esc(v)}</li>`).join('')+'</ul>'
   out.innerHTML=`<article class="card">
    <h2>${pro?T('Working brief','案件摘要草稿'):T('Your preparation notes','您的准备笔记')}</h2>
    ${list(entries)}
    ${pro&&amounts.length?`<strong>${T('Amounts to verify','待核实金额')}</strong> ${esc(amounts.join(' · '))}`:''}
    <h3>${pro?T('Interview questions','面谈问题'):T('Think about','思考一下')}</h3>${list(questions)}
    ${score?`<h3>${g[3+Number(zh)]}</h3><p>${topicIntro(i)}</p><strong>${pro?T('Evidence to request or verify','待收集或核实的证据'):T('What to bring','准备资料')}</strong>
    ${list(g[7+Number(zh)].split('|'))}<a href="${g[5]}" target="_blank" rel="noopener noreferrer">${g[6]} ↗</a>`:link('guides',T('No clear match. Browse all guides →','未找到匹配。浏览所有指南 →'))}
    </article><div class="bar"><button id="ai-save">${T('Download notes','下载笔记')}</button><button id="ai-clear" class="plain">${T('Clear notes','清空笔记')}</button></div>`
   $('#ai-save').onclick=()=>saveNotes(out.firstElementChild.innerText+(score?'\n'+g[5]:''),'LawBridge')
   $('#ai-clear').onclick=()=>{entries.length=0;input.value='';update();input.focus()}
  }
  $('#ai-form').onsubmit=e=>{
   e.preventDefault();e.stopPropagation()
   if(!input.value.trim())return input.focus()
   entries.push(input.value.trim());input.value=''
   update();out.focus()
  }
  document.querySelectorAll('.ai-samples button').forEach(b=>b.onclick=()=>{
   if(!input.value.trim())input.value=b.textContent
   input.focus()
  })
  update()
 }
 return {view,init,account}
})()
