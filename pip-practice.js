(function(){
/* ====== Pip the little blue bird (original mascot) ====== */
function pip(mood='happy',size=120){
  const O='#0B1F44';
  const eyes={
    happy:`<ellipse cx="52" cy="72" rx="8.5" ry="10.5" fill="#fff"/><ellipse cx="88" cy="72" rx="8.5" ry="10.5" fill="#fff"/><ellipse cx="53" cy="74" rx="5.6" ry="7.6" fill="${O}"/><ellipse cx="89" cy="74" rx="5.6" ry="7.6" fill="${O}"/><circle cx="55.2" cy="70.6" r="2.3" fill="#fff"/><circle cx="91.2" cy="70.6" r="2.3" fill="#fff"/><circle cx="51.5" cy="77.5" r="1.1" fill="#fff" opacity=".8"/><circle cx="87.5" cy="77.5" r="1.1" fill="#fff" opacity=".8"/>`,
    wow:`<ellipse cx="52" cy="70" rx="9.8" ry="12.4" fill="#fff"/><ellipse cx="88" cy="70" rx="9.8" ry="12.4" fill="#fff"/><ellipse cx="52.5" cy="72" rx="6.2" ry="8.6" fill="${O}"/><ellipse cx="88.5" cy="72" rx="6.2" ry="8.6" fill="${O}"/><circle cx="55" cy="68" r="2.7" fill="#fff"/><circle cx="91" cy="68" r="2.7" fill="#fff"/>`,
    think:`<ellipse cx="52" cy="73" rx="8.5" ry="10.5" fill="#fff"/><ellipse cx="88" cy="73" rx="8.5" ry="10.5" fill="#fff"/><ellipse cx="55" cy="70" rx="5.4" ry="7.4" fill="${O}"/><ellipse cx="91" cy="70" rx="5.4" ry="7.4" fill="${O}"/><circle cx="57.2" cy="67" r="2.2" fill="#fff"/><circle cx="93.2" cy="67" r="2.2" fill="#fff"/>`,
    cheer:`<path d="M43 74 Q52 61 61 74" stroke="${O}" stroke-width="4.8" fill="none" stroke-linecap="round"/><path d="M79 74 Q88 61 97 74" stroke="${O}" stroke-width="4.8" fill="none" stroke-linecap="round"/>`}[mood]||'';
  const brows=mood==='think'?`<path d="M42 56 Q52 50 62 55" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M78 51 Q88 44 98 51" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`:mood==='wow'?`<path d="M41 53 Q52 45 63 52" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M77 52 Q88 45 99 53" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`:'';
  const beak={happy:`<path d="M62 84 Q70 78 78 84 Q77 95 70 97 Q63 95 62 84Z" fill="#FFB020"/><path d="M63.5 88 Q70 91.500 76.500 88" stroke="#E08A00" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    wow:`<path d="M62 83 Q70 77 78 83 L77 89 Q70 87 63 89Z" fill="#FFB020"/><path d="M63 90 Q70 87.500 77 90 Q76 101 70 102 Q64 101 63 90Z" fill="#F29A00"/><ellipse cx="70" cy="94" rx="4.2" ry="3.4" fill="#8E2A3A"/>`,
    think:`<path d="M62 85 Q70 79 78 85 Q77 96 70 98 Q63 96 62 85Z" fill="#FFB020"/><path d="M64 90.500 Q70 88 76 90.500" stroke="#E08A00" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    cheer:`<path d="M61 83 Q70 77 79 83 L78 90 Q70 88 62 90Z" fill="#FFB020"/><path d="M62 91 Q70 89 78 91 Q77 104 70 105 Q63 104 62 91Z" fill="#F29A00"/><path d="M64.500 97 Q70 93 75.500 97 Q74 102.500 70 103 Q66 102.500 64.500 97Z" fill="#E4573F"/>`}[mood]||'';
  const wl='M18 84 C3 90 3 114 22 120 C34 112 32 94 24 86Z',wr='M122 84 C137 90 137 114 118 120 C106 112 108 94 116 86Z';
  const wings=mood==='cheer'?`<g><path d="M24 90 C6 82 2 58 10 44 C24 48 34 68 34 86Z" fill="#0A3DB8"/><path d="M116 90 C134 82 138 58 130 44 C116 48 106 68 106 86Z" fill="#0A3DB8"/><path d="M12 50 C20 56 26 68 28 80" stroke="#4C8DFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M128 50 C120 56 114 68 112 80" stroke="#4C8DFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`
    :mood==='think'?`<path d="${wl}" fill="#0A3DB8"/><path d="M96 100 C90 92 100 84 110 90 C118 96 114 112 102 112 C98 110 96 106 96 100Z" fill="#0A3DB8" transform="translate(-2 4)"/>`
    :`<path d="${wl}" fill="#0A3DB8"/><path d="${wr}" fill="#0A3DB8"/><path d="M14 96 C16 106 20 112 24 114" stroke="#4C8DFF" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".8"/><path d="M126 96 C124 106 120 112 116 114" stroke="#4C8DFF" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const extra=mood==='cheer'?`<path d="M12 22 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" fill="#FFB020"/><path d="M126 14 l2 4.6 4.6 2 -4.6 2 -2 4.6 -2 -4.6 -4.6 -2 4.6 -2z" fill="#FFB020"/><circle cx="118" cy="36" r="2.6" fill="#9CC1FF"/><circle cx="26" cy="10" r="2.2" fill="#9CC1FF"/>`
    :mood==='think'?`<g transform="translate(102 2)"><circle cx="16" cy="17" r="16" fill="#fff" stroke="#BFD4FF" stroke-width="2"/><text x="16" y="25" text-anchor="middle" font-family="Outfit,ui-rounded,system-ui,sans-serif" font-weight="700" font-size="22" fill="#1F5EFF">?</text></g><circle cx="98" cy="32" r="3.2" fill="#fff" stroke="#BFD4FF" stroke-width="1.5"/><circle cx="93" cy="40" r="1.8" fill="#fff" stroke="#BFD4FF" stroke-width="1.2"/>`:'';
  const g='pg'+Math.random().toString(36).slice(2,7);
  return `<svg class="mascot" viewBox="0 -12 140 158" width="${size}" height="${Math.round(size*1.129)}" role="img" aria-label="Pip, the little blue bird">
  <defs><radialGradient id="${g}b" cx=".35" cy=".25" r=".95"><stop offset="0" stop-color="#5E9BFF"/><stop offset=".5" stop-color="#1F5EFF"/><stop offset="1" stop-color="#0F3FBD"/></radialGradient>
  <linearGradient id="${g}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4EEFF"/></linearGradient></defs>
  <ellipse cx="70" cy="140" rx="34" ry="4.6" fill="${O}" opacity=".16"/>
  <path d="M56 126 L55 137 M84 126 L85 137" stroke="#FFB020" stroke-width="4.2" stroke-linecap="round" fill="none"/>
  <path d="M55 137 l-7 1.2 M55 137 l1 3 M55 137 l6 1.6 M85 137 l7 1.2 M85 137 l-1 3 M85 137 l-6 1.6" stroke="#FFB020" stroke-width="3.2" stroke-linecap="round" fill="none"/>
  <path d="M70 6 C100 6 128 30 128 72 C128 106 104 130 70 130 C36 130 12 106 12 72 C12 30 40 6 70 6Z" fill="url(#${g}b)"/>
  <ellipse cx="42" cy="30" rx="16" ry="8" fill="#fff" opacity=".22" transform="rotate(-28 42 30)"/>
  <path d="M24 76 C21 54 38 42 55 44 C62 45 66 50 70 50 C74 50 78 45 85 44 C102 42 119 54 116 76 C116 108 96 126 70 126 C44 126 24 108 24 76Z" fill="url(#${g}c)"/>
  <path d="M30 108 C40 120 54 124 70 124 C86 124 100 120 110 108 C100 114 88 116 70 116 C52 116 40 114 30 108Z" fill="#FFE9A8" opacity=".7"/>
  <path d="M66 10 C58 -2 64 -12 72 -10 C70 -4 72 2 74 10Z" fill="#0F3FBD"/><path d="M76 10 C78 0 88 -4 92 0 C86 2 84 6 84 12Z" fill="#0F3FBD"/>
  ${wings}
  <ellipse cx="38" cy="88" rx="7.5" ry="5" fill="#FF9AA8" opacity=".75"/><ellipse cx="102" cy="88" rx="7.5" ry="5" fill="#FF9AA8" opacity=".75"/>
  ${brows}${eyes}${beak}${extra}</svg>`}

/* ====== Practice zone, Ask Pip, culture, settings (ported from MySpanish) ====== */
const DSP='collection://43a02cc2-f955-810b-937a-000bd5b7dc15';
const SCENES=[
 {id:'cafe',em:'☕',t:'Coffee shop',s:'Order a drink and a snack',role:'a friendly barista in a busy coffee shop in Toronto',goal:'Order a medium oat-milk latte and a muffin, ask if they have wifi, and pay.'},
 {id:'airport',em:'✈️',t:'Airport check-in',s:'Bags, seats, a delay',role:'an airline check-in agent at Paris airport, flight to Montreal',goal:'Check in, ask for a window seat, and find out why the flight is delayed.'},
 {id:'border',em:'🛂',t:'Border control',s:'Arriving in Canada',role:'a polite but serious Canadian border officer',goal:'Explain why you are visiting, how long you will stay, and who you are visiting (your fiancé).'},
 {id:'hotel',em:'🏨',t:'Hotel problem',s:'Your room is not right',role:'a hotel receptionist',goal:'Explain that the heating does not work, ask for another room, and ask about breakfast time.'},
 {id:'pharmacy',em:'💊',t:'Pharmacy',s:'You are not feeling well',role:'a helpful pharmacist',goal:'Describe a sore throat and a headache, ask what you can take, and ask how often.'},
 {id:'doctor',em:'🩺',t:'Doctor appointment',s:'Describe symptoms',role:'a GP (family doctor) in a clinic',goal:'Say what hurts, since when, and understand the advice you are given.'},
 {id:'restaurant',em:'🍽️',t:'Restaurant',s:'Order, allergies, the bill',role:'a waiter in a restaurant',goal:'Ask for a table for three, ask what the dish of the day is, order, and ask for the bill.'},
 {id:'return',em:'🛍️',t:'Returning an item',s:'It does not fit',role:'a shop assistant in a clothes shop',goal:'Return a jumper that is too small, ask for a refund or an exchange, and say you lost the receipt.'},
 {id:'interview',em:'💼',t:'Job interview',s:'Present yourself',role:'a hiring manager interviewing you for an admin or customer-service job',goal:'Introduce yourself, talk about your experience and one strength, and ask one question about the job.'},
 {id:'family',em:'💍',t:'Meeting his family',s:'Small talk with the in-laws',role:"your fiancé's warm, curious mother, meeting you for the first time",goal:'Make small talk, talk about your daughter and the wedding plans, and ask her a question about her.'},
 {id:'lost',em:'🗺️',t:'Lost in the city',s:'Directions and taxi',role:'a passer-by, then a taxi driver',goal:'Ask how to get to the train station, understand the directions, and agree the price with a taxi.'},
 {id:'client',em:'📞',t:'Client phone call',s:'Your web project',role:'a small-business owner calling about the website you are building for them',goal:'Greet politely, explain the progress, say you need photos and text by Friday, and agree on a next call.'}];
const GR=['Present perfect vs past simple','Verb patterns: -ing or to','Prepositions of time and place','Conditionals (0 to 3)','Wish and if only','Relative clauses','Reported speech','Articles: a, the, no article','Modals of deduction','Comparatives and superlatives','Phrasal verbs of daily life','Linkers: however, although, despite'];
const CUL=['small talk with strangers (weather, "how are you?")','tipping and paying in restaurants in North America','British politeness and understatement','Canadian English and everyday Canadian words','texting and social-media abbreviations','phone and customer-service etiquette','how to write a polite work email','invitations: how to accept, refuse and suggest','apologising and "sorry" in everyday life','compliments and how to answer them','talking about your family and weekend','birthdays, weddings and celebrations vocabulary','shopping vocabulary and sales','getting around: trains, buses, taxis'];
const ERRT=['Verb pattern','Preposition','Tense','Hypothetical','Relative clause','Reported speech','Calque','Word form','Vocabulary','Spelling','Pronunciation','Other'];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mood=s=>s>=8?'cheer':s>=6?'happy':s>=4?'think':'wow';
function pipSays(m,html,size=84){return `<div class="pipcard pipbox">${pip(m,size)}<div class="bubble">${html}</div></div>`}
function greetText(){
  const dn=due().length,st=streak(),h=new Date().getHours();
  if(dn>0)return `You have ${dn} mistake${dn>1?'s':''} waiting in your notebook. Five minutes together?`;
  if(st>=3)return `${st} days in a row! You're on fire. Shall we keep going?`;
  return h<12?'Good morning! Ready for a little English today?':h<18?'Hello you! A bit of English this afternoon?':'Good evening! One small step in English tonight?'}
const pipHero=()=>{const t=greetText();return `<div class="pipsay pipbox">${pip('happy',84)}<div class="bubble" data-act="psay" data-t="${esc(t)}" title="Tap to listen">${esc(t)}</div></div>`};
function homeCards(){return `<div class="grid g2 mt"><div class="card"><div class="pipbox" style="display:flex;gap:14px;align-items:center">${pip('think',64)}<div><h2 style="margin:0">Ask Pip</h2><p class="muted small" style="margin:4px 0 8px">“How do you say…?” “What does… mean?”</p><button class="btn ghost sm" data-go="ask">Ask a question</button></div></div></div>
<div class="card"><div class="pipbox" style="display:flex;gap:14px;align-items:center">${pip('cheer',64)}<div><h2 style="margin:0">Practice zone</h2><p class="muted small" style="margin:4px 0 8px">Real-life scenarios, stories, quizzes.</p><button class="btn ghost sm" data-go="practice">Let's practise</button></div></div></div></div>`}
const pCanSpeak=()=>!!S.cap.tts||('speechSynthesis' in window);
async function pSay(t,rate=1){if(S.cap.tts)return S.cap.tts.speak(t,{language:'en',rate});const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=rate;speechSynthesis.cancel();speechSynthesis.speak(u)}
const sayslow=t=>pSay(t,.65);

/* phrasebook */
let PH=[];const phInit=()=>{if(!phInit.d){PH=lsGet('me_phr',[]);phInit.d=1}};
async function loadPhrases(){phInit();
  if(!S.cap.mcp||loadPhrases.done)return;loadPhrases.done=true;
  try{const rows=await nq(DSP);let ch=false;
    rows.forEach(r=>{const en=R(r,'Name');if(en&&!PH.some(p=>p.en.toLowerCase()===String(en).toLowerCase())){PH.push({en:String(en),fr:R(r,'French')||'',note:R(r,'Note')||'',q:R(r,'Question')||'',at:d10(r['date:AskedAt:start'])});ch=true}});
    if(ch){lsSet('me_phr',PH);if(S.route.v==='ask')renderPhrases()}}catch(e){}}
async function savePhrase(en,fr,note,q){phInit();
  en=String(en||'').trim().slice(0,200);if(!en)return false;
  if(PH.some(p=>p.en.toLowerCase()===en.toLowerCase()))return false;
  PH.unshift({en,fr:String(fr||'').slice(0,300),note:String(note||'').slice(0,500),q:String(q||'').slice(0,300),at:today()});lsSet('me_phr',PH);
  await push({t:'c',ds:DSP,p:{Name:en,French:String(fr||'').slice(0,300),Note:String(note||'').slice(0,500),Question:String(q||'').slice(0,300),'date:AskedAt:start':today(),'date:AskedAt:is_datetime':0}});return true}
const saved=en=>{phInit();return PH.some(p=>p.en.toLowerCase()===String(en||'').toLowerCase())};
function renderPhrases(){phInit();const el=$('#phr');if(!el)return;
  el.innerHTML=PH.length?PH.slice(0,60).map(p=>`<div class="alt"><div><b>${esc(p.en)}</b><div class="muted small">${esc(p.fr)}${p.note?' · '+esc(p.note):''}</div></div><button class="spk" data-act="psay" data-t="${esc(p.en)}" aria-label="Listen">🔊</button></div>`).join(''):'<p class="muted small">Nothing yet. Tap ★ on an answer to keep it here.</p>'}

/* ---- Ask Pip ---- */
function ansCard(j,q){
  const alts=(j.alts||[]).slice(0,3);const en=String(j.english||''),say=String(j.say_it||en);
  return `<div class="card ans mt">${pipSays(j.mode==='other'?'think':'happy',esc(j.pip||'Here you go!'),64)}
  <div class="big">${esc(en)}</div><p class="fr">${esc(j.french||'')}</p>
  ${say?`<div class="row"><button class="btn sm" data-act="psay" data-t="${esc(say)}">🔊 Listen</button><button class="btn ghost sm" data-act="pslow" data-t="${esc(say)}">🐢 Slowly</button><button class="btn ghost sm" data-act="psave" data-en="${esc(en)}" data-fr="${esc(j.french||'')}" data-note="${esc(j.note||'')}" data-q="${esc(q)}">${saved(en)?'★ Saved':'☆ Save'}</button></div>`:''}
  ${j.note?`<blockquote>${esc(j.note)}</blockquote>`:''}
  ${alts.length?`<h3 style="font-size:1rem;margin:12px 0 4px">Other ways to say it</h3>${alts.map(a=>`<div class="alt"><div><b>${esc(a.en)}</b><div class="muted small">${esc(a.fr||'')}</div></div><button class="spk" data-act="psay" data-t="${esc(a.en)}" aria-label="Listen">🔊</button></div>`).join('')}`:''}</div>`}
async function askPip(q){
  q=String(q||'').trim();if(!q){toast('Type your question first.');return}
  const out=$('#aout'),b=$('#abtn');b.disabled=true;b.innerHTML='<span class="spin"></span>';
  out.innerHTML=pipSays('think','Hmm, let me think…',64);
  try{
    const j=await ai(`You are Pip, a warm, concise English coach for a French native speaker (B1+/B2). She asks: "${q.replace(/"/g,"'")}". It may be "how do you say X in English", "what does X mean", the difference between two words, or any English question. Give natural, current English (neutral, usable in UK, US and Canada). ${langRule()} The "french" field is always French. Return ONLY JSON: {"mode":"say|meaning|other","english":"the natural English phrase, or the word being explained","french":"French translation or meaning","say_it":"the exact English sentence to say out loud","note":"max 2 short sentences: register, a trap for French speakers, or the difference","alts":[{"en":"another natural way","fr":"French"}],"pip":"one short friendly line from Pip"} (max 3 alts).`,{json:true,cache:false,tier:'quick'});
    out.innerHTML=ansCard(j,q);
    const h=lsGet('me_ask',[]).filter(x=>x.q!==q);h.unshift({q,j});lsSet('me_ask',h.slice(0,12));renderHist();S.lastAsk=j;
  }catch(e){out.innerHTML='';toast(e.message||'Pip could not answer, try again.')}
  b.disabled=false;b.textContent='Ask Pip'}
function renderHist(){const el=$('#ahist');if(!el)return;const h=lsGet('me_ask',[]);
  el.innerHTML=h.length?`<h3 style="font-size:1rem">Recent questions</h3><div class="chips">${h.slice(0,8).map((x,i)=>`<button class="chipb" data-act="phist" data-i="${i}">${esc(x.q.slice(0,40))}</button>`).join('')}</div>`:''}
function vAsk(app){
  app.innerHTML=`<h1>Ask Pip</h1>${pipSays('happy','Ask me anything: <b>how do you say…</b>, <b>what does… mean</b>, or the difference between two words.',84)}
  <div class="card mt"><div class="ask-in"><textarea id="aq" rows="2" placeholder="e.g. how do you say « je suis en retard » politely?"></textarea><div class="row">${S.cap.dictation?'<button class="btn ghost mic" data-act="pmic" data-t="aq">🎤</button>':''}<button class="btn" id="abtn">Ask Pip</button></div></div>
  <div class="chips">${['how do you say « je n\'ai pas compris »?','what does « to run out of » mean?','difference between « actually » and « currently »','how do I politely say no?'].map(x=>`<button class="chipb" data-act="pchip" data-q="${esc(x)}">${esc(x.length>34?x.slice(0,32)+'…':x)}</button>`).join('')}</div></div>
  <div id="aout"></div><div id="ahist" class="mt"></div>
  <div class="card mt"><h2>My phrasebook ★</h2><div id="phr"></div></div>`;
  $('#abtn').onclick=()=>askPip($('#aq').value);
  $('#aq').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))askPip($('#aq').value)});
  renderHist();renderPhrases();loadPhrases()}

