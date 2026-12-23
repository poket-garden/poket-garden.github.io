const viewer=document.querySelector('#image-viewer');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{const image=viewer.querySelector('img');image.src=button.dataset.image;image.alt=button.querySelector('img').alt;viewer.showModal()}));
viewer.querySelector('button').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});

// Show the visitor's own platform first; the other one stays right beside it.
if(/Windows/.test(navigator.userAgent))document.documentElement.dataset.os='windows';

const guide=document.querySelector('#install-guide');
if(guide){const retry=guide.querySelector('.guide-retry');document.querySelectorAll('a.download[data-platform="mac"][href*="/releases/download/"]').forEach(link=>link.addEventListener('click',()=>{retry.href=link.href;if(!guide.open){guide.showModal();guide.scrollTop=0}}));guide.querySelector('.guide-close').addEventListener('click',()=>guide.close());guide.addEventListener('click',event=>{if(event.target!==guide)return;const r=guide.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)guide.close()})}

function setupLanguageMenu(){
 const host=document.querySelector('.locale-control'),select=host.querySelector('select');
 if(!select)return;
 host.querySelector('[data-language-slot]').hidden=true;
 const trigger=document.createElement('button'),list=document.createElement('div');
 trigger.type='button';
 trigger.append(host.querySelector('svg'));
 list.id='language-options';
 list.hidden=true;
 trigger.setAttribute('aria-controls',list.id);
 trigger.setAttribute('aria-expanded','false');
 host.append(trigger,list);
 function closeMenu(){list.hidden=true;trigger.setAttribute('aria-expanded','false')}
 const choices=Array.from(select.options,option=>{
  const b=document.createElement('button');
  b.type='button';b.lang=option.value==='auto'?'':option.value;
  b.addEventListener('click',()=>{
   closeMenu();select.value=option.value;
   select.dispatchEvent(new Event('change',{bubbles:true}));trigger.focus({preventScroll:true});
  });
  list.append(b);return b;
 });
 function syncMenu(){
  trigger.setAttribute('aria-label',select.getAttribute('aria-label')+' · '+select.selectedOptions[0].textContent);
  choices.forEach((b,i)=>{b.textContent=select.options[i].textContent;b.setAttribute('aria-pressed',String(i===select.selectedIndex))});
 }
 syncMenu();window.addEventListener('gardenlanguagechange',syncMenu);
 function openMenu(){
  list.hidden=false;trigger.setAttribute('aria-expanded','true');
  list.style.left='0px';
  const r=list.getBoundingClientRect();
  list.style.left=Math.min(0,document.documentElement.clientWidth-12-r.right)+'px';
  choices[select.selectedIndex].focus({preventScroll:true});
 }
 trigger.onclick=()=>list.hidden?openMenu():closeMenu();
 host.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeMenu();trigger.focus();return}
  if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  e.preventDefault();if(list.hidden)return openMenu();
  const n=choices.length,i=choices.indexOf(document.activeElement);
  choices[e.key==='Home'?0:e.key==='End'?n-1:(i+n+(e.key==='ArrowUp'?-1:1))%n].focus();
 });
 document.addEventListener('pointerdown',e=>{if(!host.contains(e.target))closeMenu()});
 document.addEventListener('focusin',e=>{if(!host.contains(e.target))closeMenu()});
 window.addEventListener('resize',closeMenu);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setupLanguageMenu);
else setupLanguageMenu();

const film=document.querySelector('.preview-film video');
if(film){
 const frame=document.createElement('div');frame.className='film-frame';film.before(frame);frame.append(film);
 frame.insertAdjacentHTML('beforeend','<div class="film-bar"><button type="button" class="film-play"></button><input type="range" min="0" max="100" value="0" step=".1"><time>0:00</time><button type="button" class="film-full"></button></div>');
 const [play,full]=frame.querySelectorAll('button'),seek=frame.querySelector('input');
 const words={ko:['재생','일시정지','재생 위치','전체 화면','전체 화면 종료'],en:['Play','Pause','Seek','Full screen','Exit full screen'],ja:['再生','一時停止','再生位置','全画面','全画面を終了'],'zh-Hans':['播放','暂停','播放进度','全屏','退出全屏']};
 function updateFilm(){
  const t=words[document.documentElement.lang]||words.en;
  play.setAttribute('aria-label',t[film.paused?0:1]);play.classList.toggle('playing',!film.paused);
  seek.setAttribute('aria-label',t[2]);full.setAttribute('aria-label',t[document.fullscreenElement||frame.classList.contains('expanded')?4:3]);
  seek.disabled=!film.duration;seek.value=film.duration?film.currentTime/film.duration*100:0;
  seek.style.setProperty('--played',seek.value+'%');
  frame.querySelector('time').textContent=Math.floor(film.currentTime/60)+':'+String(Math.floor(film.currentTime%60)).padStart(2,'0');
 }
 play.onclick=film.onclick=()=>film.paused?film.play().catch(()=>{film.controls=true;frame.querySelector('.film-bar').hidden=true}):film.pause();
 seek.oninput=()=>film.currentTime=film.duration*seek.value/100;
 function collapseFilm(){frame.classList.remove('expanded');updateFilm()}
 full.onclick=async()=>{
  if(frame.classList.contains('expanded'))return collapseFilm();
  if(document.fullscreenElement)return document.exitFullscreen();
  try{await frame.requestFullscreen()}
  catch{frame.classList.add('expanded');updateFilm()}
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&frame.classList.contains('expanded'))collapseFilm()});
 for(const event of ['play','pause','timeupdate','loadedmetadata'])film.addEventListener(event,updateFilm);
 document.addEventListener('fullscreenchange',updateFilm);window.addEventListener('gardenlanguagechange',updateFilm);
 film.controls=false;film.preload='metadata';updateFilm();
}
