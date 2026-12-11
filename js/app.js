var KEY='creatorflow-data-v1',data=read(),kind=null;
var STAGES=['Ideia','Roteiro','Gravação','Edição','Revisão','Agendado','Publicado'];
function read(){try{return Object.assign({tasks:[],contents:[],projects:[],lives:[],money:[]},JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return {tasks:[],contents:[],projects:[],lives:[],money:[]}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));render()}catch(e){toast('Não foi possível salvar. Verifique o espaço disponível.')}}
function el(id){return document.getElementById(id)}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function date(s){if(!s)return 'Sem data';return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short'}).format(new Date(s+'T12:00:00')).replace('.','')}
function brl(n){return Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function toast(s){el('toast').textContent=s;el('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(function(){el('toast').classList.remove('show')},2200)}
function empty(id,msg){el(id).innerHTML='<div class="empty">'+msg+'</div>'}
function taskRow(t){return '<label class="row-item"><input class="task-check" type="checkbox" data-task="'+t.id+'" '+(t.done?'checked':'')+'><span class="row-copy"><b class="'+(t.done?'task-done':'')+'">'+esc(t.title)+'</b><small>'+date(t.due)+'</small></span></label>'}
function contentRow(c){var d=c.date?new Date(c.date+'T12:00:00'):null;return '<div class="row-item"><div class="datebox"><b>'+(d?('0'+d.getDate()).slice(-2):'--')+'</b><small>'+(d?new Intl.DateTimeFormat('pt-BR',{month:'short'}).format(d).replace('.',''):'—')+'</small></div><span class="row-copy"><b>'+esc(c.title)+'</b><small>'+esc(c.format||'Conteúdo')+' · '+esc(c.platform||'Plataforma não definida')+'</small></span><span class="tag">'+esc(c.status||'Ideia')+'</span></div>'}
var CHECKLISTS={
 'Ideia':['Definir o tema','Identificar o público','Escolher o objetivo'],
 'Roteiro':['Definir a ideia central','Escrever a abertura','Organizar os tópicos','Preparar a chamada para ação'],
 'Gravação':['Separar equipamentos','Preparar cenário e iluminação','Conferir áudio','Gravar o conteúdo'],
 'Edição':['Selecionar os melhores trechos','Cortar pausas e erros','Adicionar áudio e elementos visuais','Revisar ritmo e duração'],
 'Revisão':['Conferir título e descrição','Verificar imagem de capa','Revisar áudio e imagem','Conferir informações e links'],
 'Agendado':['Confirmar data e horário','Conferir plataforma','Preparar divulgação'],
 'Publicado':['Verificar a publicação','Adicionar o link ao projeto','Anotar resultados iniciais']
};
function checklistFor(c,stage){
 if(!c.checklists)c.checklists={};
 if(!c.checklists[stage])c.checklists[stage]=CHECKLISTS[stage].map(function(label){return {label:label,done:false}});
 return c.checklists[stage];
}
function renderProduction(){
 var board=el('production-board');if(!board)return;
 el('pipeline-summary').innerHTML=STAGES.map(function(s){var n=data.contents.filter(function(c){return (c.status||'Ideia')===s}).length;return '<div class="pipeline-chip"><b>'+n+'</b><small>'+s+'</small></div>'}).join('');
 board.innerHTML=STAGES.map(function(stage,index){
  var items=data.contents.filter(function(c){return (c.status||'Ideia')===stage});
  return '<section class="board-column"><div class="column-head"><b>'+stage+'</b><span>'+items.length+'</span></div>'+
  (items.length?items.map(function(c){
   var checks=checklistFor(c,stage),done=checks.filter(function(x){return x.done}).length;
   return '<article class="production-card"><h3>'+esc(c.title)+'</h3><p>'+esc(c.format||'Conteúdo')+' · '+esc(c.platform||'Sem plataforma')+'<br>'+date(c.date)+'</p><div class="check-progress"><span>'+done+'/'+checks.length+' concluídos</span><div class="progress"><span style="width:'+(checks.length?done/checks.length*100:0)+'%"></span></div></div><details class="stage-checklist"><summary>Checklist da etapa</summary><div class="checklist-items">'+checks.map(function(item,i){return '<label><input type="checkbox" data-content-check="'+esc(c.id)+'" data-check-stage="'+stage+'" data-check-index="'+i+'" '+(item.done?'checked':'')+'><span class="'+(item.done?'task-done':'')+'">'+esc(item.label)+'</span></label>'}).join('')+'</div></details><span class="tag">'+stage+'</span><div class="stage-actions"><button data-stage-id="'+esc(c.id)+'" data-direction="-1" '+(index===0?'disabled':'')+'>← Voltar</button><button data-stage-id="'+esc(c.id)+'" data-direction="1" '+(index===STAGES.length-1?'disabled':'')+'>'+(index===STAGES.length-2?'Concluir':'Avançar')+' →</button></div></article>';
  }).join(''):'<div class="production-empty">Nenhum conteúdo nesta etapa.</div>')+'</section>';
 }).join('');
}
function render(){
 var pending=data.tasks.filter(function(t){return !t.done});
 el('s-projects').textContent=data.projects.length;el('s-tasks').textContent=pending.length;el('s-content').textContent=data.contents.length;el('s-lives').textContent=data.lives.length;
 var upcoming=data.contents.slice().sort(function(a,b){return (a.date||'').localeCompare(b.date||'')});
 if(upcoming.length){el('upcoming').className='list';el('upcoming').innerHTML=upcoming.slice(0,4).map(contentRow).join('');el('content-list').className='list';el('content-list').innerHTML=upcoming.map(contentRow).join('')}else{empty('upcoming','Sua agenda está vazia.');empty('content-list','Nenhum conteúdo cadastrado.')}
 if(pending.length){el('focus').className='list';el('focus').innerHTML=pending.slice(0,5).map(taskRow).join('')}else empty('focus','Nenhuma tarefa pendente.');
 if(data.tasks.length){el('task-list').className='list';el('task-list').innerHTML=data.tasks.map(taskRow).join('')}else empty('task-list','Nenhuma tarefa cadastrada.');
 if(data.projects.length){el('project-list').className='cards';el('project-list').innerHTML=data.projects.map(function(p){return '<article class="project-card"><h3>'+esc(p.title)+'</h3><p>'+esc(p.description||'Projeto de conteúdo')+'</p><small>'+esc(p.stage||'Planejamento')+' · '+Number(p.progress||0)+'%</small><div class="progress"><span style="width:'+Math.min(100,Math.max(0,Number(p.progress||0)))+'%"></span></div></article>'}).join('')}else empty('project-list','Nenhum projeto criado.');
 if(data.lives.length){el('live-list').className='list';el('live-list').innerHTML=data.lives.map(function(l){return '<div class="row-item"><span class="row-copy"><b>'+esc(l.title)+'</b><small>'+date(l.date)+' · '+esc(l.time||'Horário não definido')+' · '+esc(l.platform||'Plataforma não definida')+'</small></span><span class="tag">Agendada</span></div>'}).join('')}else empty('live-list','Nenhuma live agendada.');
 var inc=data.money.filter(function(x){return x.type==='Receita'}).reduce(function(a,x){return a+Number(x.amount)},0),out=data.money.filter(function(x){return x.type==='Despesa'}).reduce(function(a,x){return a+Number(x.amount)},0);
 el('income').textContent=brl(inc);el('expense').textContent=brl(out);el('balance').textContent=brl(inc-out);
 if(data.money.length){el('money-list').className='list';el('money-list').innerHTML=data.money.map(function(x){return '<div class="row-item"><span class="row-copy"><b>'+esc(x.title)+'</b><small>'+esc(x.type)+' · '+date(x.date)+'</small></span><b>'+brl(x.amount)+'</b></div>'}).join('')}else empty('money-list','Nenhuma movimentação registrada.');
 renderProduction();
}
function view(name){document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('active',v.id===name)});document.querySelectorAll('[data-view]').forEach(function(b){b.classList.toggle('active',b.dataset.view===name)});var names={home:'Visão geral',agenda:'Agenda',production:'Produção',projects:'Projetos',tasks:'Tarefas',lives:'Lives',finance:'Financeiro',assistant:'Assistente'};el('crumb').textContent=names[name]||name;window.scrollTo(0,0)}
function field(label,name,type,opts){var html='<label>'+label;if(opts){html+='<select name="'+name+'">'+opts.map(function(o){return '<option>'+o+'</option>'}).join('')+'</select>'}else html+='<input name="'+name+'" type="'+(type||'text')+'" '+(type==='number'?'min="0" step="0.01"':'')+'>';return html+'</label>'}
function open(type){
 kind=type;var specs={task:['Nova tarefa',field('Prazo','due','date')],content:['Novo conteúdo',field('Formato','format','', ['Vídeo curto','Vídeo longo','Shorts','Reel','TikTok','Outro'])+field('Plataforma','platform','',['YouTube','TikTok','Instagram','Twitch','Facebook','Outra'])+field('Data prevista','date','date')+field('Etapa inicial','status','',STAGES)],project:['Novo projeto',field('Descrição','description')+field('Etapa','stage')+field('Progresso (%)','progress','number')],live:['Agendar live',field('Plataforma','platform','',['YouTube','TikTok','Twitch','Instagram','Outra'])+field('Data','date','date')+field('Horário','time','time')],money:['Movimentação financeira',field('Tipo','type','',['Receita','Despesa'])+field('Valor (R$)','amount','number')+field('Data','date','date')]};
 el('dialog-title').textContent=specs[type][0];el('extra-fields').innerHTML=specs[type][1];el('item-form').reset();el('title').placeholder=type==='task'?'Ex.: Revisar thumbnail':'Nome deste item';el('dialog').showModal();
}
document.addEventListener('click',function(e){
 var nav=e.target.closest('[data-view]');if(nav){view(nav.dataset.view);return}
 var jump=e.target.closest('[data-jump]');if(jump){view(jump.dataset.jump);return}
 var create=e.target.closest('[data-create]');if(create){open(create.dataset.create);return}
 var move=e.target.closest('[data-stage-id]');if(move&&!move.disabled){var item=data.contents.find(function(x){return x.id===move.dataset.stageId});if(item){var current=STAGES.indexOf(item.status||'Ideia');var next=Math.max(0,Math.min(STAGES.length-1,current+Number(move.dataset.direction)));item.status=STAGES[next];save();toast('Etapa atualizada: '+item.status)}return}
 if(e.target.closest('.close'))el('dialog').close();
});
document.addEventListener('change',function(e){if(e.target.matches('[data-task]')){var t=data.tasks.find(function(x){return x.id===e.target.dataset.task});if(t){t.done=e.target.checked;save();toast(t.done?'Tarefa concluída.':'Tarefa reaberta.')}return}if(e.target.matches('[data-content-check]')){var c=data.contents.find(function(x){return x.id===e.target.dataset.contentCheck});if(c){var list=checklistFor(c,e.target.dataset.checkStage),item=list[Number(e.target.dataset.checkIndex)];if(item){item.done=e.target.checked;save();toast('Checklist atualizado.')}}}});
el('item-form').addEventListener('submit',function(e){e.preventDefault();var obj=Object.fromEntries(new FormData(e.currentTarget).entries());obj.id=String(Date.now());if(kind==='task'){obj.done=false;data.tasks.push(obj)}else if(kind==='content'){obj.status=obj.status||'Ideia';data.contents.push(obj)}else if(kind==='project')data.projects.push(obj);else if(kind==='live')data.lives.push(obj);else if(kind==='money')data.money.push(obj);save();el('dialog').close();toast('Salvo no dispositivo.')});
function exportBackup(){
 var payload={app:'CreatorFlow',formatVersion:1,exportedAt:new Date().toISOString(),data:data};
 var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
 var url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='creatorflow-backup-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
 toast('Backup exportado.');
}
function validBackup(parsed){
 if(!parsed||parsed.app!=='CreatorFlow'||parsed.formatVersion!==1||!parsed.data||typeof parsed.data!=='object')return false;
 return ['tasks','contents','projects','lives','money'].every(function(k){return Array.isArray(parsed.data[k])});
}
function importBackup(file){
 if(!file)return;
 var reader=new FileReader();
 reader.onload=function(){
  try{
   var parsed=JSON.parse(String(reader.result||''));
   if(!validBackup(parsed)){toast('Arquivo inválido ou incompatível.');return}
   if(!window.confirm('Importar este backup substituirá os dados atuais deste dispositivo. Deseja continuar?'))return;
   data={tasks:parsed.data.tasks,contents:parsed.data.contents,projects:parsed.data.projects,lives:parsed.data.lives,money:parsed.data.money};
   try{localStorage.setItem(KEY,JSON.stringify(data));render();toast('Backup restaurado com sucesso.')}
   catch(err){toast('Não foi possível restaurar. O armazenamento pode estar cheio.')}
  }catch(err){toast('Não foi possível ler o arquivo JSON.')}
 };
 reader.onerror=function(){toast('Falha ao abrir o arquivo.')};
 reader.readAsText(file);
}
el('quick-add').onclick=function(){open('content')};el('add-task').onclick=function(){open('task')};
el('summary').onclick=function(){var todo=data.tasks.filter(function(t){return !t.done}).length;var stageCounts=STAGES.map(function(s){return s+': '+data.contents.filter(function(c){return (c.status||'Ideia')===s}).length}).join(' · ');el('summary-output').innerHTML='<b>Resumo da rotina</b><br>• '+todo+' tarefa(s) pendente(s).<br>• '+data.projects.length+' projeto(s) cadastrado(s).<br>• '+data.contents.length+' conteúdo(s) planejado(s).<br>• '+stageCounts+'<br><br>Escolha uma tarefa prioritária e reserve um período para concluí-la.'};
var now=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());el('today').textContent=now.toLocaleUpperCase('pt-BR');render();

el('export-backup').addEventListener('click',exportBackup);el('import-backup').addEventListener('click',function(){el('backup-file').click()});el('backup-file').addEventListener('change',function(e){importBackup(e.target.files&&e.target.files[0]);e.target.value=''});
