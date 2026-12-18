const bridge=window.chrome?.webview, names=[...effects.keys()];
let pending=0, connected=false, edited=false, onboard='',version=0,sent=0;
const values=()=>[names.indexOf(current),$('palette').selectedIndex,Number($('brightness').value),$('speed').value/5];
let pinkReady=false,modern=false;
function bank(core){
 $('core-bank').setAttribute('aria-pressed',core);
 $('prism-bank').setAttribute('aria-pressed',!core);
 [...$('tiles').children].forEach((tile,i)=>tile.hidden=(i>=12)!==core);
 $('tiles').scrollTop=0;
}
$('prism-bank').onclick=()=>bank(false);
$('core-bank').onclick=()=>bank(true);
bank(false);
function packed(hex=palettes.Custom[0]){
 const n=parseInt(hex,16);
 const v=(Math.round((n>>16)*31/255)<<11)|(Math.round(((n>>8)&255)*63/255)<<5)|Math.round((n&255)*31/255);
 return [v&255,v>>8];
}
function unpack(v){
 return [((v>>11)*255/31),((v>>5)&63)*255/63,(v&31)*255/31].map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
}
function unsupported(){return (!pinkReady&&values()[1]===7)||!modern&&(values()[0]>=12||values()[1]===6)}
function show([m,p,b,s,hex]){
 if(hex)setCustom(hex);
 if($('tiles').children[m].hidden)bank(m>=12);
 $('palette').selectedIndex=p;
 $('brightness').value=Math.round(b/8)*8;
 $('speed').value=s*5;
 settings();choose(names[m]);
 $('palette').disabled=[2,10,30].includes(m);
 $('palette').title=$('palette').disabled?'This effect uses fixed colors':'';syncColors();
}
function buttons(){paint();
 for(const id of ['read','apply'])$(id).disabled=!!pending||!bridge||(id!=='read'&&(!connected||unsupported()));
}
function remember(){
 edited=true;version++;
 localStorage.setItem('preset:'+current,JSON.stringify([...values(),palettes.Custom[0]]));
 $('notice').textContent=unsupported()?'Preview only · Needs updated firmware':'Preview saved on this PC';buttons();
}
for(const id of ['speed','brightness','palette'])$(id).addEventListener('input',remember);
for(const [m,tile] of [...$('tiles').children].entries())tile.onclick=()=>{
 const saved=localStorage.getItem('preset:'+names[m]);
 show(saved?JSON.parse(saved):[m,...values().slice(1)]);
 remember();
};
$('reset').onclick=()=>{show([values()[0],0,80,20]);remember()};
function request(cmd,manual=false){
 if(!bridge||pending)return;
 if(manual)edited=false;
 pendingSave=cmd===5;pending=cmd;sent=version;buttons();
 if(cmd!==1||manual)$('notice').textContent=cmd===1?'Reading…':cmd===2?'Applying…':'Saving…';
 bridge.postMessage(cmd===1?'1':cmd===5?[5,...draft.flatMap(wire)].join(','):[cmd,...values(),...packed()].join(','));
}
$('read').onclick=()=>request(1,true);
$('apply').onclick=()=>request(2);
$('save').onclick=()=>request(5);
bridge?.addEventListener('message',e=>{
 const cmd=pending;if(!cmd)return;
 pending=0;
 connected=e.data.startsWith('OK,');
 buttons();
 if(!connected){
  $('device').textContent=e.data;
  $('notice').textContent='Preview available · Retrying USB';
  return;
 }
 const state=e.data.split(',').slice(1).map(Number);
 pinkReady=state[6]>=4;modern=state[6]>=2;loadSlots(state);
 onboard=names[state[0]];
 $('device').textContent='Keyboard · '+onboard;
 buttons();if(sent!==version)return;
 if(cmd===5||(cmd===1&&!edited)){
  show([...state.slice(0,4),state[1]===6?unpack(state[4]+256*state[5]):null]);
  const tile=$('tiles').children[state[0]];
  if(tile.offsetTop>$('tiles').clientHeight)$('tiles').scrollTop=tile.getBoundingClientRect().top-$('tiles').getBoundingClientRect().top+$('tiles').scrollTop-3;
 }
 buttons();
 if(cmd===2)remember();
 $('notice').textContent=cmd===5?'Five slots verified · Slot 1 active':cmd===2?'Applied until power off':unsupported()?'Preview only · Needs updated firmware':edited?'Preview ready':'Read from keyboard';
});
buttons();request(1);
setInterval(()=>{if(!connected)request(1)},3000);




