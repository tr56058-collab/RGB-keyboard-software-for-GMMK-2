const effects = new Map();
function registerEffect(name, render) {
  if (!name || effects.has(name) || typeof render !== 'function') throw Error('Invalid or duplicate effect: '+name);
  effects.set(name,render);
}
const rows=[
 'Esc 1 2 3 4 5 6 7 8 9 0 - = Backspace:2 Del',
 'Tab:1.5 Q W E R T Y U I O P [ ] \\:1.5 PgUp',
 'Caps:1.75 A S D F G H J K L ; \' Enter:2.25 PgDn',
 'Shift:2.25 Z X C V B N M , . / Shift:1.75 ↑ End',
 'Ctrl:1.25 Win:1.25 Alt:1.25 Space:6.25 Alt:1.25 Fn:1.25 ← ↓ →'
];
const codes={Esc:'Escape',Del:'Delete',PgUp:'PageUp',PgDn:'PageDown',Caps:'CapsLock',Win:'MetaLeft',
 '↑':'ArrowUp','↓':'ArrowDown','←':'ArrowLeft','→':'ArrowRight','-':'Minus','=':'Equal','[':'BracketLeft',']':'BracketRight','\\':'Backslash',';':'Semicolon',"'":'Quote',',':'Comma','.':'Period','/':'Slash'};
const keys=[];
rows.forEach((row,r)=>{
  let x=0;
  row.split(' ').forEach((entry,col)=>{
    let [label,width]=entry.split(':'), w=Number(width||1);
    let code=codes[label]||(/^[A-Z]$/.test(label)?'Key'+label:/^\d$/.test(label)?'Digit'+label:label);
    if(['Ctrl','Shift','Alt'].includes(label)) code=(label==='Ctrl'?'Control':label)+(col<=2?'Left':'Right');
    if(label==="←")x+=.5;
    keys.push({index:keys.length,label,code,row:r,col,x:x+w/2,y:r+.5,w});x+=w;
  });
  if(x!==16)throw Error('Incorrect row width '+r);
});
const palettes={
 'Spectrum':['21ffbb','14eaff','457aff','ad58ff','ff46c0','ff5849','ffce40','91ff47'],
 'Glacier':['047cfc','17e0ff','c8ffff','32ffc8'],
 'Sunset':['ff3444','ff983d','ffdf78','fd529d','9c3dff'],
 'Ultraviolet':['562aff','b953ff','ff6fdf','6574ff'],
 'Toxic green':['0dc85b','bbff26','16ffa0'],
 'White':['ffffff'],
 'Custom':['ff7040'],
 'Pink':['ff3899','ff77b5','ffc1da','ff95cb','ff42b7','f50987','be004e','fa175d']
};
function makeColor(list){
 const stops=list.map(hex=>hex.match(/../g).map(s=>parseInt(s,16)));
 return function color(phase,level=1){
   const u=(phase-Math.floor(phase))*stops.length,i=Math.floor(u)%stops.length;
   return stops[i].map((v,c)=>(v+(stops[(i+1)%stops.length][c]-v)*(u-Math.floor(u)))*Math.max(0,level));
 };
}
function sample(render,ctx,brightness=1){
 const rgb=render(ctx);
 if(!Array.isArray(rgb)||rgb.length!==3||!rgb.every(Number.isFinite))throw Error('Expected three finite RGB channels');
 return rgb.map(v=>Math.round(Math.min(255,Math.max(0,v))*brightness));
}


