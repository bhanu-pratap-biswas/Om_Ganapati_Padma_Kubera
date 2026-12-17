(() => {
  const one = (sel, root=document) => root.querySelector(sel);
  const all = (sel, root=document) => [...root.querySelectorAll(sel)];
  const toggle = (btn, open) => {
    btn.setAttribute("aria-expanded",open);
    btn.nextElementSibling.hidden=!open;
  };
  const burger=one('.sburger'), nav=one('.snav');
  function menu(open) {
    nav.classList.toggle('open',open);
    burger.setAttribute('aria-expanded',open);
    burger.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  }
  function collapse(except=null) {
    all('.sdrop-btn').forEach(btn=> { if(btn!==except)toggle(btn,false) });
  }
  if(burger){
    burger.onclick=()=>{collapse();menu(!nav.classList.contains("open"))};
    all('.sdrop-btn').forEach(btn=>btn.onclick=()=>{collapse(btn);toggle(btn,btn.nextElementSibling.hidden)});
    document.addEventListener('click',e=>{
      if(!e.target.closest('.sdrop'))collapse();
      if(!e.target.closest('.sbar')||e.target.closest('.snav a'))menu(false);
    });
    document.addEventListener("focusin",e=>{
      if(!e.target.closest('.sbar'))menu(false);
      if(!e.target.closest('.sdrop'))collapse();
    });
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape')return;
      const active=one('.sdrop-btn[aria-expanded=true]');
      if(active){collapse();active.focus()}
      else if(nav.classList.contains('open')){menu(false);burger.focus()}
    });
    matchMedia('(max-width:1080px)').addEventListener('change',()=>{menu(false);collapse()});
  }
  const q=one('#domainQuery');
  if(q){
    const list=one('.programs'), cards=all('.program'), tabs=all('.catalog-tabs button'),sort=one('#sort');
    let topic="All", ascending=true;
    function render(){
      let found=0;
      cards.forEach(el=>{
        el.hidden=!(topic==='All'||el.dataset.topic===topic)||!el.textContent.toLowerCase().includes(q.value.trim().toLowerCase());
        if(!el.hidden)found++;
      });
      one('.c-count').textContent=found?found+(found===1?' domain':' domains'):'No matching domains. Try a different skill or category.';
    }
    tabs.forEach(t=>t.onclick=()=>{topic=t.textContent;tabs.forEach(b=>b.setAttribute('aria-pressed',b===t));render()});
    sort.onclick=()=>{
      cards.sort((a,b)=>one('h3',a).textContent.localeCompare(one('h3',b).textContent)*(ascending?1:-1));
      list.append(...cards);ascending=!ascending;
      sort.lastChild.nodeValue=ascending?' Sort A–Z':' Sort Z–A';
    };
    q.addEventListener('input',render);
  }
  const domain=one('#registrationForm #internshipDomain');
  if(domain){
    const key=new URLSearchParams(location.search).get('domain');
    const option=[...domain.options].find(o=>key&&o.dataset.track===key);
    if(option)option.selected=true;
  }
  const launcher=one('#chat-open');
  if(launcher){
    const flow=one('#chat-flow'),chat=one('#help-chat'),input=one('input',chat);
    launcher.onclick=()=>{toggle(launcher,chat.hidden);if(!chat.hidden)input.focus()};
    chat.onkeydown=e=>{if(e.key==='Escape'){toggle(launcher,false);launcher.focus()}};
    const responses=[
     [/recover|lost|download again/i,'Look up an assessment certificate by email. For a paid internship certificate, use your registration ID on the internship certificate page.','recover-certificate','Recover assessment certificate'],
     [/verify|verification/i,'Search by candidate ID or name. For an ISIC number, use the verification section on the internship certificate page.','certificate','Check a record'],
     [/assessment|quiz|test/i,'Choose a subject and complete the timed assessment. Its certificate is separate from an internship certificate.','assessment','Skill assessments'],
     [/certificate|fee|payment/i,'You can apply, check your payment status or retrieve an internship certificate here.','internship-certificate','Certificate portal'],
     [/task|project|submission/i,'Choose your domain to see its tasks. Use Submit Tasks when your project links are ready.','task','Find your tasks'],
     [/domain|course|field/i,'Explore 20 domains, including web development, AI, analytics and design.','domains','See domains'],
     [/placement|job|salary|stipend/i,'InternSpark offers practical experience and career guidance. A job or stipend is not guaranteed.','faq','Read FAQs'],
     [/lor|recommend/i,'Check your eligibility with your mentor before requesting a recommendation.','lor','Recommendation letter'],
     [/report|performance/i,'Use your internship details to prepare your report card.','report-card','Report card'],
     [/offer/i,'Use your selection email for the correct candidate ID and dates.','offer-letter','Offer letter'],
     [/apply|registration|duration|weeks|months/i,'Review the internship duration and start date, then submit the registration form.','internship','Apply online'],
     [/^hi\b|hello|hey/i,'Welcome! You can start by exploring the available internship domains.','domains','Browse domains']
    ];
    one('form',chat).onsubmit=e=>{
      e.preventDefault();const msg=input.value.trim();if(!msg)return;
      const ask=document.createElement('p');ask.className='ask';ask.textContent=msg;flow.append(ask);input.value='';
      const [,reply,path,label]=responses.find(([match])=>match.test(msg))||[null,'Our team can help with this question.','contact','Contact support'];
      const answer=document.createElement('p'),link=document.createElement('a');link.href=path+'.html';link.textContent=label;
      answer.append(reply+' ',link);flow.append(answer);flow.scrollTop=flow.scrollHeight;input.focus();
    };
  }
})();
// Navigation search runs locally. The list of projects comes from the domain catalog.
(() => {
 const dialog = document.querySelector('#global-search');
 const launcher = document.querySelector('.nav-search');
 const input = dialog.querySelector('input');
 const results = dialog.querySelector('.matches');
 const root = new URL('.', document.querySelector('.slogo').href);
 const pages = Array.from(document.querySelectorAll('.snav a, .slegal>div a'), link => [
   link.textContent.trim(), 'Page', link.href
 ]);
 const tracks = [["Frontend Developer", "HTML, CSS, JavaScript", "task/frontend_developer.html"], ["Python Developer", "Python, files, APIs", "task/pythondeveloper.html"], ["Data Analytics", "Excel, SQL, Power BI", "task/data_analyst.html"], ["UX/UI Design", "Figma, wireframes, prototypes", "task/uxui.html"], ["React.JS", "React, hooks, APIs", "task/reactdeveloper.html"], ["MERN Stack Developer", "MongoDB, Express, React, Node", "task/mern.html"], ["Artificial Intelligence", "AI models, Python, automation", "task/artificial_integence.html"], ["Java Developer", "Java, OOP, JDBC", "task/javadeveloper.html"], ["Business Analytics", "Data analysis, KPIs, reports", "task/business_analytics.html"], ["Data Science", "Python, statistics, data modelling", "task/data_science.html"], ["Machine Learning", "Python, training, prediction", "task/machine_learning.html"], ["Digital Marketing", "Search, social media, campaigns", "task/digitalmarketing.html"], ["Cybersecurity", "Security basics, networks, risk", "task/cybersecurity.html"], ["Cloud Computing", "Cloud hosting, storage, deployment", "task/cloud_computing.html"], ["DevOps", "Git, Docker, CI/CD", "task/devops.html"], ["Android Developer", "Kotlin, Java, Android Studio", "task/androiddeveloper.html"], ["C++/C Programming", "C, C++, data structures", "task/CProgramming.html"], [".NET Developer", "C#, ASP.NET, web APIs", "task/ASP.NETdeveloper.html"], ["Embedded Systems", "Microcontrollers, sensors, IoT", "task/embedded_systems.html"], ["VLSI", "Digital logic, RTL, verification", "task/VLSI.html"]];
 const items = [...pages,...tracks];
 function refresh(){
   const normalize = s => s.toLowerCase().replace(/[^a-z0-9+#]/g,'');
   const term=normalize(input.value);
   const hits=term?items.filter(([title,keys])=>normalize(title+' '+keys).includes(term)):pages.slice(1,9);
   dialog.querySelector('p').textContent=!term?'Quick links':hits.length?hits.length+(hits.length===1?' result':' results'):'No results. Try a skill, task or document name.';
   results.replaceChildren(...hits.map(([name,tag,url])=>{
     const a=document.createElement('a'),meta=document.createElement('small');
     a.href=new URL(url,root);a.textContent=name;meta.textContent=tag==='Page'?tag:'Project tasks';a.append(meta);
     a.onclick=()=>dialog.close();
     return a;
   }));
   results.scrollTop=0;
 }
 launcher.onclick=()=>{input.value='';refresh();dialog.showModal();input.focus()};
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.onclick=event=>{if(event.target===dialog&&event.clientY<dialog.getBoundingClientRect().top)dialog.close()};
 input.oninput=refresh;
 input.onkeydown=event=>{if(event.key==='Enter')results.querySelector('a')?.click();if(event.key==='ArrowDown')results.querySelector('a')?.focus()};
 document.addEventListener('keydown',event=>{
   if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!dialog.open)launcher.click()}
 });
 document.querySelectorAll('.copyyear').forEach(node=>node.textContent=new Date().getFullYear());
 const batch=document.querySelector('#batch');
 if(batch&&new Date()>new Date(batch.dateTime+'T23:59:59+05:30')){
   const check=document.createElement('a');
   check.href='contact.html';check.textContent='Ask about the next intake';batch.replaceWith(check);
 }
})();
