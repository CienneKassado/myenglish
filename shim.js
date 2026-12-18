/* MyEnglish — couche "téléphone" : remplace Claude / Notion / Drive par des services gratuits locaux.
   - claude.use('sample')    -> Gemini (clé gratuite de l'utilisatrice, gardée sur le téléphone)
   - claude.use('mcp')       -> stockage local (IndexedDB) qui imite les bases Notion
   - claude.use('tts')       -> voix du téléphone (speechSynthesis)
   - claude.use('dictation') -> micro (Web Speech API de Chrome)
   - claude.use('downloads') -> partage / téléchargement de fichiers */
'use strict';
(function(){
const KEY_K='me_gemini_key',MODELS_K='me_gemini_models';
const lg=(k,f)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}};
const ls=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- Stockage local (IndexedDB) ---------- */
let dbp=null;
function db(){
  if(dbp)return dbp;
  dbp=new Promise((res,rej)=>{
    const r=indexedDB.open('myenglish',1);
    r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('rows')){const s=d.createObjectStore('rows',{keyPath:'id'});s.createIndex('ds','ds')}};
    r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
  return dbp}
const tx=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const t=d.transaction('rows',mode),s=t.objectStore('rows');let out;const q=fn(s);if(q){q.onsuccess=()=>{out=q.result}}t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})};
const allRows=()=>tx('readonly',s=>s.getAll());
const getRow=id=>tx('readonly',s=>s.get(id));
const putRow=row=>tx('readwrite',s=>s.put(row));
const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,10));
const dsOf=u=>String(u||'').replace('collection://','');

const store={
  async query(ds){const k=dsOf(ds);return (await allRows()).filter(r=>r.ds===k).sort((a,b)=>a.created.localeCompare(b.created)).map(r=>({url:'local:'+r.id,createdTime:r.created,...r.props}))},
  async create(ds,props,content){const id=uid();await putRow({id,ds:dsOf(ds),created:new Date().toISOString(),props:props||{},content:content||''});return {url:'local:'+id}},
  async update(page,props){const id=String(page).replace('local:','');const r=await getRow(id);if(!r)throw new Error('Item not found');r.props={...r.props,...props};await putRow(r);return true},
  async fetch(page){const id=String(page).replace('local:','');const r=await getRow(id);if(!r)throw new Error('Item not found');return r.content||''},
  async exportAll(){return {app:'MyEnglish',v:2,at:new Date().toISOString(),rows:await allRows(),ask:lg('me_ask',[]),lang:lg('me_lang','fr'),theme:lg('me_theme','system')}},
  async importAll(d){
    if(!d||d.app!=='MyEnglish'||!Array.isArray(d.rows))throw new Error('This is not a MyEnglish backup.');
    const have=new Set((await allRows()).map(r=>r.id));let n=0;
    for(const r of d.rows){if(!r||!r.id||!r.ds||have.has(r.id))continue;await putRow({id:String(r.id),ds:String(r.ds),created:String(r.created||new Date().toISOString()),props:r.props||{},content:String(r.content||'')});n++}
    if(Array.isArray(d.ask)&&!lg('me_ask',[]).length)ls('me_ask',d.ask.slice(0,12));
    return n},
  async wipe(){await tx('readwrite',s=>s.clear())}
};

const mcp={async callTool(server,tool,a){
  if(server==='Notion'){
    if(tool==='notion-query-data-sources')return {payload:{results:await store.query(a.data.data_source_urls[0])}};
    if(tool==='notion-create-pages'){const p=a.pages[0],r=await store.create(a.parent.data_source_id,p.properties,p.content);return {payload:{pages:[r]}}}
    if(tool==='notion-update-page'){await store.update(a.page_id,a.properties);return {payload:{ok:true}}}
    if(tool==='notion-fetch'){const t=await store.fetch(a.id);return {payload:{text:'<content>\n'+t+'\n</content>'}}}
  }
  throw new Error('Not available in the app: '+server+' / '+tool)}};

/* ---------- Gemini ---------- */
const API='https://generativelanguage.googleapis.com/v1beta';
const getKey=()=>{try{return (localStorage.getItem(KEY_K)||'').trim()}catch(e){return ''}};
const setKey=k=>{try{k?localStorage.setItem(KEY_K,k.trim()):localStorage.removeItem(KEY_K);localStorage.removeItem(MODELS_K)}catch(e){}};
function verOf(n){const m=n.match(/gemini-(\d+(?:\.\d+)?)/);return m?parseFloat(m[1]):0}
async function discoverModels(key){
  const r=await fetch(`${API}/models?pageSize=200&key=${encodeURIComponent(key)}`);
  if(r.status===400||r.status===403)throw new Error('This Gemini key is not accepted. Check that you copied it fully.');
  if(!r.ok)throw new Error('Could not reach Gemini ('+r.status+').');
  const j=await r.json();
  const ok=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace('models/',''))
    .filter(n=>/^gemini-[\d.]+-flash(-lite)?$/.test(n));
  const by=re=>ok.filter(n=>re.test(n)).sort((a,b)=>verOf(b)-verOf(a));
  const flash=by(/-flash$/),lite=by(/-flash-lite$/);
  if(!flash.length&&!lite.length)throw new Error('No Gemini model available for this key.');
  const out={default:[...flash,...lite],quick:[...lite,...flash]};ls(MODELS_K,out);return out}
