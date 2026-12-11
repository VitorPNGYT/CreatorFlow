/* CreatorFlow 0.6+ advanced features: reminders, calendar, AI proxy and cloud sync. */
(function(){
'use strict';
var CFG='creatorflow-settings-v1', AUTH='creatorflow-cloud-auth-v1', REM='creatorflow-reminders-v1';
function byId(id){return document.getElementById(id)}
function settings(){try{return Object.assign({aiEndpoint:'',supabaseUrl:'',supabaseKey:'',platforms:{}},JSON.parse(localStorage.getItem(CFG)||'{}'))}catch(e){return {aiEndpoint:'',supabaseUrl:'',supabaseKey:'',platforms:{}}}}
function saveSettings(s){localStorage.setItem(CFG,JSON.stringify(s))}
function say(m){var t=byId('toast');if(t){t.textContent=m;t.classList.add('show');clearTimeout(say.timer);say.timer=setTimeout(function(){t.classList.remove('show')},2600)}}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function auth(){try{return JSON.parse(localStorage.getItem(AUTH)||'null')}catch(e){return null}}
function setAuth(a){if(a)localStorage.setItem(AUTH,JSON.stringify(a));else localStorage.removeItem(AUTH)}
function apiBase(s){return (s.supabaseUrl||'').replace(/\/$/,'')}
function headers(s,a){return {'apikey':s.supabaseKey,'Authorization':'Bearer '+(a.access_token||s.supabaseKey),'Content-Type':'application/json'}}
function addView(){
 var nav=byId('side-nav'),mob=byId('mobile-nav');
 if(nav&&!nav.querySelector('[data-view="settings"]'))nav.insertAdjacentHTML('beforeend','<button data-view="settings">⚙　 Configurações</button>');
 if(mob&&!mob.querySelector('[data-view="settings"]'))mob.insertAdjacentHTML('beforeend','<button data-view="settings">⚙<small>Ajustes</small></button>');
 var main=document.querySelector('main');
 if(main&&!byId('settings'))main.insertAdjacentHTML('beforeend',`
 <section class="view" id="settings"><div class="heading"><div><p class="eyebrow">PREFERÊNCIAS E SERVIÇOS</p><h1>Configurações</h1><p class="muted">Conecte os serviços que ampliam seu espaço de criação.</p></div></div>
 <div class="advanced-grid">
 <article class="panel"><h2>Lembretes inteligentes</h2><p class="muted">Avisos de tarefas e conteúdos com data prevista. As notificações do navegador funcionam enquanto o app tem suporte ativo; lembretes garantidos com o app fechado exigem integração nativa.</p><label class="setting-line"><span>Ativar lembretes</span><input type="checkbox" id="reminders-enabled"></label><button class="secondary" id="notify-permission">Permitir notificações</button><div id="reminder-status" class="setting-note"></div></article>
 <article class="panel"><h2>Assistente com IA</h2><p class="muted">Use um endpoint seguro compatível com a API de chat. Não coloque uma chave secreta diretamente no aplicativo.</p><label>Endereço do serviço<input id="ai-endpoint" placeholder="https://seu-worker.exemplo.workers.dev"></label><button class="primary" id="save-ai">Salvar conexão</button><div id="ai-status" class="setting-note"></div></article>
 <article class="panel"><h2>Conta e sincronização</h2><p class="muted">Conexão Supabase. Crie a tabela e habilite RLS usando o SQL incluído no repositório antes de sincronizar.</p><label>URL do projeto<input id="cloud-url" placeholder="https://xxxx.supabase.co"></label><label>Chave publicável (anon)<input id="cloud-key" autocomplete="off" placeholder="Chave publicável do Supabase"></label><label>E-mail<input id="cloud-email" type="email" placeholder="voce@email.com"></label><label>Senha<input id="cloud-password" type="password" placeholder="Sua senha"></label><div class="button-row"><button class="primary" id="cloud-signup">Criar conta</button><button class="secondary" id="cloud-login">Entrar</button></div><div class="button-row"><button class="secondary" id="cloud-sync">Sincronizar agora</button><button class="secondary" id="cloud-logout">Sair</button></div><div id="cloud-status" class="setting-note"></div></article>
 <article class="panel"><h2>Plataformas</h2><p class="muted">Acesse os painéis oficiais para publicar, acompanhar e administrar seus canais. A autorização OAuth e a publicação automática dependem de credenciais aprovadas pelas plataformas.</p><div class="platform-links"><a href="https://studio.youtube.com/" target="_blank" rel="noopener">YouTube Studio ↗</a><a href="https://www.tiktok.com/creator-center" target="_blank" rel="noopener">TikTok Creator Center ↗</a><a href="https://business.facebook.com/creatorstudio/" target="_blank" rel="noopener">Meta Business Suite ↗</a><a href="https://dashboard.twitch.tv/" target="_blank" rel="noopener">Twitch Creator Dashboard ↗</a></div></article>
 </div></section>`);
}
function initSettings(){
 var s=settings();
 byId('ai-endpoint').value=s.aiEndpoint||'';byId('cloud-url').value=s.supabaseUrl||'';byId('cloud-key').value=s.supabaseKey||'';
 byId('reminders-enabled').checked=localStorage.getItem(REM)==='1';
 var a=auth();byId('cloud-status').textContent=a?'Conta conectada.':'Nenhuma conta conectada.';
 byId('save-ai').onclick=function(){s=settings();s.aiEndpoint=byId('ai-endpoint').value.trim();saveSettings(s);byId('ai-status').textContent=s.aiEndpoint?'Endpoint salvo. Faça um teste no Assistente.':'Endpoint removido.'};
 byId('test-ai').onclick=async function(){var endpoint=byId('ai-endpoint').value.trim().replace(/\\/$/,'');var status=byId('ai-status');if(!endpoint){status.textContent='Informe e salve o endereço do Worker primeiro.';return}this.disabled=true;status.textContent='Testando conexão…';try{var response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Responda somente: conexão OK.',context:{}})});var payload;try{payload=await response.json()}catch(e){throw new Error('O Worker respondeu em formato inválido.')}if(!response.ok)throw new Error(payload.error||('HTTP '+response.status));if(!payload.reply)throw new Error('O Worker respondeu, mas não enviou o campo reply.');status.textContent='Conexão funcionando. Resposta: '+payload.reply}catch(e){status.textContent='Falha no teste: '+e.message+'. Confira se OPENAI_API_KEY está configurada como Secret no Cloudflare.'}finally{this.disabled=false}};
 byId('notify-permission').onclick=async function(){if(!('Notification'in window)){byId('reminder-status').textContent='Este ambiente não oferece notificações do navegador.';return}var p=await Notification.requestPermission();byId('reminder-status').textContent='Permissão: '+p};
 byId('reminders-enabled').onchange=function(){localStorage.setItem(REM,this.checked?'1':'0');if(this.checked&&'Notification'in window&&Notification.permission==='default')Notification.requestPermission();say(this.checked?'Lembretes ativados.':'Lembretes pausados.');checkReminders()};
 byId('cloud-signup').onclick=function(){cloudAuth('signup')};byId('cloud-login').onclick=function(){cloudAuth('login')};
 byId('cloud-sync').onclick=syncCloud;byId('cloud-logout').onclick=function(){setAuth(null);byId('cloud-status').textContent='Sessão encerrada.'};
}
function cloudConfig(){var s=settings();s.supabaseUrl=byId('cloud-url').value.trim();s.supabaseKey=byId('cloud-key').value.trim();saveSettings(s);return s}
async function cloudAuth(mode){
 var s=cloudConfig(),email=byId('cloud-email').value.trim(),password=byId('cloud-password').value;
 var out=byId('cloud-status');if(!s.supabaseUrl||!s.supabaseKey||!email||!password){out.textContent='Preencha URL, chave publicável, e-mail e senha.';return}
 try{var r=await fetch(apiBase(s)+'/auth/v1/'+(mode==='signup'?'signup':'token?grant_type=password'),{method:'POST',headers:{apikey:s.supabaseKey,'Content-Type':'application/json'},body:JSON.stringify({email:email,password:password})});var j=await r.json();if(!r.ok)throw new Error(j.msg||j.message||j.error_description||'Falha na autenticação');if(j.access_token){setAuth(j);out.textContent='Conta conectada. Agora você pode sincronizar.'}else out.textContent='Cadastro enviado. Verifique seu e-mail se a confirmação estiver ativa.'}catch(e){out.textContent='Erro: '+e.message}
}
async function syncCloud(){
 var s=cloudConfig(),a=auth(),out=byId('cloud-status');if(!s.supabaseUrl||!s.supabaseKey||!a||!a.access_token){out.textContent='Configure o Supabase e entre na sua conta primeiro.';return}
 out.textContent='Sincronizando…';
 try{var h=headers(s,a),get=await fetch(apiBase(s)+'/rest/v1/creatorflow_data?user_id=eq.'+encodeURIComponent(a.user.id)+'&select=data',{headers:h});if(!get.ok)throw new Error('Não foi possível ler a nuvem. Confira a tabela e as políticas RLS.');var rows=await get.json();
 if(rows.length){if(confirm('Encontramos dados na nuvem. OK = restaurar a nuvem neste aparelho; Cancelar = enviar os dados deste aparelho para a nuvem.')){var d=rows[0].data;if(!d||!Array.isArray(d.tasks)||!Array.isArray(d.contents))throw new Error('Os dados da nuvem estão em formato inválido.');data=d;localStorage.setItem('creatorflow-data-v1',JSON.stringify(data));render();out.textContent='Dados da nuvem restaurados.';return}}
 var payload={user_id:a.user.id,data:data,updated_at:new Date().toISOString()};var put=await fetch(apiBase(s)+'/rest/v1/creatorflow_data?on_conflict=user_id',{method:'POST',headers:Object.assign({},h,{Prefer:'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify(payload)});if(!put.ok)throw new Error('Falha ao enviar dados. Confira as políticas RLS e a tabela.');out.textContent='Sincronização concluída.'}catch(e){out.textContent='Erro: '+e.message}
}
function checkReminders(){
 if(localStorage.getItem(REM)!=='1')return;
 var today=new Date().toISOString().slice(0,10),seen={};try{seen=JSON.parse(localStorage.getItem('creatorflow-reminders-seen')||'{}')}catch(e){}
 var due=(data.tasks||[]).filter(function(x){return !x.done&&x.due===today}).map(function(x){return 'Tarefa: '+x.title}).concat((data.contents||[]).filter(function(x){return x.date===today&&(x.status||'')!=='Publicado'}).map(function(x){return 'Conteúdo: '+x.title}));
 due.forEach(function(label){var key=today+label;if(seen[key])return;seen[key]=1;if('Notification'in window&&Notification.permission==='granted')new Notification('CreatorFlow',{body:label});else say('Lembrete de hoje: '+label)});
 localStorage.setItem('creatorflow-reminders-seen',JSON.stringify(seen));
}
function calendar(){
 var target=byId('calendar-month');if(!target)return;var month=target.value||new Date().toISOString().slice(0,7),parts=month.split('-'),y=Number(parts[0]),m=Number(parts[1])-1,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),offset=(first.getDay()+6)%7,events={};
 (data.contents||[]).forEach(function(c){if(c.date&&c.date.slice(0,7)===month)(events[c.date]||(events[c.date]=[])).push(c.title)});
 var html=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(function(x){return '<div class="calendar-weekday">'+x+'</div>'}).join('');
 for(var i=0;i<offset;i++)html+='<div class="calendar-day muted-day"></div>';
 for(var d=1;d<=days;d++){var key=month+'-'+String(d).padStart(2,'0'),ev=events[key]||[];html+='<button class="calendar-day '+(key===new Date().toISOString().slice(0,10)?'today-day':'')+'" data-calendar-date="'+key+'"><b>'+d+'</b>'+(ev.length?'<small>'+ev.length+' item(ns)</small>':'')+'</button>'}
 byId('calendar-grid').innerHTML=html;
 byId('calendar-events').innerHTML=Object.keys(events).sort().map(function(k){return '<div class="row-item"><span class="row-copy"><b>'+k+'</b><small>'+events[k].map(esc).join(' · ')+'</small></span></div>'}).join('')||'<p class="muted">Nenhum conteúdo neste mês.</p>';
}
function initCalendar(){
 var agenda=byId('agenda');if(agenda&&!byId('calendar-panel'))agenda.insertAdjacentHTML('afterbegin','<article class="panel" id="calendar-panel"><div class="panel-head"><div><h2>Calendário mensal</h2><p>Visualize os conteúdos por data.</p></div><input id="calendar-month" type="month"></div><div class="calendar-grid" id="calendar-grid"></div><div id="calendar-events" class="list"></div></article>');
 var inp=byId('calendar-month');if(inp){inp.value=new Date().toISOString().slice(0,7);inp.onchange=calendar;calendar()}
}
var oldView=window.view;window.view=function(name){if(oldView)oldView(name);if(name==='settings')initSettings();if(name==='agenda')calendar()};
document.addEventListener('click',function(e){var day=e.target.closest('[data-calendar-date]');if(day){var d=day.dataset.calendarDate;var items=(data.contents||[]).filter(function(c){return c.date===d});say(items.length?d+': '+items.map(function(x){return x.title}).join(', '):d+' sem conteúdo agendado.')}});
var oldRender=window.render; // app.js uses a global function declaration
window.addEventListener('load',function(){addView();initCalendar();initSettings();checkReminders();setInterval(checkReminders,60000);var ask=byId('ask-ai');if(ask)ask.onclick=async function(){var prompt=byId('ai-prompt').value.trim(),out=byId('summary-output');if(!prompt){say('Escreva uma pergunta primeiro.');return}ask.disabled=true;ask.textContent='Pensando…';out.textContent='Consultando o assistente…';try{out.textContent=await window.creatorFlowAskAI(prompt)}catch(e){out.textContent='Não foi possível consultar a IA: '+e.message}finally{ask.disabled=false;ask.textContent='Perguntar ao assistente'}}});
window.addEventListener('focus',checkReminders);
window.creatorFlowAskAI=async function(prompt){
 var s=settings();if(!s.aiEndpoint)throw new Error('Configure o endpoint seguro em Configurações.');var endpoint=s.aiEndpoint.trim().replace(/\\/$/,'');var r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:prompt,context:{tasks:data.tasks,contents:data.contents,projects:data.projects}})});var j;try{j=await r.json()}catch(e){throw new Error('O serviço retornou uma resposta inválida.')}if(!r.ok)throw new Error(j.error||('Erro HTTP '+r.status));return j.reply||j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content||'O serviço não retornou uma resposta.'};
})();
