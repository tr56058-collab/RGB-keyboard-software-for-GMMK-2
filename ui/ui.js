const $=id=>document.getElementById(id);
const elements=[],byCode=new Map(keys.map(k=>[k.code,k]));
// The 65% F1-F12 row is accessed with Fn+1..0,-,=.
const fnLayerCodes=new Set([
 'Fn','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Minus','Equal'
]);
for(let r=0;r<5;r++){
 const row=document.createElement('div');row.className='row';$('board').append(row);
 for(const k of keys.filter(k=>k.row===r)){
   const key=document.createElement('div'),cap=document.createElement('span');
   if(k.code==='ArrowLeft')key.style.marginLeft='3.125%';
   key.className='key';key.style.setProperty('--w',k.w);key.title=k.code;
   cap.className='cap'+(k.label.length>1?' small':'')+(k.code==='Space'?' space':'');
   cap.textContent=k.code==='Space'?'':k.label;
   key.append(cap);row.append(key);elements.push(key);
   key.onpointerdown=e=>{e.preventDefault();key.setPointerCapture(e.pointerId);press(k,'p'+e.pointerId)};
   key.onlostpointercapture=e=>release('p'+e.pointerId);
 }
}
let t=0,hits=[],held=new Set(),inputs=new Map(),demo=false,paused=false,next=0,step=0;
let current='Wave',color,brightness,speed,last=performance.now();
function press(key,id){
 if(inputs.has(id))return;
 inputs.set(id,key.code);held.add(key.code);
 // Fn controls the preview without exciting reactive effects.
 if(key.code!=='Fn'){
  hits.push({...key,time:t});hits=hits.slice(-96);
 }
 elements[key.index].classList.add('down');
}
function release(id){
 const code=inputs.get(id);inputs.delete(id);
 if(code&&![...inputs.values()].includes(code)){
  held.delete(code);elements[byCode.get(code).index].classList.remove('down');
 }
}
function clearInput(){for(const id of inputs.keys())release(id)}
window.addEventListener('blur',clearInput);
window.addEventListener('keydown',e=>{
 if($('guide').open||e.target.matches('select,input,button')||e.repeat||(e.metaKey||e.ctrlKey||e.altKey)&&!e.code.match(/^(Meta|Control|Alt)/))return;
 const k=byCode.get(e.code);if(!k)return;
 if(!['Tab','Escape'].includes(e.code))e.preventDefault();
 press(k,e.code);
});
window.addEventListener('keyup',e=>release(e.code));
const sequence='ASDFJKLQWERTYUIOPZXCVBNMGGGH'.split('').map(l=>byCode.get('Key'+l));
function restart(){
 t=next=step=0;hits=[];
 for(const [id,code] of inputs)if(code!=='Fn')release(id);
 last=performance.now();
}
function transport(){
 $('play').innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path fill="currentColor" d="'+(paused?'M6 4L20 12 6 20Z':'M6 5h3v14H6zM15 5h3v14h-3z')+'"/></svg>';
 $('play').title=paused?'Resume':'Pause';$('play').setAttribute('aria-label',$('play').title);
 $('demo').classList.toggle('active',demo);$('demo').setAttribute('aria-pressed',demo);
 $('status').classList.toggle('paused',paused);
 $('status').textContent=(paused?'Paused':demo?'Demo':'Preview')+' · '+current;
}
$('demo').onclick=()=>{demo=!demo;paused=false;restart();transport()};
$('play').onclick=()=>{paused=!paused;transport()};
$('help').onclick=()=>{$('guide').showModal();clearInput()};
$('closeGuide').onclick=()=>$('guide').close();
document.addEventListener('click',e=>e.detail&&!e.target.closest('#favorites')&&e.target.closest('button')?.blur());
for(const name in palettes)$('palette').add(new Option(name,name));
function settings(){ window.updateTracks?.();
 brightness=$('brightness').value/96;speed=$('speed').value/100;
 $('bv').textContent=Math.round(brightness*100)+'%';$('sv').textContent=speed.toFixed(2)+'×';
 const colors=palettes[$('palette').value];color=makeColor(colors);
 syncColors();
}
for(const id of ['speed','brightness','palette']){
 $(id).oninput=settings;$(id).onchange=e=>{settings();e.target.blur()};
}
function choose(name){
 current=name;restart();transport();syncColors();
 for(const b of $('tiles').children){
   const on=b.textContent===name;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);
 }
}
$('reset').onclick=()=>{
 $('brightness').value=80;$('speed').value=100;$('palette').selectedIndex=0;
 demo=paused=false;settings();choose('Wave');
};
settings();
for(const [name,render] of effects){
 const button=document.createElement('button'),canvas=document.createElement('canvas');
 button.className='tile';button.append(canvas,name);button.onclick=()=>choose(name);$('tiles').append(button);
 canvas.width=300;canvas.height=96;
 const c=canvas.getContext('2d');c.fillStyle='#0b0d12';c.fillRect(0,0,300,96);
 const previewHits=[{...keys[31],time:1.3},{...keys[38],time:1.91},{...keys[24],time:1.9}];
 const previewColor=makeColor(Object.values(palettes)[[0,1,2,3,1,4][$('tiles').children.length-1]??0]);
 try{
  for(const key of keys){
   const rgb=sample(render,{key,keys,t:2,hits:previewHits,held:new Set(),color:previewColor});
   c.shadowColor=c.fillStyle='rgb('+rgb+')';c.shadowBlur=10;
   c.beginPath();c.roundRect((key.x-key.w/2)*18+8,key.row*18+5,18*key.w-4,13,3);c.fill();
  }
 }catch(error){button.title=error.message}
}
choose('Wave');
function frame(now){
 const dt=Math.min(.08,(now-last)/1000);last=now;
 if(!paused){
   t+=dt*speed;
   if(demo){
    if(t>=next){release('demo');press(sequence[step++%sequence.length],'demo');next+=.215}
    if(t>next-.1)release('demo');
   }
   while(hits.length&&t-hits[0].time>8)hits.shift();
 }
 try{
  const render=effects.get(current);
  for(const key of keys){
   const rgb=held.has('Fn')&&fnLayerCodes.has(key.code)
    ?[Math.round(255*brightness),0,0]
    :sample(render,{key,keys,t,hits,held,color},brightness);
   const css='rgb('+rgb+')',el=elements[key.index];
   if(el.lastRGB!==css){el.style.setProperty('--rgb',css);el.style.setProperty('--legend', Math.max(...rgb)<90?'#9699a7':'color-mix(in srgb,var(--rgb) 78%,white)');el.lastRGB=css}
  }
  $('info').textContent=held.has('Fn')?'F1–F12 preview · Fn + number row':(['Ripple','Heatmap','Ripple Graff','Pass Without Trace','Fast Run Without Trace'].includes(current)&&!demo?'':'Pause and demo typing affect the preview only');
 }catch(e){$('info').textContent=current+' error · '+e.message}
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);