/* ---- Practice zone ---- */
function vPractice(app){
  app.innerHTML=`<h1>Practice zone</h1>${pipSays('cheer','Pick something fun. Everything you get wrong goes to your notebook.',84)}
  <div class="pz mt">
   <div class="card" data-go="quiz" data-f="Story"><span class="em">🎧</span><div><b>Listen to a story</b><div class="muted small">Audio first, then 5 questions</div></div></div>
   <div class="card" data-go="quiz" data-f="Blank"><span class="em">🧩</span><div><b>Missing word</b><div class="muted small">Prepositions, phrasal verbs, collocations</div></div></div>
   <div class="card" data-go="culture"><span class="em">🌍</span><div><b>Culture corner</b><div class="muted small">A daily tip on English-speaking life</div></div></div>
   <div class="card" data-go="ask"><span class="em">💬</span><div><b>Ask Pip</b><div class="muted small">Your phrasebook lives there</div></div></div></div>
  <h2 class="mt">Grammar quizzes</h2><div class="chips">${GR.map((g,i)=>`<button class="chipb" data-go="quiz" data-f="Grammar|${i}">${esc(g)}</button>`).join('')}</div>
  <h2 class="mt">Real-life scenarios</h2><p class="muted small">A role-play with a goal to reach. Pip whispers tips.</p>
  <div class="grid g2">${SCENES.map(s=>`<div class="card scn" data-go="scenario" data-f="${s.id}"><span class="em">${s.em}</span><div><b>${esc(s.t)}</b><div class="muted small">${esc(s.s)}</div></div></div>`).join('')}</div>`}

