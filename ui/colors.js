// Keep the USB palette index as the source of truth for mouse, keyboard and readback.
const paletteSelect=document.getElementById('palette');
const paletteGroup=document.getElementById('color-choices');
const paletteChoices=Object.entries(palettes).map(([name,stops],index)=>{
 if(name==='Toxic green')return null; // Keep its USB index reserved for existing presets.
 const label=document.createElement('label');
 const radio=document.createElement('input');
 const chip=document.createElement('span');
 radio.type='radio';radio.name='lighting-palette';radio.value=name;
 radio.addEventListener('change',()=>{
  if(!radio.checked||paletteSelect.disabled)return;
  paletteSelect.selectedIndex=index;
  paletteSelect.dispatchEvent(new Event('input',{bubbles:true}));
 });
 // makeColor interpolates back to the initial stop before the next cycle.
 const cycle=[...stops,stops[0]].map(hex=>'#'+hex).join(',');
 chip.style.setProperty('--cycle','linear-gradient(90deg,'+cycle+')');
 chip.style.setProperty('--first','#'+stops[0]);
 chip.textContent=name;
 label.title=name+' · '+stops.map(hex=>'#'+hex.toUpperCase()).join(' ');
 label.append(radio,chip);
 paletteGroup.append(label);
 return radio;
});
const customTools=document.createElement('span');
customTools.id='custom-tools';
customTools.innerHTML='<label for="custom-color">Custom</label><input id="custom-color" type="color" aria-label="Choose custom color"><input id="custom-hex" type="text" aria-label="Custom hex color" maxlength="7" spellcheck="false" autocomplete="off" title="Enter six hex digits, e.g. #FF7040">';
document.getElementById('palette-value').after(customTools);
const colorWell=document.getElementById('custom-color');
const hexField=document.getElementById('custom-hex');
function setCustom(hex){
 if(typeof hex!=='string'||!/^#?[0-9a-f]{6}$/i.test(hex))return false;
 const value=hex.replace('#','').toLowerCase();
 palettes.Custom[0]=value;
 const label=paletteChoices[6].parentElement;
 label.title='Custom · #'+value.toUpperCase();
 label.lastElementChild.style.setProperty('--first','#'+value);
 label.lastElementChild.style.setProperty('--cycle','#'+value);
 if(colorWell.value!=='#'+value)colorWell.value='#'+value;
 hexField.value='#'+value.toUpperCase();
 return true;
}
setCustom(palettes.Custom[0]);
function editColor(e){
 if(paletteSelect.disabled||current==='LED Off'||!setCustom(e.target.value))return;
 paletteSelect.selectedIndex=6;
 paletteSelect.dispatchEvent(new Event('input',{bubbles:true}));
}
colorWell.addEventListener('input',editColor);
hexField.addEventListener('input',editColor);
hexField.addEventListener('focus',()=>hexField.select());
hexField.addEventListener('blur',()=>setCustom(palettes.Custom[0]));
hexField.addEventListener('keydown',e=>{
 if(e.key==='Enter'||e.key==='Escape')hexField.blur();
});
function syncColors(){
 const fixed=paletteSelect.disabled||current==='LED Off';
 colorWell.disabled=hexField.disabled=fixed;
 paletteGroup.classList.toggle('single-color',['Solid','Normally On'].includes(current));
 paletteGroup.setAttribute('aria-disabled',String(fixed));
 paletteChoices.forEach((choice,index)=>{
  if(!choice)return;
  choice.disabled=fixed;
  choice.checked=!fixed&&paletteSelect.selectedIndex===index;
 });
 const status=document.getElementById('palette-value');
 const value=fixed?'Fixed colors':paletteSelect.value;
 if(status.textContent!==value)status.textContent=value;
}
new MutationObserver(syncColors).observe(paletteSelect,{attributes:true,attributeFilter:['disabled']});
