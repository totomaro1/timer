
(()=>{
 const $=id=>document.getElementById(id),root=$('timer');
 let total=30,remaining=30,elapsed=0,interval=null,state='waiting',pausedFrom='running',deadline=0; root.style.setProperty('--paused-art',getComputedStyle(root).backgroundImage);
 const pad=n=>String(n).padStart(2,'0');
 function clock(n){return `${pad(Math.floor(n/3600))}:${pad(Math.floor(n%3600/60))}:${pad(n%60)}`;}
 function showDigits(value){
  const t=$('digitValue');
  if(t.dataset.value===value)return;
  t.dataset.value=value;
  t.replaceChildren(...Array.from(value,c=>{const cell=document.createElement('span');cell.className=c===':'?'colon-cell':'digit-cell';cell.textContent=c;return cell;}));
 }
 function render(){
  const over=state==='expired'||(state==='paused'&&pausedFrom==='expired');
  root.dataset.calmArt=String(over&&elapsed>=30);
  root.className=state==='paused'?(over?'expired paused':'running paused'):state;
  root.style.setProperty('--paused-art',getComputedStyle(root).backgroundImage);
  $('stateText').textContent=state==='waiting'?'대기 중':state==='paused'?'일시정지':over?'시간 초과!':'작동 중!';
  showDigits(clock(over?elapsed:remaining)); $('digits').setAttribute('aria-label',(over?'-':'')+clock(over?elapsed:remaining));
  root.style.setProperty('--progress',`${Math.max(0,remaining/total*100)}%`);
  $('startLabel').textContent=state==='waiting'?'▶ 시작':state==='paused'?'▶ 계속':'Ⅱ 일시정지'; $('startHit').setAttribute('aria-label',state==='waiting'?'시작':state==='paused'?'계속':'일시정지');
 }
 function toast(message){const t=$('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800);}
 function stop(){if(interval)clearInterval(interval);interval=null;}
 function tick(){const diff=deadline-Date.now(); if(diff>0){remaining=Math.ceil(diff/1000);state='running';}else{remaining=0;elapsed=Math.floor(-diff/1000);state='expired';}render();}
 function start(){stop();if(state==='paused'){deadline=Date.now()+(pausedFrom==='expired'?-elapsed:remaining)*1000;state=pausedFrom;}else{remaining=total;elapsed=0;deadline=Date.now()+total*1000;state='running';}render();interval=setInterval(tick,100);}
 function reset(){stop();state='waiting';start();}
 $('startHit').addEventListener('click',()=>{if(state==='running'||state==='expired'){tick();pausedFrom=state;stop();state='paused';render();}else start();});
 $('resetHit').addEventListener('click',reset);
 $('settingsHit').addEventListener('click',()=>$('settings').classList.toggle('open'));
 $('cancel').addEventListener('click',()=>$('settings').classList.remove('open'));
 $('apply').addEventListener('click',()=>{
  const h=Math.max(0,Math.min(99,Number($('hours').value)||0));
  const m=Math.max(0,Math.min(59,Number($('minutes').value)||0));
  const s=Math.max(0,Math.min(59,Number($('seconds').value)||0));
  const value=Math.floor(h)*3600+Math.floor(m)*60+Math.floor(s);
  if(value<1){toast('1초 이상 설정해 주세요.');return;}
  stop();total=value;remaining=value;elapsed=0;state='waiting';$('settings').classList.remove('open');render();
 });
 render();
})();