/* ---- Scenarios ---- */
function vScenario(app){
  const sc=SCENES.find(s=>s.id===S.route.f)||SCENES[0],tok=++S.chatTok,hist=[];
  app.innerHTML=`<button class="btn ghost sm" data-go="practice">← Practice</button><h1 class="mt">${sc.em} ${esc(sc.t)}</h1>
  <div class="card"><div class="goal"><b>🎯 Your goal</b><p style="margin:4px 0 0">${esc(sc.goal)}</p></div><p class="muted small">You are talking to ${esc(sc.role)}. Write (or dictate) in English. Pip adds a tip when something can sound better. At least 4 messages, then finish.</p><div class="row"><button class="btn" id="go">Start the scene</button></div></div><div id="cv"></div>`;
  $('#go').onclick=()=>{
    $('#go').parentElement.parentElement.style.display='none';
    const cv=$('#cv');cv.innerHTML=`<div class="card"><div class="goal"><b>🎯</b> ${esc(sc.goal)}</div><div class="chat" id="chat"></div><textarea id="inp" rows="2" placeholder="Your reply in English…"></textarea><div class="row mt">${S.cap.dictation?'<button class="btn ghost mic" data-act="pmic" data-t="inp">🎤</button>':''}<button class="btn" id="send">Send</button><button class="btn ghost sm" id="end" disabled>Finish and grade</button><span class="muted small" id="cnt">0 / 4</span></div><div id="fin"></div></div>`;
    const chat=$('#chat');
    const addMe=t=>{const m=document.createElement('div');m.className='msg me';m.textContent=t;chat.appendChild(m);chat.scrollTop=1e9};
    const addAi=()=>{const m=document.createElement('div');m.className='msg ai';m.textContent='…';chat.appendChild(m);chat.scrollTop=1e9;return m};
    const paint=(m,raw)=>{
      const g=k=>{const r=raw.match(new RegExp('^'+k+':\\s*(.*)$','mi'));return r?r[1].trim():''};
      const en=g('EN')||raw.replace(/^(FR|TIP):.*$/gmi,'').trim(),fr=g('FR'),tip=g('TIP');
      m.textContent='';const s=document.createElement('span');s.textContent=en;m.appendChild(s);
      const tools=document.createElement('span');tools.style.cssText='display:block;margin-top:6px';
      const mk=(l,a)=>{const b=document.createElement('button');b.className='btn ghost sm';b.style.marginRight='6px';b.textContent=l;b.dataset.act=a;b.dataset.t=en;tools.appendChild(b);return b};
      if(pCanSpeak()&&en){mk('🔊','psay');mk('🐢','pslow')}
      if(fr){const b=mk('Show French','pfr');b.dataset.fr=fr}
      m.appendChild(tools);
      if(tip&&tip!=='-'&&tip.length>2){const t=document.createElement('span');t.className='tip';t.textContent='💡 '+tip;m.appendChild(t)}
      return en};
    const sys=`You are role-playing ${sc.role}. The learner (French native, B1+/B2) has this goal: ${sc.goal} Stay in character, speak natural everyday English in 1-3 short sentences, move the scene forward and ask or say one thing at a time. Never break character to teach, but you are also a discreet coach. Reply in EXACTLY this format, three lines:\nEN: what your character says\nFR: French translation of that line\nTIP: a very short tip (in ${S.lang==='fr'?'French':'English'}) about the learner's LAST message if something sounded wrong or could sound more natural, otherwise a single dash -`;
    const turn=async user=>{
      const m=addAi();$('#send').disabled=true;
      try{
        const tr=hist.map(h=>`${h.r==='ai'?'Character':'Learner'}: ${h.t}`).join('\n');
        const raw=await ai(`${sys}\n\n${tr?tr+'\n':''}${user?`Learner: ${user}\n`:'(Open the scene with your first line.)\n'}`,{cache:false,tier:'quick'});
        if(tok!==S.chatTok)return;
        const en=paint(m,raw);hist.push({r:'ai',t:en})
      }catch(e){m.textContent='(error, send again)';toast(e.message)}
      $('#send').disabled=false};
    const nu=()=>hist.filter(h=>h.r==='me').length;
    $('#send').onclick=async()=>{const v=$('#inp').value.trim();if(!v)return;$('#inp').value='';addMe(v);hist.push({r:'me',t:v});$('#cnt').textContent=`${nu()} / 4`;if(nu()>=4)$('#end').disabled=false;await turn(v)};
    $('#end').onclick=async()=>{
      $('#end').disabled=true;$('#send').disabled=true;$('#end').innerHTML='<span class="spin"></span> Pip is thinking…';
      const learner=hist.filter(h=>h.r==='me').map(h=>h.t).join('\n');const wc=learner.split(/\s+/).filter(Boolean).length;
      const tr=hist.map(h=>`${h.r==='ai'?'Character':'Learner'}: ${h.t}`).join('\n');
      try{
        const j=await ai(`You are a strict but kind English examiner for a French speaker (B1+/B2). ${langRule()}\nScene: ${sc.role}. Her goal: ${sc.goal}\nTranscript:\n${tr}\n\nReturn ONLY JSON: {"goal":true|false,"score":0-10,"errors":[{"wrong":"","correct":"","rule":"","type":"one of ${ERRT.join('|')}","example":""}],"skills":{"structures":0-10,"vocabulary":0-10,"accuracy":0-10,"speaking":0-10},"strengths":"one thing that sounded natural","better":"her weakest line rewritten the way a native would say it","feedback":"3 frank sentences"}. Say goal true only if she really did everything asked. Max 6 real errors.`,{json:true,cache:false});
        const score=Math.max(0,Math.min(10,Number(j.score)||0));
        const n=await upsertErrors(j.errors,'SCENES','Scenario');
        await saveEval({name:`Scenario · ${sc.t} · ${today()}`,theme:'SCENES',type:'Scenario',score,skills:j.skills,feedback:j.feedback,e100:wc?Math.round((j.errors||[]).length/wc*1000)/10:null,wc});
        $('#fin').innerHTML=`<div class="card mt">${pipSays(mood(score),j.goal?'Goal reached! Well done.':'Not quite there yet, but you are close.',84)}<div class="score">${f1(score)}<span class="muted" style="font-size:1.2rem">/10</span></div><p><span class="chip ${j.goal?'ok':''}">${j.goal?'🎯 Goal reached':'🎯 Goal not fully reached'}</span></p><p><b>What sounded natural:</b> ${esc(j.strengths||'')}</p><p>${esc(j.feedback||'')}</p>${j.better?`<p><b>More natural:</b> <span class="right">${esc(j.better)}</span> <button class="spk" data-act="psay" data-t="${esc(j.better)}" aria-label="Listen">🔊</button></p>`:''}<p class="muted small">${n} new mistake(s) added to your notebook.</p><div class="row"><button class="btn" data-go="scenario" data-f="${sc.id}">Play again</button><button class="btn ghost" data-go="practice">Other scenarios</button></div></div>`;
        $('#end').style.display='none'
      }catch(e){$('#end').disabled=false;$('#end').textContent='Finish and grade';toast(e.message||'Grading error')}};
    turn('')}}

