const $=s=>document.querySelector(s);
const rooms=['今年到底過得怎麼樣？','為什麼我每天都這麼累？','人生好難心好累','明年真的會比較好嗎？'];
const steps=['翻開相簿，寫下一件你想記住的成就或挫折。','挑一件耗力的事，比一比付出和收穫，再決定要不要繼續。','寫下一個你在意的感受或一段關係，留給自己看就好。','選一個願望，寫下這星期就能試的小動作。'];
const names=['年度回顧','斷捨離','情緒與關係','生活實驗'];
const preset=[['09','11','15'],['03','38','54'],['23','30','34'],['16','47','58']];
let decks=preset.map(a=>a.slice()),r=0,chosen=null,finish=false;
const byId=id=>cards.find(c=>c.id===id);
try{const state=JSON.parse(sessionStorage.getItem('cool.deck.v1'));if(state&&state.decks.every((a,i)=>a.length===3&&a.every(id=>byId(id)?.room===i+1))){decks=state.decks;r=state.r;chosen=state.chosen;finish=state.finish}}catch{}
function artwork(i){
const bg=['#12504b','#a34129','#233f63'][i],gold='#ffdf9c';
const star=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 -11 Q1 -1 8 0 Q1 1 0 11 Q-1 1 -8 0 Q-1 -1 0 -11" fill="currentColor"/>';
const rays=(x,y,start,end,n)=>Array.from({length:n},(_,j)=>'<path transform="translate('+x+' '+y+') rotate('+360*j/n+')" d="M0 -'+start+'V-'+(end-(j%2)*6)+'"/>').join('');
const art=[
'<circle cx="120" cy="177" r="34" fill="currentColor"/>'+rays(120,177,40,59,36)+'<path fill="'+bg+'" d="M34 218L72 174L99 201L151 163L206 218V239H34Z"/><path d="M45 218L72 184L91 207M91 210L151 163L128 208M152 163L173 208M67 214H190M79 222H170M98 230H154"/>',
'<path fill="currentColor" d="M135 106A62 62 0 1 0 185 198A56 56 0 0 1 135 106Z"/>'+star(148,155,2.3)+star(165,124,.8)+star(178,173,.7)+'<path d="M53 218Q97 205 137 222T194 224M66 228Q100 220 127 232T170 237M89 238L126 245"/>',
'<path d="M120 240Q105 190 126 139M115 214Q101 181 72 177Q77 213 115 214M116 191Q139 156 168 166Q149 193 116 191M116 225Q136 201 157 203Q139 228 116 225M116 182Q85 172 86 151Q108 156 116 182"/>'+Array.from({length:8},(_,j)=>'<ellipse transform="rotate('+j*45+' 127 130)" cx="127" cy="113" rx="7" ry="13" fill="currentColor"/>').join('')+'<circle cx="127" cy="130" r="10" fill="'+bg+'"/><path d="M77 245Q120 224 163 245M92 248Q120 236 148 248"/>'
][i];
return '<svg viewBox="0 0 240 340" aria-hidden="true" style="color:'+gold+'"><rect width="240" height="340" rx="15" fill="'+bg+'"/><g fill="none" stroke="currentColor" stroke-width="1.45"><rect x="9" y="9" width="222" height="322" rx="10"/><path d="M16 42Q42 42 42 16H198Q198 42 224 42V298Q198 298 198 324H42Q42 298 16 298Z"/><ellipse cx="120" cy="173" rx="91" ry="108" stroke-dasharray="1 5" stroke-linecap="round"/>'+art+star(30,27,.65)+star(210,27,.65)+star(30,313,.65)+star(210,313,.65)+star(68,119,.8)+star(184,146,.6)+star(120,278,.8)+'</g><text x="120" y="58" text-anchor="middle" fill="#fff1c3" font-family="Georgia,serif" font-size="44">'+(i+1)+'</text><text x="120" y="308" text-anchor="middle" fill="currentColor" font-family="Georgia" font-size="10" letter-spacing="2">COOL BOOK CLUB</text></svg>'
}
function room(i){r=i;chosen=null;finish=false;render()}
function openCard(id){chosen=id;r=byId(id).room-1;finish=false;render()}
function shuffle(){
let pool=cards.filter(c=>c.room===r+1&&!decks[r].includes(c.id));
decks[r]=Array.from({length:3},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0].id);room(r)
}
function render(){
try{sessionStorage.setItem('cool.deck.v1',JSON.stringify({decks,r,chosen,finish}))}catch{}
$('nav').innerHTML=names.map((name,i)=>'<button aria-pressed="'+(!finish&&r===i)+'" onclick="room('+i+')">0'+(i+1)+' '+name+'</button>').join('');
const c=byId(chosen);
const title='<div class="kicker">人生答案之書　／　第'+['一','二','三','四'][r]+'診間</div><h1 tabindex="-1">'+rooms[r]+'</h1>';
$('#stage').innerHTML=finish?'<div class="end"><div class="kicker">2027 許願池</div><h1 tabindex="-1">用一個詞，送給明年的自己。</h1><p>把這個詞寫在第四診間，再替第一步選一天。</p><a class="solid" href="worksheet.html?room=4">寫下年度代表詞</a><p>歡迎到攤位挑一張實驗卡，帶回去試試看。</p><button class="line" onclick="decks=preset.map(a=>a.slice());room(0)">重新開始</button></div>':title+(c?
'<article class="reveal"><div class="accent">✦　實驗卡 '+c.id+'　✦</div><blockquote>'+c.quote+'</blockquote><details><summary>看看這本書，聊聊這句話</summary><h2>'+c.name+' '+c.book+'</h2><ol>'+c.qs.map(q=>'<li>'+q+'</li>').join('')+'</ol></details></article><p>'+steps[r]+'</p><div class="tools"><button onclick="room(r)">回到三張牌</button><a class="line" href="worksheet.html?room='+(r+1)+'&card='+c.id+'">填寫第'+['一','二','三','四'][r]+'診間</a><button class="solid" onclick="next()">'+(r===3?'前往許願池':'下一診間')+' →</button></div>':
'<p>憑直覺選一張，比出 1、2 或 3。由主持人翻開最多人選的牌。</p><div class="deck">'+decks[r].map((id,i)=>'<button class="card" aria-label="翻開第 '+(i+1)+' 張牌" onclick="openCard(decks[r]['+i+'])">'+artwork(i)+'</button>').join('')+'</div><div class="tools"><button onclick="shuffle()">↻　換三張牌</button><button onclick="decks[r]=preset[r].slice();room(r)">還原推薦牌組</button></div>');
window.scrollTo(0,0);$('h1').focus({preventScroll:true})
}
function next(){if(r===3){finish=true;render()}else room(r+1)}
function list(){const term=$('#search').value.trim().toLowerCase();$('#results').innerHTML=cards.filter(c=>[c.id,c.book,c.quote,c.name,names[c.room-1]].join(' ').toLowerCase().includes(term)).map(c=>'<button data-id="'+c.id+'"><small>'+c.id+' · '+names[c.room-1]+'　'+c.name+' '+c.book+'</small>'+c.quote+'</button>').join('')||'<p>找不到符合的牌，試試其他關鍵字。</p>'}
$('#results').onclick=e=>{let b=e.target.closest('button');if(b){$('#lib').close();openCard(b.dataset.id)}};
$('#library').onclick=()=>{$('#search').value='';list();$('#lib').showModal();$('#search').focus()};
$('#search').oninput=list;$('#scan').onclick=()=>$('#qr').showModal();
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
document.onfullscreenchange=()=>$('#full').textContent=document.fullscreenElement?'離開全螢幕':'全螢幕';
document.onkeydown=e=>{if($('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;if(!finish&&!chosen&&/^[123]$/.test(e.key))openCard(decks[r][Number(e.key)-1]);else if(e.key==='Escape'&&chosen)room(r)};
render();