async function models(key){return lg(MODELS_K,null)||await discoverModels(key)}
function nice(status,body){
  if(status===400&&/API key/i.test(body))return 'Invalid Gemini key. Open Settings and paste it again.';
  if(status===403)return 'This Gemini key is refused. Check it in Settings.';
  if(status===429)return 'Free Gemini quota reached for now. Wait a minute (or until tomorrow if it is the daily limit) and try again.';
  if(status>=500)return 'Gemini is busy right now. Try again in a moment.';
  return 'Gemini error ('+status+').'}
async function sample(prompt,o={}){
  const key=getKey();
  if(!key)throw new Error('Add your free Gemini key in Settings (⚙) to use lessons and corrections.');
  const tier=o.modelTier==='quick'?'quick':'default';
  const ml=(await models(key))[tier];let lastErr=null;
  for(const m of ml){
    try{
      const r=await fetch(`${API}/models/${m}:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{role:'user',parts:[{text:String(prompt)}]}],generationConfig:{temperature:.7}})});
      if(!r.ok){const b=await r.text();
        if(r.status===404||(r.status===429&&/limit:\s*0/.test(b))){lastErr=new Error(nice(r.status,b));continue}
        throw new Error(nice(r.status,b))}
      const rd=r.body.getReader(),dec=new TextDecoder();let buf='',text='';
      for(;;){const {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});
        let i;while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);
          if(!line.startsWith('data:'))continue;const d=line.slice(5).trim();if(!d||d==='[DONE]')continue;
          try{const j=JSON.parse(d);const t=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');if(t){text+=t;if(o.onText)try{o.onText({text})}catch(e){}}}catch(e){}}}
      if(!text.trim())throw new Error('Empty answer from Gemini, please try again.');
      return {text}
    }catch(e){if(e instanceof TypeError)throw new Error('No internet connection: the coach needs the network.');throw e}}
  throw lastErr||new Error('No Gemini model available.')}
sample.test=async key=>{const old=getKey();setKey(key);try{const out=await sample('Reply with the single word OK.',{modelTier:'quick'});return out.text}catch(e){setKey(old);throw e}};

/* ---------- Voix ---------- */
const tts={async speak(t,o={}){
  if(!('speechSynthesis' in window))throw new Error('no tts');
  const parts=Array.isArray(t)?t:[{text:t,language:o.language}];
  const fr=typeof S!=='undefined'&&S.lang==='fr';
  speechSynthesis.cancel();
  for(const p of parts){
    const txt=typeof p==='string'?p:p.text;if(!txt)continue;
    const lang=(typeof p==='object'&&p.language)||o.language;
    await new Promise(res=>{const u=new SpeechSynthesisUtterance(txt);u.lang=lang==='en'?'en-US':(lang?lang:(fr?'fr-FR':'en-US'));u.rate=o.rate||1;u.onend=res;u.onerror=res;speechSynthesis.speak(u)})}}};

/* ---------- Micro (dictée) ---------- */
function makeDictation(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
  let rec=null,want=false,cbF=()=>{},cbP=()=>{},cbS=()=>{};
  const state=s=>{try{cbS({state:s})}catch(e){}};
  function spawn(){
    rec=new SR();rec.lang='en-US';rec.continuous=false;rec.interimResults=true;
    rec.onresult=ev=>{for(let i=ev.resultIndex;i<ev.results.length;i++){const r=ev.results[i],t=r[0].transcript;if(r.isFinal)cbF({text:t});else cbP({text:t})}};
    rec.onend=()=>{if(want){try{spawn();rec.start()}catch(e){want=false;state('idle')}}else state('idle')};
    rec.onerror=()=>{};return rec}
  return {
    onFinal:f=>{cbF=f},onPartial:f=>{cbP=f},onState:f=>{cbS=f},
    start(){return new Promise((res,rej)=>{
      want=true;const r=spawn();let started=false;
      r.onstart=()=>{started=true;state('listening');res()};
      const prev=r.onerror;r.onerror=ev=>{if(ev.error==='not-allowed'||ev.error==='service-not-allowed'){want=false;state('idle');if(!started)rej({code:'not_granted'})}};
      try{r.start()}catch(e){want=false;rej(e)}})},
    async stop(){want=false;try{rec&&rec.stop()}catch(e){}state('idle')}}}

/* ---------- Fichiers (partage vers Drive ou téléchargement) ---------- */
const downloads={async save({filename,data}){
  const blob=data instanceof Blob?data:new Blob([data]);
  try{const f=new File([blob],filename,{type:blob.type});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:filename});return}}
  catch(e){if(e&&e.name==='AbortError'){const x=new Error('declined');x.code='declined';throw x}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}};

let dict;
window.claude={async use(name){
  if(name==='sample')return sample;
  if(name==='mcp')return mcp;
  if(name==='tts')return ('speechSynthesis' in window)?tts:null;
  if(name==='dictation'){if(dict===undefined)dict=makeDictation();return dict}
  if(name==='downloads')return downloads;
  return null}};
window.MEStore=store;
window.MEGemini={getKey,setKey,test:sample.test,models:()=>lg(MODELS_K,null)};

/* Garder les données sur le téléphone (pas d'effacement automatique) */
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* Appli installable : service worker */
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
})();