/* ---- Quizzes: Story, Blank, Grammar ---- */
function vQuiz(app){
  const [kind,ti]=String(S.route.f||'Blank').split('|');const topic=kind==='Grammar'?GR[+ti]||GR[0]:'';
  const title={Story:'🎧 Listen to a story',Blank:'🧩 Missing word',Grammar:'📘 '+topic}[kind]||'Quiz';
  app.innerHTML=`<button class="btn ghost sm" data-go="practice">← Practice</button><h1 class="mt">${esc(title)}</h1><div id="qz"></div>`;
  const box=$('#qz');
  box.innerHTML=`<div class="card">${pipSays('happy',kind==='Story'?'I will tell you a short story. Listen first, then answer 5 questions.':kind==='Grammar'?'A quick rule, then 8 questions.':'Choose the missing word. 8 questions, based on your own weak spots.',84)}<div class="row mt"><button class="btn" id="qgo">Start</button></div></div>`;
  $('#qgo').onclick=()=>genQuiz(box,kind,topic)}
async function genQuiz(box,kind,topic){
  box.innerHTML=`<div class="card">${pipSays('think','Preparing it for you…',72)}<p class="muted"><span class="spin"></span> One moment</p></div>`;
  const ex=`Explanations in ${S.lang==='fr'?'FRENCH':'English'}.`;
  const sets=['a delayed train in Canada','a wedding-planning mix-up','a customer who keeps changing her mind','a first day at a new job','a lost phone at the airport','a noisy neighbour','a surprise birthday','a cooking disaster','a rainy weekend in London'];
  const qfmt='"questions":[{"s":"sentence with ___ (or the question for stories)","options":["4 options"],"a":0,"why":"short reason","t":"one of '+ERRT.join('|')+'"}]';
  let p;
  if(kind==='Story')p=`Write a short story or dialogue, natural spoken English, 110-150 words, B1+/B2 level, about ${sets[Math.floor(Math.random()*sets.length)]}. Then 5 comprehension questions (details and inference), 4 options each. ${ex} Return ONLY JSON: {"title":"","text":"","questions":[{"q":"","options":["","","",""],"a":0,"why":""}]}`;
  else if(kind==='Blank')p=`${profile('')}\nCreate 8 fill-in-the-blank questions (use ___ for the gap) for B1+/B2: mix prepositions, phrasal verbs, collocations, verb patterns and linkers; about 3 should target her open mistakes. 4 plausible options each. ${ex} Return ONLY JSON: {"title":"","questions":[{"s":"","options":["","","",""],"a":0,"why":"","t":"one of ${ERRT.join('|')}"}]}`;
  else p=`${profile('')}\nTopic: ${topic}. Write a short rule card (max 70 words, with one example) and 8 fill-in-the-blank questions (use ___) aimed at typical French-speaker errors on this topic. ${ex} Return ONLY JSON: {"title":"","rule":"","questions":[{"s":"","options":["","","",""],"a":0,"why":"","t":"one of ${ERRT.join('|')}"}]}`;
  try{
    const j=await ai(p,{json:true,cache:false,tier:'default'});
    const qs=(j.questions||[]).filter(q=>q&&Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(+q.a)&&q.options[+q.a]!=null).slice(0,8).map(q=>{
      const ord=shuffle(q.options.map((_,i)=>i));return{q:q.q||q.s,s:q.s,opts:ord.map(i=>String(q.options[i])),a:ord.indexOf(+q.a),why:q.why||'',t:q.t}});
    if(qs.length<3)throw new Error('Not enough questions, try again.');
    playQuiz(box,kind,{title:j.title,text:j.text,rule:j.rule,qs})
  }catch(e){box.innerHTML=`<div class="card"><p>Pip got tangled up. ${esc(e.message||'')}</p><button class="btn" id="qre">Try again</button></div>`;$('#qre').onclick=()=>genQuiz(box,kind,topic)}}
