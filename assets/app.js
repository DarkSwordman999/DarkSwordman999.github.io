const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const OWNER='DarkSwordman999', BASE='https://api.github.com/users/'+OWNER, NS='http://www.w3.org/2000/svg';
const COPY={en:{skip:"Skip to content",navAbout:"About",navSkills:"Skills",navProjects:"Projects",public:"PUBLIC PROFILE",focus:"BACKEND / DATA / ML",student:"Tula State University · Applied Informatics",heroTitle:"From data.<br>To <em>working</em><br>systems<span class='cursor' aria-hidden='true'></span>",heroLead:"Vladislav, Python developer. I design databases and backends, build decision-support applications with ML, usable interfaces and verifiable results.",viewProjects:"Explore projects",studentShort:"Vladislav · Tula State University",terminal1:"domain → data → code → deploy",terminal2:"measure → compare → improve",terminal3:"real data, documented results",repos:"Repositories",showcase:"Showcased",stars:"Stars",auto:"Automatic GitHub refresh",refresh:"Refresh ↻",aboutTitle:"Engineering mindset",aboutLead:"Three areas that meet in a working product.",about1:"Systems and APIs",about1text:"Python, FastAPI and Django. Business rules, roles, web interfaces and transactional workflows.",about2:"Data and SQL",about2text:"PostgreSQL and SQL Server: ETL, indexing, consistency, reports and reproducible measurements.",about3:"Applied ML",about3text:"Credit risk, demand forecasting, data analysis and LLM fine-tuning. Real data and explicit model limitations.",skillsTitle:"Knowledge graph",skillsLead:"A living graph links technologies and languages to their actual repositories. Select a node to explore its connections.",graphAll:"All connections",graphCore:"Core technologies",reset:"Reset",legendSkill:"Skill",legendProject:"Project",chooseNode:"Select a node",chooseText:"Drag nodes, zoom or select a technology. Connections come from public repository languages and topics.",projectsTitle:"Projects",projectsLead:"Working software, databases and research. New public repositories are automatically discovered.",search:"Search projects and technologies",contactTitle:"Code, research, progress.",contactLead:"Public repositories, source code, tests and revision history on GitHub.",visitGitHub:"Visit GitHub ↗︎",footer:"Public GitHub API data · no artificial commits",up:"Back to top ↑",all:"All",ml:"Applied ML",data:"Data / SQL",desktop:"Desktop",enterprise:"Enterprise",backend:"Backend",other:"Other",open:"Explore →",updated:"Updated",result:"Projects",empty:"No matching projects. Try another query.",noDesc:"See the repository for its documentation.",live:"LIVE · ",cached:"CACHE · ",snapshot:"BUILD · ",links:"Connected projects",skills:"Connected skills",source:"GitHub description",repo:"Repository ↗︎",demo:"Live demo ↗︎",details:"Technical documentation ↗︎",loading:"Loading public repositories",failed:"GitHub data is temporarily unavailable",graphDetail:"Related repositories"},
ru:{skip:"К содержанию",navAbout:"Обо мне",navSkills:"Навыки",navProjects:"Проекты",public:"PUBLIC PROFILE",focus:"BACKEND / DATA / ML",student:"ТулГУ · ИПМКН · прикладная информатика",heroTitle:"Из данных.<br>В <em>работающие</em><br>системы<span class='cursor' aria-hidden='true'></span>",heroLead:"Владислав, Python-разработчик. Проектирую базы данных и backend, создаю прикладные системы с ML, пользовательским интерфейсом и проверяемыми результатами.",viewProjects:"Смотреть проекты",studentShort:"Владислав · ТулГУ",terminal1:"domain → data → code → deploy",terminal2:"measure → compare → improve",terminal3:"real data, documented results",repos:"Репозитории",showcase:"В витрине",stars:"Звёзды",auto:"Автообновление GitHub",refresh:"Обновить ↻",aboutTitle:"Инженерный подход",aboutLead:"Три направления, которые объединяются в работающем продукте.",about1:"Системы и API",about1text:"Python, FastAPI и Django. Бизнес-логика, роли, веб-интерфейсы и транзакционные сценарии.",about2:"Данные и SQL",about2text:"PostgreSQL и SQL Server: ETL, индексы, консистентность, отчётность и воспроизводимые измерения.",about3:"Прикладной ML",about3text:"Скоринг, прогноз спроса, анализ данных, дообучение LLM. Реальные данные и явные ограничения моделей.",skillsTitle:"Карта навыков",skillsLead:"Живой граф: языки и технологии связаны с репозиториями, в которых они используются. Выбери узел, чтобы увидеть связи.",graphAll:"Все связи",graphCore:"Основные технологии",reset:"Сброс",legendSkill:"Навык",legendProject:"Проект",chooseNode:"Выбери узел",chooseText:"Перетащи узлы, приблизь карту или нажми на технологию. Связи основаны на открытых языках и темах репозиториев.",projectsTitle:"Проекты",projectsLead:"Рабочие приложения, базы данных и исследования. Витрина автоматически подхватывает новые публичные репозитории.",search:"Поиск проектов и технологий",contactTitle:"Код, исследования, развитие.",contactLead:"Открытые репозитории, исходный код, тесты и история изменений на GitHub.",visitGitHub:"Открыть GitHub ↗︎",footer:"Данные из публичного GitHub API · без искусственных коммитов",up:"Вверх ↑",all:"Все",ml:"Прикладной ML",data:"Данные / SQL",desktop:"Desktop",enterprise:"Enterprise",backend:"Backend",other:"Другие",open:"Подробнее →",updated:"Обновлён",result:"Проектов",empty:"Проекты не найдены. Попробуй другой запрос.",noDesc:"Документация находится в репозитории.",live:"LIVE · ",cached:"КЕШ · ",snapshot:"СБОРКА · ",links:"Связанные проекты",skills:"Связанные навыки",source:"Описание GitHub",repo:"Репозиторий ↗︎",demo:"Демо ↗︎",details:"Техническая документация ↗︎",loading:"Загрузка публичных репозиториев",failed:"GitHub временно недоступен",graphDetail:"Связанные репозитории"}};
Object.assign(COPY.ru,{navContact:"Контакты",retype:"Повтор",graphAll:"Граф",graphCore:"Карточки",graphHint:"Перетащи узел · выбери, чтобы увидеть связи",allRepos:"Все репозитории на GitHub →",reset:"Сброс",graphDetail:"Связанные проекты"});
Object.assign(COPY.en,{navContact:"Contact",retype:"Retype",graphAll:"Graph",graphCore:"Cards",graphHint:"Drag to pin · select to trace connections",allRepos:"All repositories on GitHub →",reset:"Reset layout",graphDetail:"Related repositories"});
Object.assign(COPY.ru,{viewCards:"Карточки",viewTree:"Дерево",treeTitle:"Каталог проектов",treeEmpty:"Нет проектов в этой выборке",treeExpand:"Раскрыть всё",treeCollapse:"Свернуть всё",treeHint:"Выбери проект, чтобы открыть его карточку."});
Object.assign(COPY.en,{viewCards:"Cards",viewTree:"Tree",treeTitle:"Project directory",treeEmpty:"No projects in this selection",treeExpand:"Expand all",treeCollapse:"Collapse all",treeHint:"Select a repository to open its details."});
const getSetting=(k,f)=>{try{return localStorage.getItem(k)||f}catch{return f}},setSetting=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let locale=getSetting('ds.locale','ru')==='en'?'en':'ru',theme=getSetting('ds.theme.v2',matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')==='light'?'light':'dark';
let dataset,featured={},projects=[],filter='all',query='',source='snapshot',graphMode='all',selectedId=null;
let treeCatalog={ru:[],en:[]},projectView=getSetting('ds.projectView','cards')==='tree'?'tree':'cards';
const tr=k=>COPY[locale][k]||k;
const element=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e};
const svg=(tag,attrs={})=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e};
const ignored=r=>(r.fork&&!(r.name==='md2docx-math'&&featured[r.name]?.allowFork===true))||r.archived||r.name.toLowerCase()===OWNER.toLowerCase()||r.name.toLowerCase()===OWNER.toLowerCase()+'.github.io'||(!featured[r.name]?.showcase&&(/^lab[0-9]+_/i.test(r.name)||['the_snake','api-final-yatube-ad','kittygram-final-ad'].includes(r.name.toLowerCase())||(r.topics||[]).includes('yandex-practicum')));
const topicNames={'postgresql':'PostgreSQL','sql-server':'SQL Server','sql':'SQL','plpgsql':'SQL','tsql':'SQL','fastapi':'FastAPI','django':'Django','react':'React','docker':'Docker','typescript':'TypeScript','winapi':'WinAPI','etl':'ETL','data-engineering':'ETL','machine-learning':'ML','reinforcement-learning':'RL','double-dqn':'RL','numpy':'NumPy','pyside6':'PySide6','observability':'Observability','codex':'Codex','claude-code':'Claude Code','credit-risk':'ML','time-series':'ML','demand-forecasting':'ML','1c-enterprise':'1C Enterprise','bsl':'1C Enterprise','regression':'ML','pandas':'pandas','sqlalchemy':'SQLAlchemy','github-actions':'CI/CD','pytest':'Testing','pygame':'Pygame','sqlite':'SQLite','python':'Python','cpp':'C++'};
const techLang=new Set(['Python','C++','C#','TypeScript','JavaScript','Prolog','1C Enterprise','SQL','Go','Rust','Java','Kotlin','Dart','Swift','Ruby','PHP','R','C']);
const classify=r=>{if(featured[r.name]?.category)return featured[r.name].category;const t=new Set(r.topics||[]);if(['machine-learning','data-analysis','time-series','regression','credit-risk','demand-forecasting','llm'].some(x=>t.has(x)))return 'ml';if(['1c','bsl','erp','1c-enterprise'].some(x=>t.has(x)))return 'enterprise';if(['etl','database','postgresql','sql','data-engineering'].some(x=>t.has(x)))return 'data';if(['winapi','cpp','gui','pygame','desktop','pyside6'].some(x=>t.has(x)))return 'desktop';if(['fastapi','django','web','api','react'].some(x=>t.has(x)))return 'backend';return 'other'};
function techs(r){const langs=(r.languages||[]).map(x=>x.name).filter(x=>techLang.has(x));const topics=(r.topics||[]).map(x=>topicNames[x]||(!['coursework','university-labs','yandex-practicum','oop','retail','fintech','codeblocks','mingw','gui','api','web','github','git','database','decision-support','underwriting','scorecard','risk-management','data-analytics','query-optimization','inventory-management','replenishment','chicago-taxi','customer-retention','customer-churn','customer-churn-prediction'].includes(x)?x.replace(/-/g,' '):null)).filter(Boolean);return [...new Set([...langs,...topics,...(!langs.length&&r.language?[r.language]:[])])]}
function applyLocale(){document.documentElement.lang=locale;document.documentElement.dataset.theme=theme;$$('[data-i]').forEach(e=>{const v=tr(e.dataset.i);if(e.dataset.i==='heroTitle')e.innerHTML=v;else e.textContent=v});$$('[data-placeholder]').forEach(e=>e.placeholder=tr(e.dataset.placeholder));$('#ru').setAttribute('aria-pressed',locale==='ru');$('#en').setAttribute('aria-pressed',locale==='en');$('#theme').setAttribute('aria-label',locale==='ru'?'Сменить тему':'Toggle theme');$('#theme').textContent=theme==='dark'?'☾':'☀︎';if(dataset)renderAll()}
$('#ru').onclick=()=>{locale='ru';setSetting('ds.locale',locale);applyLocale()};
$('#en').onclick=()=>{locale='en';setSetting('ds.locale',locale);applyLocale()};
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';setSetting('ds.theme.v2',theme);document.documentElement.dataset.theme=theme;$('#theme').textContent=theme==='dark'?'☾':'☀︎'};
$('#year').textContent=new Date().getFullYear();$('#search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();renderCards()});
const formatRepo=r=>({...r,title:featured[r.name]?.title||r.name,category:classify(r),tech:techs(r)});
function useDataset(data,kind){if(data.account!==OWNER||!Array.isArray(data.repositories)||!data.repositories.length)throw Error('Invalid public dataset');dataset=data;source=kind;projects=data.repositories.filter(r=>!ignored(r)).map(formatRepo);renderAll()}
// The README provides hierarchy, while the live public catalog is the source
// of truth for visibility, project metadata and newly discovered repositories.
function projectHierarchy(results){
  const root={groups:new Map(),leaves:[]},available=new Map(results.map(r=>[r.name.toLowerCase(),r]));
  const seen=new Set(),rows=Array.isArray(treeCatalog[locale])?treeCatalog[locale]:[];
  function add(path,r,label){
    let node=root;
    for(const segment of path){if(!node.groups.has(segment))node.groups.set(segment,{groups:new Map(),leaves:[]});node=node.groups.get(segment)}
    node.leaves.push({r,label});
  }
  for(const entry of rows){
    if(!entry||typeof entry.repo!=='string'||!Array.isArray(entry.path))continue;
    const r=available.get(entry.repo.toLowerCase());
    if(!r||seen.has(r.name.toLowerCase()))continue;
    const path=entry.path.filter(x=>typeof x==='string'&&x.trim()).slice(0,4);
    if(!path.length)continue;
    add(path,r,typeof entry.label==='string'?entry.label:r.title);
    seen.add(r.name.toLowerCase());
  }
  for(const r of results){if(!seen.has(r.name.toLowerCase()))add([tr(r.category)],r,r.title)}
  return root;
}
const countLeaves=node=>node.leaves.length+[...node.groups.values()].reduce((sum,n)=>sum+countLeaves(n),0);
const treeStates=new WeakMap();
function renderProjectTree(root,results,compact=false){
  const saved=treeStates.get(root)||new Map();
  treeStates.set(root,saved);
  root.querySelectorAll('details[data-tree-key]').forEach(d=>saved.set(d.dataset.treeKey,d.open));
  root.replaceChildren();
  const top=element('div','tree-heading');
  top.append(element('span','mono tree-command','$ tree -L 3 ./portfolio'),element('span','tree-count mono',String(results.length)));
  root.append(top);
  if(!results.length){root.append(element('p','empty',dataset?tr('treeEmpty'):tr('loading')));return}
  const actions=element('div','tree-actions');
  for(const [key,open] of [['treeExpand',true],['treeCollapse',false]]){
    const b=element('button','text-btn',tr(key));b.type='button';
    b.onclick=()=>root.querySelectorAll('details[data-tree-key]').forEach(d=>{d.open=open;saved.set(d.dataset.treeKey,open)});
    actions.append(b);
  }
  if(!compact)actions.append(element('span','tree-hint',tr('treeHint')));
  root.append(actions);
  const hierarchy=projectHierarchy(results);
  function traverse(n,path=[]){
    const list=element('ul','tree-list');
    for(const [name,child] of n.groups){
      const li=element('li','tree-branch'),d=element('details','tree-folder'),key=JSON.stringify([...path,name]);
      d.dataset.treeKey=key;d.open=saved.get(key)!==false;
      const title=element('summary','tree-summary'),folder=element('span','tree-folder-icon','▱');folder.setAttribute('aria-hidden','true');
      title.append(folder,element('span','tree-folder-name',name),element('span','tree-count mono',String(countLeaves(child))));
      d.append(title,traverse(child,[...path,name]));li.append(d);list.append(li);
    }
    for(const {r,label} of n.leaves){
      const li=element('li','tree-branch tree-leaf'),line=element('div','tree-leaf-line');
      const b=element('button','tree-project',label||r.title);b.type='button';b.dataset.repo=r.name;b.setAttribute('aria-label',(label||r.title)+' — '+tr('open'));b.title=r.name;b.onclick=()=>openProject(r);
      line.append(element('span','tree-file-icon','◇'),b);
      if(!compact&&label!==r.name)line.append(element('span','tree-repo-name',r.name));
      const link=element('a','tree-external','↗');link.href='https://github.com/'+OWNER+'/'+encodeURIComponent(r.name);link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',r.name+' — GitHub');line.append(link);
      li.append(line);list.append(li);
    }
    return list;
  }
  root.append(traverse(hierarchy));
}
function refreshTerminalTrees(){$$('#term-results .terminal-tree-holder').forEach(root=>renderProjectTree(root,projects,true))}
function setProjectView(view){
  projectView=view;setSetting('ds.projectView',view);
  $('#view-cards').setAttribute('aria-pressed',String(view==='cards'));
  $('#view-tree').setAttribute('aria-pressed',String(view==='tree'));
  $('#project-grid').hidden=view!=='cards';
  $('#project-tree').hidden=view!=='tree';
}
$('#view-cards').onclick=()=>setProjectView('cards');
$('#view-tree').onclick=()=>{setProjectView('tree');renderCards()};
function renderAll(){if(!dataset)return;$('#repo-count').textContent=dataset.publicCount;$('#featured-count').textContent=projects.length;$('#star-count').textContent=dataset.repositories.reduce((n,r)=>n+(r.stars||0),0);$('#sync-state').textContent=tr(source).replace(/\s*·\s*$/,'');renderFilters();renderCards();refreshTerminalTrees();renderGraph();setGraphMode()}
function renderFilters(){const root=$('#filters');root.replaceChildren();let kinds=['all',...['ml','data','enterprise','backend','desktop','other'].filter(x=>projects.some(r=>r.category===x))];if(!kinds.includes(filter))filter='all';kinds.forEach(c=>{const b=element('button','',tr(c));b.type='button';b.setAttribute('aria-pressed',String(c===filter));b.onclick=()=>{filter=c;renderFilters();renderCards()};root.append(b)})}
function description(r){return featured[r.name]?.[locale]||r.description||tr('noDesc')}
function reason(r){return featured[r.name]?.[locale==='ru'?'whyRu':'whyEn']||(locale==='ru'?'Изучить исходный код и историю разработки.':'Explore the source code and development history.')}
function reasonBlock(r){const box=element('div','project-reason');box.append(element('strong','',locale==='ru'?'ЗАЧЕМ ОТКРЫТЬ':'WHY EXPLORE'),element('p','',reason(r)));return box}
function renderCards(){const root=$('#project-grid');root.replaceChildren();const results=projects.filter(r=>(filter==='all'||r.category===filter)&&(!query||[r.name,r.title,r.description,description(r),reason(r),...r.tech].join(' ').toLowerCase().includes(query)));
const featuredOrder=Object.keys(featured);results.sort((a,b)=>{const v=featuredOrder.indexOf(a.name),w=featuredOrder.indexOf(b.name);return Number(Boolean(featured[b.name]?.preview))-Number(Boolean(featured[a.name]?.preview))||(v<0?999:v)-(w<0?999:w)||String(b.pushedAt).localeCompare(String(a.pushedAt))});
$('#result-count').textContent=tr('result')+' '+results.length+' / '+projects.length;
renderProjectTree($('#project-tree'),results);setProjectView(projectView);
if(!results.length){root.append(element('p','empty',tr('empty')));return}
for(const [index,r] of results.entries()){const card=element('article','project-card'+(index===0&&featured[r.name]?.preview?' featured':''));const meta=featured[r.name];
const body=element('div','project-content'),top=element('div','project-top');top.append(element('span','category',tr(r.category).toUpperCase()),element('span','','★ '+(r.stars||0)));body.append(top,element('h3','',r.title),element('p','',description(r)));
if(meta?.preview){const img=element('img','project-preview');img.src=meta.preview;img.alt=r.title;img.loading='lazy';img.onerror=()=>img.remove();body.append(img);if(["credit-scoring-dss","flower-demand-planning"].includes(r.name))body.append(element("small","preview-note",locale==="ru"?"Локальная демобаза":"Local demo database"))}
body.append(reasonBlock(r));const tags=element('div','project-tags');r.tech.slice(0,5).forEach(t=>tags.append(element('span','tag',t)));body.append(tags);
const foot=element('div','project-foot');const b=element('button','project-open',tr('open'));b.type='button';b.setAttribute('aria-label',r.title+' — '+tr('open'));b.onclick=()=>openProject(r);foot.append(b);body.append(foot);card.append(body);root.append(card)}}
function external(url,label,primary=false){const a=element('a','button '+(primary?'primary':'secondary'),label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function openProject(r){const dlg=$('#project-dialog'),root=$('#dialog-content'),m=featured[r.name];root.replaceChildren(element('div','eyebrow',tr(r.category).toUpperCase()),element('h2','',r.title),element('p','',description(r)));
if(m?.preview){const img=element('img');img.src=m.preview;img.alt=r.title;img.onerror=()=>img.remove();root.append(img)}
const details=m?.[locale==='ru'?'detailRu':'detailEn'];if(details)root.append(element('p','',details));root.append(reasonBlock(r));
const data=element('div','dialog-data');data.append(element('strong','',tr('source')),element('p','',r.description||tr('noDesc')),element('span','','★ '+r.stars));
const tags=element('div','project-tags');r.tech.forEach(t=>tags.append(element('span','tag',t)));data.append(tags);root.append(data);
const actions=element('div','dialog-actions');actions.append(external('https://github.com/'+OWNER+'/'+encodeURIComponent(r.name),tr('repo'),true));if(m?.demo)actions.append(external(m.demo,tr('demo')));if(m?.evidence)actions.append(external('https://github.com/'+OWNER+'/'+encodeURIComponent(r.name)+'/blob/'+encodeURIComponent(r.defaultBranch||'main')+'/'+m.evidence,tr('details')));root.append(actions);if(!dlg.open)dlg.showModal()}
$('.dialog-close').onclick=()=>$('#project-dialog').close();
$('#project-dialog').addEventListener('click',e=>{if(e.target===$('#project-dialog'))$('#project-dialog').close()});
let nodes=[],edges=[],scale=1,pan={x:0,y:0},drag=null,scene=$('#scene'),network=$('#network');
const categories={
  languages:{ru:"Языки",en:"Languages & Runtimes",c:"#81a8ff",p:[460,160]},
  backend:{ru:"Backend и Web",en:"Backend & APIs",c:"#e98194",p:[260,210]},
  data:{ru:"Базы данных и ETL",en:"Databases & Data",c:"#68ddce",p:[360,445]},
  ml:{ru:"ML и аналитика",en:"Applied ML & AI",c:"#ff5963",p:[680,205]},
  desktop:{ru:"Desktop",en:"Desktop & WinAPI",c:"#5cceee",p:[740,400]},
  enterprise:{ru:"Enterprise / 1С",en:"Enterprise / 1C",c:"#b89af8",p:[570,445]},
  infrastructure:{ru:"Инфраструктура",en:"Delivery & Infrastructure",c:"#ffa86b",p:[210,380]}
};
const skillGroup=(s,rs)=>{
 const low=s.toLowerCase();if(['python','c++','c#','typescript','javascript','prolog','go','rust','java','kotlin','dart','swift','ruby','php','r','c','html','css'].includes(low))return 'languages';
 if(['postgresql','sql','sql server','sqlite','etl','sqlalchemy','alembic','plpgsql','tsql','database','query optimization'].includes(low))return 'data';
 if(['fastapi','django','react','jwt','rest','web','api','mvc','streamlit'].includes(low))return 'backend';
 if(['docker','ci/cd','testing','git','github actions','shell','powershell','poetry','pytest','argparse','codeblocks','mingw'].includes(low))return 'infrastructure';
 if(['1c enterprise','1c','bsl','erp','skd','rls'].includes(low))return 'enterprise';
 if(['rl','numpy'].includes(low))return 'ml';
 if(['winapi','cpp17','trigram search','pygame','tkinter','desktop','native','pyside6'].includes(low))return 'desktop';
 if(/ml|forecast|risk|score|regression|pandas|churn|retention|llm|data analysis|rosstat|time series|demand|fefo|replenishment|inventory|logistic/.test(low))return 'ml';
 const count=new Map();for(const r of rs){const c=r.category==='other'?'infrastructure':r.category;count.set(c,(count.get(c)||0)+1)}
 return [...count].sort((a,b)=>b[1]-a[1])[0]?.[0]||'infrastructure';
};
function seed(s){let v=2166136261;for(const c of s){v^=c.charCodeAt(0);v=Math.imul(v,16777619)}return (v>>>0)/4294967296}
function renderGraph(){
 scene.replaceChildren();nodes=[];edges=[];let skillRepos=new Map();for(const r of projects)for(const t of r.tech){if(!skillRepos.has(t))skillRepos.set(t,[]);skillRepos.get(t).push(r)}
 let groups=new Map(Object.keys(categories).map(c=>[c,[]]));for(const [skill,rs] of skillRepos){const g=skillGroup(skill,rs);groups.get(g).push({skill,rs})}
 for(const [g,list] of groups){if(!list.length)continue;const cfg=categories[g],hub={id:'g:'+g,label:cfg[locale],hub:true,group:g,color:cfg.c,x:cfg.p[0],y:cfg.p[1],radius:13,rs:[...new Set(list.flatMap(s=>s.rs))]};nodes.push(hub);
 list.sort((a,b)=>b.rs.length-a.rs.length||a.skill.localeCompare(b.skill));for(const [i,s] of list.entries()){const a=i*2.399963+seed(s.skill)*.7,r=51+Math.sqrt(i+1)*19;const n={id:'s:'+s.skill,label:s.skill,group:g,color:cfg.c,x:hub.x+Math.cos(a)*r,y:hub.y+Math.sin(a)*r,radius:5.5+Math.min(s.rs.length,4)*.5,rs:s.rs};nodes.push(n);edges.push({a:hub,b:n,cross:false})}}
 const lookup=new Map(nodes.map(n=>[n.id,n]));const linked=new Set();for(const r of projects){const ns=r.tech.map(t=>lookup.get('s:'+t)).filter(Boolean);for(let i=0;i<ns.length;i++){const a=ns[i];let other=ns.filter(b=>b!==a&&b.group!==a.group).sort((b,c)=>c.rs.length-b.rs.length).slice(0,2);for(const b of other){const key=[a.id,b.id].sort().join('|');if(linked.has(key))continue;linked.add(key);edges.push({a,b,cross:true})}}}
 const anchors=new Map(nodes.map(n=>[n.id,[n.x,n.y]]));const ix=new Map(nodes.map((n,i)=>[n.id,i]));for(let k=0;k<200;k++){const v=nodes.map(()=>[0,0]);for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.max(.1,Math.hypot(dx,dy)),ideal=a.hub||b.hub?65:26,f=Math.max(0,ideal-d)*.27+70/(d*d+30);v[i][0]-=dx/d*f;v[i][1]-=dy/d*f;v[j][0]+=dx/d*f;v[j][1]+=dy/d*f}
 for(const e of edges){let dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,d=Math.max(.1,Math.hypot(dx,dy)),f=(d-(e.cross?155:75))*(e.cross?.004:.025);let ai=ix.get(e.a.id),bi=ix.get(e.b.id);v[ai][0]+=dx/d*f;v[ai][1]+=dy/d*f;v[bi][0]-=dx/d*f;v[bi][1]-=dy/d*f}
 nodes.forEach((n,i)=>{const a=anchors.get(n.id),f=n.hub?.14:.025;n.x=Math.max(45,Math.min(935,n.x+v[i][0]+(a[0]-n.x)*f));n.y=Math.max(65,Math.min(525,n.y+v[i][1]+(a[1]-n.y)*f))})}
 for(const e of edges){e.el=svg('line',{class:'edge'+(e.cross?' cross':'')});scene.append(e.el)}
 for(const n of nodes){let g=svg('g',{class:'node '+(n.hub?'hub':'skill'),tabindex:0,role:'button','aria-label':n.label,'data-node':n.id,style:'--node-color:'+n.color});const c=svg('circle',{r:n.radius,class:'outer'});g.append(svg('circle',{r:n.radius+7,class:'hit'}),c);if(n.hub)g.append(svg('circle',{r:3,class:'inner'}));const label=svg('text',{y:n.radius+17});label.textContent=n.label;g.append(label);n.el=g;g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectNode(n)}});g.addEventListener('pointerdown',e=>{e.stopPropagation();const point=svgPoint(e);drag={n,x:point.x,y:point.y,startX:n.x,startY:n.y,moved:false};network.setPointerCapture(e.pointerId)});scene.append(g)}
 $('#graph-metrics').textContent=skillRepos.size+' '+(locale==='ru'?'навыков':'skills')+' · '+[...groups.values()].filter(g=>g.length).length+' '+(locale==='ru'?'стеков':'stacks')+' · '+edges.length+' '+(locale==='ru'?'связей':'links');updatePositions();setTransform();renderSkillCards(groups,lookup);if(selectedId&&lookup.has(selectedId))selectNode(lookup.get(selectedId));else clearSelection()
}
function renderSkillCards(groups,lookup){const root=$('#skill-cards');root.replaceChildren();for(const [g,list] of groups){if(!list.length)continue;const box=element('article','skill-group');box.style.setProperty('--node-color',categories[g].c);box.append(element('h3','',categories[g][locale]));for(const s of list){const b=element('button','',s.skill);b.type='button';b.onclick=()=>{graphMode='all';setGraphMode();selectNode(lookup.get('s:'+s.skill))};box.append(b)}root.append(box)}}
function updatePositions(){for(const n of nodes)n.el.setAttribute('transform','translate('+n.x+' '+n.y+')');for(const e of edges){e.el.setAttribute('x1',e.a.x);e.el.setAttribute('y1',e.a.y);e.el.setAttribute('x2',e.b.x);e.el.setAttribute('y2',e.b.y)}}
function setTransform(){scene.setAttribute('transform','translate('+pan.x+' '+pan.y+') scale('+scale+')')}
function svgPoint(e){const p=network.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(network.getScreenCTM().inverse())}
network.addEventListener('pointerdown',e=>{if(e.target.closest('.node'))return;let p=svgPoint(e);drag={x:p.x,y:p.y,sx:pan.x,sy:pan.y,moved:false};network.setPointerCapture(e.pointerId)});
network.addEventListener('pointermove',e=>{if(!drag)return;let p=svgPoint(e),dx=p.x-drag.x,dy=p.y-drag.y;if(Math.hypot(dx,dy)>3)drag.moved=true;if(drag.n){drag.n.x=drag.startX+dx/scale;drag.n.y=drag.startY+dy/scale;updatePositions()}else{pan.x=drag.sx+dx;pan.y=drag.sy+dy;setTransform()}});
network.addEventListener('pointerup',()=>{if(drag?.n&&!drag.moved)selectNode(drag.n);else if(drag&&!drag.moved)clearSelection();drag=null});
network.addEventListener('pointercancel',()=>drag=null);
function zoom(delta){const next=Math.max(.7,Math.min(3,scale*delta)),ratio=next/scale;pan.x=490-(490-pan.x)*ratio;pan.y=287-(287-pan.y)*ratio;scale=next;setTransform()}
$('#zoom-in').onclick=()=>zoom(1.25);$('#zoom-out').onclick=()=>zoom(.8);$('#reset-graph').onclick=()=>{scale=1;pan={x:0,y:0};selectedId=null;renderGraph()};
network.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(e.deltaY<0?1.12:.9)},{passive:false});
function setGraphMode(){$('#graphAll').setAttribute('aria-pressed',String(graphMode==='all'));$('#graphCore').setAttribute('aria-pressed',String(graphMode==='cards'));$('.graph-area').hidden=graphMode==='cards';$('#skill-cards').hidden=graphMode!=='cards';$('.graph-toolbar').hidden=graphMode==='cards'}
$('#graphAll').onclick=()=>{graphMode='all';setGraphMode()};$('#graphCore').onclick=()=>{graphMode='cards';setGraphMode()};$('#graph-close').onclick=clearSelection;
function clearSelection(){selectedId=null;nodes.forEach(n=>n.el.classList.remove('selected','dim'));edges.forEach(e=>e.el.classList.remove('active','dim'));$('#graph-detail').hidden=true;$('#graph-list').replaceChildren()}
function selectNode(n){selectedId=n.id;let linked=edges.filter(e=>e.a===n||e.b===n),neighbors=new Set(linked.map(e=>e.a===n?e.b:e.a));for(const v of nodes){v.el.classList.toggle('selected',v===n);v.el.classList.toggle('dim',v!==n&&!neighbors.has(v))}for(const e of edges){e.el.classList.toggle('active',linked.includes(e));e.el.classList.toggle('dim',!linked.includes(e))}$('#graph-detail').hidden=false;$('#graph-detail h3').textContent=n.label;$('#graph-detail p').textContent=tr('links')+': '+n.rs.length;const list=$('#graph-list');list.replaceChildren();for(const r of n.rs){const b=element('button','',r.title);b.onclick=()=>openProject(r);list.append(b)}}
async function liveRefresh(force=false){if(!dataset)return;const b=$('#refresh');b.disabled=true;try{const cached=JSON.parse(getSetting('ds.repoCache','null'));if(!force&&cached&&Date.now()-cached.saved<3600000&&new Date(cached.data.updatedAt)>=new Date(dataset.updatedAt)){useDataset(cached.data,'cached');return}
const previous=new Map(dataset.repositories.map(r=>[r.name,r]));let rows=[];for(let page=1;page<=10;page++){const res=await fetch(BASE+'/repos?type=owner&per_page=100&page='+page,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(10000)});if(!res.ok)throw Error('GitHub rate limit or unavailable');const chunk=await res.json();if(!Array.isArray(chunk))throw Error('Invalid response');rows.push(...chunk);if(chunk.length<100)break;if(page===10)throw Error('Pagination limit')}
const verified=rows.filter(r=>r.owner?.login?.toLowerCase()===OWNER.toLowerCase()&&r.private===false);if(verified.length!==rows.length||!verified.length)throw Error('Incomplete response');
const data={...dataset,publicCount:verified.length,updatedAt:new Date().toISOString(),repositories:verified.map(r=>({name:r.name,description:r.description||'',url:r.html_url,homepage:r.homepage||'',archived:r.archived,fork:r.fork,language:r.language||'',languages:previous.get(r.name)?.languages|| (r.language?[{name:r.language,bytes:0}]:[]),topics:r.topics||[],pushedAt:r.pushed_at,stars:r.stargazers_count,defaultBranch:r.default_branch||previous.get(r.name)?.defaultBranch||'main'}))};useDataset(data,'live');setSetting('ds.repoCache',JSON.stringify({saved:Date.now(),data}))}catch{}finally{b.disabled=false}}
$('#refresh').onclick=()=>liveRefresh(true);
applyLocale();
Promise.all([fetch('data/projects.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('snapshot');return r.json()}),fetch('data/featured.json?v=6',{cache:'no-cache'}).then(r=>r.json()).catch(()=>({})),fetch('data/project-tree.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([d,f,t])=>{featured=f;treeCatalog=t;useDataset(d,'snapshot');setTimeout(()=>liveRefresh(),1200)}).catch(()=>{$('#project-grid').append(element('p','empty',tr('failed')))});

// A local, deterministic portfolio terminal. Commands only display already-public metadata.
let scrambleRun=0,terminalMode='main';
function replayNickname(){const run=++scrambleRun;const title=$('#hero-handle'),header=$('.hero-title'),target='DarkSwordman999';if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const start=performance.now(),duration=1750,glyphs='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!?/';title.classList.add('scrambling');header.classList.add('scramble-wave');let last=-40;function frame(ts){if(run!==scrambleRun)return;const elapsed=ts-start;const count=Math.min(target.length,Math.floor(elapsed/duration*target.length));if(elapsed-last>38){last=elapsed;let value='';for(let i=0;i<target.length;i++)value+=i<count?target[i]:glyphs[Math.floor(Math.random()*glyphs.length)];const prefix=element('span','handle-prefix','.#');title.replaceChildren(prefix,document.createTextNode(value));title.dataset.text='.#'+value}if(elapsed<duration)requestAnimationFrame(frame);else{title.replaceChildren(element('span','handle-prefix','.#'),document.createTextNode(target));title.dataset.text='.#'+target;title.classList.remove('scrambling');header.classList.remove('scramble-wave')}}requestAnimationFrame(frame)}
$('#hero-replay').onclick=replayNickname;
function startBoot(){const boot=$('#boot');let seen=false;try{seen=sessionStorage.getItem('ds.boot.v2')==='yes';sessionStorage.setItem('ds.boot.v2','yes')}catch{};if(seen||matchMedia('(prefers-reduced-motion: reduce)').matches){boot.classList.add('done');replayNickname()}else setTimeout(()=>{boot.classList.add('done');replayNickname()},1150)}
startBoot();
function updateClock(){const d=new Date();$('#clock').textContent=d.toLocaleTimeString('en-GB',{timeZone:'Europe/Moscow',hour12:false})+' MSK'}updateClock();setInterval(updateClock,1000);
function termPrint(command,value){const root=$('#term-results');const prompt=element('p','', 'dark ~ $ '+command);prompt.style.color='#ff444a';root.append(prompt,typeof value==='string'?element('div','',value):value);while(root.children.length>24)root.firstElementChild.remove();root.scrollTop=typeof value==='string'?root.scrollHeight:Math.max(0,root.scrollTop+prompt.getBoundingClientRect().top-root.getBoundingClientRect().top)}
function termCommand(raw){const c=raw.toLowerCase().trim();if(!c)return;switch(c){case'help':termPrint(c,'whoami · skills · projects · tree · matrix · glitch · clear');break;case'whoami':termPrint(c,'DarkSwordman999 / Python · PostgreSQL · Applied ML');break;case'skills':termPrint(c,[...new Set(projects.flatMap(r=>r.tech))].sort().join(' · ')||'Loading…');break;case'projects':termPrint(c,projects.map(r=>'./'+r.name).join('\n')||'Loading…');break;case'tree':{const tree=element('div','terminal-tree-holder');renderProjectTree(tree,projects,true);termPrint(c,tree);break}case'matrix':document.body.classList.add('matrix-mode');termPrint(c,'01001000 01000101 01001100 01001100 01001111\n'+Array.from({length:5},()=>Array.from({length:28},()=>Math.random()>.5?'1':'0').join('')).join('\n'));setTimeout(()=>document.body.classList.remove('matrix-mode'),1400);break;case'glitch':replayNickname();termPrint(c,'display signal reinitialized');break;case'clear':$('#term-results').replaceChildren();break;default:termPrint(c,'Unknown command. Type help.')}}
$('#terminal-form').addEventListener('submit',e=>{e.preventDefault();const input=$('#term-input');termCommand(input.value);input.value=''});$$('[data-command]').forEach(b=>b.onclick=()=>termCommand(b.dataset.command));
$('#term-main').onclick=()=>{terminalMode='main';$('#term-main').classList.add('active');$('#term-json').classList.remove('active');$('#term-initial').hidden=false;$('#term-results').replaceChildren()};
$('#term-json').onclick=()=>{terminalMode='json';$('#term-json').classList.add('active');$('#term-main').classList.remove('active');$('#term-initial').hidden=true;$('#term-results').replaceChildren();termPrint('cat projects.json',JSON.stringify({owner:OWNER,public:dataset?.publicCount??null,showcased:projects.length,repositories:projects.map(x=>x.name)},null,2))};
$('#term-copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#term-initial').innerText+'\n'+$('#term-results').innerText);$('#term-copy').textContent='✓';setTimeout(()=>$('#term-copy').textContent='▢',1000)}catch{termPrint('copy','Clipboard unavailable')}};
const navLinks=$$('.nav nav a');function setActiveNav(){const sections=['about','skills','projects','contact'];let current='';for(const id of sections){if($('#'+id).getBoundingClientRect().top<150)current=id}for(const a of navLinks)a.classList.toggle('active',a.getAttribute('href')==='#'+current);$('#back-top').style.visibility=window.scrollY>400?'visible':'hidden'}window.addEventListener('scroll',setActiveNav,{passive:true});setActiveNav();
