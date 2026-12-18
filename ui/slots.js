let savedSlots=[], draft=[], historyStack=[], action='', drag=null, suppress=false, slotsReady=false, playing=-1;
const cells=Array.from({length:5},(_,i)=>{
 const el=document.createElement('button');
 el.className='slot';el.innerHTML='<b>0'+(i+1)+'</b><span>—</span>';
 el.onclick=()=>{
  if(action==='place')replace(i,preview());
  else if(action==='swap'){action=String(i);paint()}
  else if(action!=='')swap(Number(action),i);
  else{show(draft[i]);edited=true;version++;buttons();$('notice').textContent='Previewing slot '+(i+1)+' · Apply to try it'}
 };
 $('slots').append(el);return el;
});
function preview(){return [...values(),palettes.Custom[0]]}
function wire(s){
 const [m,p,b,r,hex]=s;
 return [m+p*32,b,r,...packed(hex)];
}
const same=(a,b)=>!!a&&!!b&&wire(a).join()==wire(b).join();
const dirty=()=>draft.some((s,i)=>!same(s,savedSlots[i]));
function loadSlots(state){
 slotsReady=state[6]>=3&&state.length===33;
 if(!slotsReady){paint();return}
 const next=Array.from({length:5},(_,i)=>{
  const [id,b,s,lo,hi]=state.slice(8+5*i);
  return [id&31,id>>5,b,s,unpack(lo+256*hi)];
 });
 if(!dirty()||pendingSave){draft=next.slice();historyStack=[];action=''}
 savedSlots=next;pendingSave=false;
 playing=state[7];
 if(!same(next[playing],[...state.slice(0,4),unpack(state[4]+256*state[5])]))playing=-1;
 paint();
}
function paint(){
 const changed=dirty();
 $('slotstate').textContent=!slotsReady?'Keyboard slots unavailable':action==='place'?'Choose destination':action==='swap'?'Choose first slot':action!==''?'Swap '+(+action+1)+' with…':changed?'Unsaved changes':'On keyboard';
 $('slotstate').classList.toggle('dirty',changed);
 $('place').textContent=action!==''?'Cancel':'Place preview';
 $('swap').hidden=action!=='';
 $('undo').hidden=!historyStack.length;
 $('revert').hidden=!changed;
 for(const id of ['place','swap','undo','revert'])$(id).disabled=!slotsReady||!!pending;
 cells.forEach((el,i)=>{
  const s=draft[i];
  el.disabled=!slotsReady||!!pending;
  if(!s)return;
  const [m,p,b,r,hex]=s,stops=p===6?[hex]:Object.values(palettes)[p];
  const colors=m===30?['333333']:m===2?[...palettes.Pink,palettes.Pink[0]]:m===10?['063a14','20ff60']:[5,18].includes(m)?[stops[0]]:stops;
  el.style.setProperty('--stripe',colors.length===1?'#'+colors[0]:'linear-gradient(90deg,'+colors.map(c=>'#'+c).join(',')+')');
  el.lastChild.textContent=names[m];
  el.title='Slot '+(i+1)+' · '+names[m]+' · '+(p===6?'#'+hex:Object.keys(palettes)[p])+' · '+Math.round(b/96*100)+'% · '+r/20+'×';
  el.setAttribute('aria-label',el.title);
  el.classList.toggle('changed',!same(s,savedSlots[i]));
  el.setAttribute('aria-pressed',action===String(i)||(!action&&playing===i&&same(s,savedSlots[i])));
 });
 $('save').disabled=!slotsReady||!connected||!!pending||!changed||(!pinkReady&&draft.some(s=>s[1]===7));
}
function commit(next,i,msg){
 historyStack.push(draft);if(historyStack.length>40)historyStack.shift();
 draft=next;action='';paint();$('notice').textContent=msg;
 const el=cells[i];el.classList.remove('settle');void el.offsetWidth;el.classList.add('settle');
}
function replace(i,s){const a=draft.slice();a[i]=s;commit(a,i,names[s[0]]+' → slot '+(i+1))}
function swap(i,j){
 if(i===j){action='';paint();return}
 const a=draft.slice();[a[i],a[j]]=[a[j],a[i]];
 commit(a,j,'Swapped slots '+(i+1)+' and '+(j+1));
}
$('place').onclick=()=>{action=action?'':'place';paint()};
$('swap').onclick=()=>{action='swap';paint()};
$('undo').onclick=()=>{draft=historyStack.pop();action='';paint();$('notice').textContent='Last change undone'};
$('revert').onclick=()=>{draft=savedSlots.slice();historyStack=[];action='';paint();$('notice').textContent='Restored keyboard slots'};
function stopDrag(drop=false){
 if(!drag)return;
 const {source,index,slot,ghost,target}=drag;drag=null;
 source.classList.remove('dragSource');ghost?.remove();
 cells.forEach(el=>el.classList.remove('target'));
 if(ghost){
  suppress=true;setTimeout(()=>suppress=false,0);
  if(drop&&target>=0&&!pending&&slotsReady){
   if(slot)swap(index,target);
   else{
    const stored=localStorage.getItem('preset:'+names[index]);
    replace(target,index===values()[0]?preview():stored?[...JSON.parse(stored).slice(0,4),JSON.parse(stored)[4]||palettes.Custom[0]]:[index,...preview().slice(1)]);
   }
  }
 }
}
document.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('pointerdown',e=>{
 const source=e.target.closest('.tile,.slot');
 if(!source||!e.isPrimary||e.button!==0||pending||!slotsReady)return;
 drag={source,index:[...source.parentElement.children].indexOf(source),slot:source.classList.contains('slot'),x:e.clientX,y:e.clientY,id:e.pointerId,target:-1};
});
document.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const d=drag;
 if(!d.ghost){
  if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;
  d.source.setPointerCapture(d.id);
  d.source.classList.add('dragSource');
  d.ghost=document.createElement('div');d.ghost.className='dragChip';document.body.append(d.ghost);
 }
 const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot');
 d.target=cells.indexOf(el);
 cells.forEach(c=>c.classList.toggle('target',c===el));
 d.ghost.textContent=d.target<0?(d.slot?'Move slot '+(d.index+1):names[d.index]):d.slot?'Swap '+(d.index+1)+' ↔ '+(d.target+1):'Replace '+(d.target+1)+' · '+names[d.index];
 d.ghost.style.left=Math.min(innerWidth-d.ghost.offsetWidth-8,e.clientX+14)+'px';d.ghost.style.top=e.clientY+18+'px';
});
document.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId)stopDrag(true)});
window.addEventListener('pointercancel',()=>stopDrag());
window.addEventListener('blur',()=>stopDrag());
window.addEventListener('keydown',e=>{if(e.key==='Escape'){stopDrag();action='';paint()}});
let pendingSave=false;