function playQuiz(box,kind,Q){
  let i=0,right=0;const wrong=[];
  const intro=()=>{
    if(kind==='Story')return `<div class="card"><h2>${esc(Q.title||'Story')}</h2><div class="row"><button class="btn" data-act="psay" data-t="${esc(Q.text||'')}">🔊 Listen</button><button class="btn ghost" data-act="pslow" data-t="${esc(Q.text||'')}">🐢 Slowly</button><button class="btn ghost sm" id="stxt">Show the text</button></div><div id="stx" class="storytxt mt" hidden>${esc(Q.text||'')}</div><div class="row mt"><button class="btn" id="qstart">I'm ready for the questions</button></div></div>`;
    if(kind==='Grammar')return `<div class="card"><h2>${esc(Q.title||'')}</h2><div class="lc form"><span class="lt">Rule</span><p>${esc(Q.rule||'')}</p></div><div class="row mt"><button class="btn" id="qstart">Start the quiz</button></div></div>`;
    return ''};
  const ask=()=>{
    const q=Q.qs[i];
    box.innerHTML=`<div class="card"><div class="muted small">Question ${i+1} / ${Q.qs.length}</div><div class="qbar"><i style="width:${i/Q.qs.length*100}%"></i></div><h2 style="margin-top:0">${esc(q.q)}</h2>${kind==='Story'&&Q.text?`<div class="row"><button class="btn ghost sm" data-act="psay" data-t="${esc(Q.text)}">🔊 Hear the story again</button></div>`:''}<div id="opts">${q.opts.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="fb"></div></div>`;
    box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      const k=+b.dataset.k,ok=k===q.a;box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.k===q.a)x.classList.add('good')});if(!ok)b.classList.add('bad');
      if(ok)right++;else wrong.push({q,k});
      $('#fb').innerHTML=pipSays(ok?'cheer':'think',`<b>${ok?'Yes!':'Not this time.'}</b> ${esc(q.why)}`,64)+`<div class="row mt"><button class="btn" id="nx">${i+1<Q.qs.length?'Next →':'See my result'}</button></div>`;
      $('#nx').onclick=()=>{i++;i<Q.qs.length?ask():finish()}})};
  const finish=async()=>{
    const score=Math.round(right/Q.qs.length*100)/10;
    box.innerHTML=`<div class="card">${pipSays('think','Counting…',64)}</div>`;
    let n=0;
    try{
      if(kind!=='Story'){const errs=wrong.filter(w=>w.q.s&&w.q.s.includes('___')).map(w=>({wrong:w.q.s.replace('___',w.q.opts[w.k]),correct:w.q.s.replace('___',w.q.opts[w.q.a]),rule:w.q.why,type:w.q.t,example:w.q.s.replace('___',w.q.opts[w.q.a])}));n=await upsertErrors(errs,kind==='Grammar'?'GRAM':'BLANK',kind)}
      const sk={Story:{reading:score},Blank:{vocabulary:score},Grammar:{structures:score}}[kind];
      await saveEval({name:`${kind} · ${Q.title||''} · ${today()}`.slice(0,150),theme:kind.toUpperCase(),type:kind,score,skills:sk,feedback:`${right}/${Q.qs.length}`})
    }catch(e){}
    box.innerHTML=`<div class="card">${pipSays(mood(score),score>=8?'Brilliant!':score>=6?'Nice work!':score>=4?'Good try, we will get there.':'Tricky one! Mistakes are how we learn.',84)}<div class="score">${f1(score)}<span class="muted" style="font-size:1.2rem">/10</span></div><p class="muted">${right} / ${Q.qs.length} correct${n?` · ${n} mistake(s) added to your notebook`:''}</p><div class="row"><button class="btn" data-go="quiz" data-f="${esc(S.route.f)}">Another one</button><button class="btn ghost" data-go="practice">Back to Practice</button></div></div>`};
  if(kind==='Blank'){ask();return}
  box.innerHTML=intro();
  const st=$('#stxt');if(st)st.onclick=()=>{const t=$('#stx');t.hidden=!t.hidden;st.textContent=t.hidden?'Show the text':'Hide the text'};
  $('#qstart').onclick=ask}

