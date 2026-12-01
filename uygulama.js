(function(){
'use strict';
const A=AYARLAR, start=document.getElementById('firstStart'), off=document.getElementById('screenOff'), notification=document.getElementById('notification');
document.getElementById('appName').textContent=A.uygulamaAdi;
document.getElementById('notificationHeading').textContent=A.baslik;
document.getElementById('notificationBody').textContent=A.mesaj;
if(!A.baslik) document.getElementById('notificationHeading').hidden=true;
let active=false, timer=null, audio=null;
function prepareAudio(){if(!audio&&A.ses){try{audio=new(window.AudioContext||window.webkitAudioContext)();}catch(_){}}}
function tone(){if(A.titresim&&navigator.vibrate)navigator.vibrate([130,65,150]);if(!audio)return;try{audio.resume();[[0,880],[.13,1174]].forEach(([delay,hz])=>{const osc=audio.createOscillator(),gain=audio.createGain(),startAt=audio.currentTime+delay;osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,startAt);gain.gain.exponentialRampToValueAtTime(.12,startAt+.02);gain.gain.exponentialRampToValueAtTime(.0001,startAt+.23);osc.connect(gain).connect(audio.destination);osc.start(startAt);osc.stop(startAt+.25)});}catch(_){}}
function show(){if(active)return;active=true;clearTimeout(timer);off.classList.add('awake');window.setTimeout(()=>{notification.classList.add('visible');tone()},230)}
function reset(){clearTimeout(timer);notification.classList.remove('visible');active=false;off.classList.remove('awake');if(A.otomatikBildirimSaniye>0)timer=setTimeout(show,A.otomatikBildirimSaniye*1000)}
start.addEventListener('click',()=>{prepareAudio();if(document.documentElement.requestFullscreen){document.documentElement.requestFullscreen().catch(()=>{});}start.classList.add('hidden');reset();});
off.addEventListener('click',show);
notification.addEventListener('click',reset);
document.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!start.classList.contains('hidden'))start.click();else if(active)reset();else show();}});
})();
