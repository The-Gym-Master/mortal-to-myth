'use strict';
{
/* Private for now. To open the app to everyone again: set LOCK to false (and bump V in sw.js).
   The questions in quiz.json are encrypted with the passcode, which is not stored anywhere in this repo. */
const LOCK=true;
if(window.top!==window.self){document.documentElement.innerHTML='';throw new Error('framed')}
const $=s=>document.querySelector(s),K='il1key';
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),en=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const get=()=>{try{return localStorage.getItem(K)}catch(e){return null}};
let box=null,locked=false;
const load=async()=>box||(box=await(await fetch('quiz.json')).json());
/* true: opened. false: wrong key */
async function open(raw){const b=await load();
 try{const k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
  window.QUIZ=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(b.iv)},k,un(b.data))));return true}catch(e){return false}}
function start(){locked=false;$('#lock').hidden=true;document.body.classList.remove('lk');const s=document.createElement('script');s.src='app.js';document.body.appendChild(s)}
function ask(m){locked=true;$('#lock').hidden=false;$('#lkM').textContent=m||'';watch()}
async function tryCode(){const c=$('#lkI').value.toUpperCase().replace(/[^A-Z0-9]/g,''),b=$('#lkB'),m=$('#lkM');
 if(!c){m.textContent='Type the passcode first.';return}
 b.disabled=true;m.textContent='Checking...';
 try{const x=await load(),p=await crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveBits']);
  const raw=await crypto.subtle.deriveBits({name:'PBKDF2',salt:un(x.salt),iterations:x.it,hash:'SHA-256'},p,256);
  if(await open(raw)){try{localStorage.setItem(K,en(raw))}catch(e){}$('#lkI').value='';start();return}
  m.textContent='That passcode is not right. Check it and try again.'}
 catch(e){box=null;m.textContent='Could not check the passcode. Connect to the internet and try again.'}
 b.disabled=false}
/* the lock screen takes new versions by itself, so opening the app up later reaches everyone */
let seen=false;
function watch(){if(seen||!('serviceWorker'in navigator)||location.protocol==='file:')return;seen=true;
 const had=!!navigator.serviceWorker.controller,go=w=>{if(locked&&had)w.postMessage('go')};let re=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&locked&&!re){re=true;location.reload()}});
 navigator.serviceWorker.register('sw.js').then(r=>{if(r.waiting)go(r.waiting);
  r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')go(w)})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&locked)r.update().catch(()=>{})})}).catch(()=>{})}
$('#lkB').onclick=tryCode;$('#lkI').addEventListener('keydown',e=>{if(e.key==='Enter')tryCode()});
(async()=>{const k=get();
 if(k){let r=null;try{r=await open(un(k))}catch(e){}
  if(r||!LOCK){start();return}
  ask(r===null?'The app could not finish loading. Connect to the internet and open it again.':'Please type the passcode again.');return}
 if(LOCK)ask();else start()})();
}