/* ---- Culture corner ---- */
async function getTip(force){
  const c=lsGet('me_culture',null);if(c&&c.date===today()&&!force)return c.data;
  const start=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);
  const topic=force?CUL[Math.floor(Math.random()*CUL.length)]:CUL[start%CUL.length];
  const j=await ai(`You are Pip, a warm English coach. Write a short culture tip for a French learner of English (B1+/B2) on: ${topic}. Neutral about UK, US and Canada, practical, no stereotypes. ${langRule()} Return ONLY JSON: {"title":"","tip":"3-4 short sentences","phrases":[{"en":"natural phrase to say","fr":"French meaning"}],"challenge":"a mini challenge she can do today"} with exactly 3 phrases.`,{json:true,cache:false,tier:'quick'});
  lsSet('me_culture',{date:today(),data:j});return j}
async function vCulture(app){
  app.innerHTML=`<button class="btn ghost sm" data-go="practice">← Practice</button><h1 class="mt">🌍 Culture corner</h1><div id="cl">${pipSays('think','Looking for today\'s tip…',72)}</div>`;
  const draw=async force=>{
    try{const j=await getTip(force);if(S.route.v!=='culture')return;
      $('#cl').innerHTML=`${pipSays('happy','Today in English-speaking life…',72)}<div class="card mt"><h2>${esc(j.title||'')}</h2><p>${esc(j.tip||'')}</p>
      <h3 style="font-size:1rem">3 phrases to say</h3>${(j.phrases||[]).slice(0,3).map(p=>`<div class="cphr"><div><b>${esc(p.en)}</b><div class="muted small">${esc(p.fr||'')}</div></div><div class="row"><button class="spk" data-act="psay" data-t="${esc(p.en)}" aria-label="Listen">🔊</button><button class="star" data-act="psave" data-en="${esc(p.en)}" data-fr="${esc(p.fr||'')}" data-note="Culture corner" data-q="" aria-label="Save">${saved(p.en)?'★':'☆'}</button></div></div>`).join('')}
      <div class="goal"><b>🎯 Mini challenge</b><p style="margin:4px 0 0">${esc(j.challenge||'')}</p></div><div class="row"><button class="btn ghost" id="ntip">Another tip</button></div></div>`;
      $('#ntip').onclick=async()=>{$('#ntip').innerHTML='<span class="spin"></span>';await draw(true)}
    }catch(e){$('#cl').innerHTML=`<div class="card"><p>${esc(e.message||'Could not load the tip.')}</p><button class="btn" id="rt">Try again</button></div>`;$('#rt').onclick=()=>vCulture(app)}};
  draw(false)}

/* ---- Settings: theme, language, backup, restore ---- */
function vSettings(app){
  app.innerHTML=`<h1>Settings</h1>${pipSays('happy','Your space, your rules.',72)}
  <div class="card mt"><h2>Look & language</h2><div class="setrow"><button class="btn ghost" id="sTh">Theme: ${{system:'auto',light:'light',dark:'dark'}[S.theme]}</button><button class="btn ghost" id="sLg">Explanations: ${S.lang==='fr'?'Français':'English'}</button></div></div>
  <div class="card mt"><h2>Your coach (free Gemini key)</h2><p class="muted small">Lessons, corrections and chats use Google's free Gemini. Create a key in 2 minutes at <b>aistudio.google.com/apikey</b> (sign in with Google, press “Create API key”), then paste it here. It stays on this phone only. On Google's free plan, what you send may be used to improve their products, so don't type private information into the exercises.</p>
  <input type="text" id="gKey" placeholder="Paste your Gemini key (starts with AIza…)" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(window.MEGemini.getKey())}"><div class="setrow mt"><button class="btn" id="gSave">Save and test</button><button class="btn ghost" id="gDel">Remove the key</button></div><div id="gMsg" class="muted small mt">${window.MEGemini.getKey()?'A key is saved on this phone.':'No key yet.'}</div></div>
  <div class="card mt"><h2>Backup</h2><p class="muted small">Everything (notebook, grades, lessons, words, phrasebook) lives on this phone. Make a backup from time to time: the share menu lets you choose Google Drive. The Gemini key is never in the backup.</p><div class="setrow"><button class="btn" id="sBk">Back up (choose Drive…)</button></div>
  <h3 style="font-size:1rem;margin-top:14px">Restore</h3><p class="muted small">Adds only what is missing. Nothing is deleted or overwritten.</p><input type="file" id="sFile" accept="application/json,.json"><div id="sMsg" class="muted small mt"></div></div>
  <div class="card mt"><h2>App</h2><p class="muted small">Version ${esc(window.ME_VERSION||'?')}. If a new version does not show up, refresh the app here.</p><div class="setrow"><button class="btn ghost" id="sRf">Refresh the app</button></div></div>
  <div class="card mt"><h2>Last voice recording</h2><p class="muted small" id="dg">${(d=>d?`At ${esc(d.at)}: ${d.sec} s recorded, sound level ${d.peak} (0 = silence), model ${esc(d.model||'-')}.<br>Gemini heard: “${esc(d.reply||'-')}”${d.error?`<br>Problem: ${esc(d.error)}`:''}`:'No recording yet. Use a 🎤 button, then come back here.')(window.MEDiag)}</p></div>`;
  $('#sTh').onclick=()=>{S.theme={system:'light',light:'dark',dark:'system'}[S.theme];lsSet('me_theme',S.theme);applyTheme();renderNav();vSettings(app)};
  $('#sLg').onclick=()=>{S.lang=S.lang==='fr'?'en':'fr';lsSet('me_lang',S.lang);renderNav();vSettings(app)};
  const gm=$('#gMsg');
  $('#gSave').onclick=async()=>{const k=$('#gKey').value.trim();if(!k){gm.textContent='Paste your key first.';return}
    const b=$('#gSave');b.disabled=true;gm.innerHTML='<span class="spin"></span> Testing your key…';
    try{const mdl=await window.MEGemini.test(k);gm.textContent='✓ Key saved, your coach is ready ('+mdl+').';S.cap.sample=await claude.use('sample');app.querySelector('.chip.warn')?.remove()}catch(e){gm.textContent=e.message||'This key did not work.'}b.disabled=false};
  $('#gDel').onclick=()=>{window.MEGemini.setKey('');$('#gKey').value='';gm.textContent='Key removed.'};
  $('#sBk').onclick=async()=>{const msg=$('#sMsg');try{const d=await MEStore.exportAll();const blob=new Blob([JSON.stringify(d)],{type:'application/json'});
    const dl=await claude.use('downloads');await dl.save({filename:`MyEnglish-backup-${today()}.json`,data:blob});msg.textContent='Backup ready.'}catch(e){if(e&&e.code==='declined')return;msg.textContent='Backup failed: '+(e.message||'error')}};
  $('#sFile').onchange=async ev=>{
    const f=ev.target.files[0];if(!f)return;const msg=$('#sMsg');
    try{const d=JSON.parse(await f.text());const n=await MEStore.importAll(d);await loadAll();render();vSettings(app);$('#sMsg').textContent=`Restored: ${n} item(s) added.`}
    catch(e){msg.textContent=e.message||'Could not read this file.'}};
  $('#sRf').onclick=async()=>{try{await Promise.all(['index.html','shim.js','pip-practice.js','pip-practice.css','sw.js','manifest.webmanifest'].map(f=>fetch(f,{cache:'reload'})));const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()))}catch(e){}location.reload()}}

/* ---- Click handling for the new actions ---- */
document.addEventListener('click',async ev=>{
  const a=ev.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
  if(act==='psay'||act==='pslow'){const t=a.dataset.t;if(!t)return;try{await (act==='pslow'?sayslow(t):pSay(t))}catch(e){toast('Playback unavailable right now.')}return}
  if(act==='pfr'){const m=a.closest('.msg');let l=m.querySelector('.frl');if(l)l.remove();else{l=document.createElement('span');l.className='frl';l.textContent=a.dataset.fr;const tp=m.querySelector('.tip');tp?m.insertBefore(l,tp):m.appendChild(l)}return}
  if(act==='pmic'){const d=S.cap.dictation;if(!d)return;const ta=document.getElementById(a.dataset.t);if(!ta)return;S.dictTarget=ta;try{a.classList.contains('on')?await d.stop():await d.start()}catch(e){if(e&&e.code==='not_granted')toast('Microphone refused: you can keep typing.')}return}
  if(act==='pchip'){const t=$('#aq');if(t){t.value=a.dataset.q;askPip(a.dataset.q)}return}
  if(act==='phist'){const h=lsGet('me_ask',[])[+a.dataset.i];if(h){$('#aq').value=h.q;$('#aout').innerHTML=ansCard(h.j,h.q)}return}
  if(act==='psave'){const ok=await savePhrase(a.dataset.en,a.dataset.fr,a.dataset.note,a.dataset.q);a.textContent=a.classList.contains('star')?'★':'★ Saved';if(ok)toast('Saved to your phrasebook');renderPhrases()}
});
document.getElementById('setBtn').onclick=()=>go('settings');

Object.assign(window,{pip,vAsk,vPractice,vScenario,vQuiz,vCulture,vSettings,pipHero,homeCards});
})();
