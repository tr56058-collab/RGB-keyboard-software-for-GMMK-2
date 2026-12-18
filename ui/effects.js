// Append new effects here. See AGENTS.md for the callback contract.
registerEffect('Wave', ({key:k,t,color}) =>
  color(k.x/21 + k.y/32 - t/13));

registerEffect('Ripple', ({key:k,t,hits,color}) => {
  let light=.06, hue=k.x/20;
  for(const h of hits){
    const age=t-h.time, d=Math.hypot(k.x-h.x,k.y-h.y);
    const ring=Math.exp(-((d-age*6)**2)/1.8)*(1-age/3);
    if(ring>light){light=ring;hue=d/12+h.x/22;}
  }
  return color(hue,light);
});

registerEffect('Heatmap', ({key:k,hits,t}) => {
  let heat=0;
  for(const h of hits)heat+=Math.exp(-(t-h.time)/1.5-1.15*Math.hypot(k.x-h.x,k.y-h.y));
  const amount=Math.min(1,heat/1.6), light=[255,222,235], dark=[139,20,69];
  return light.map((v,i)=>v+(dark[i]-v)*amount);
});

registerEffect('Breathing', ({key:k,t,color}) =>
  color(k.x/22+t/16, .15+.85*(.5+.5*Math.cos(t*2))));

registerEffect('Starlight', ({key:k,t,color}) => {
  const n=k.index*137.51;
  return color(n/19+t/25,.055+.945*(.5+.5*Math.sin(n+t*(1.5+Math.cos(n))))**6);
});

registerEffect('Solid', ({color})=>color(0));

registerEffect('Aurora', ({key:k,t,color}) => {
  const band=k.x/6.4 + .34*Math.sin(k.y*1.45-t*.42) - t/18;
  const glow=.58+.42*(.5+.5*Math.sin(k.x*.7+k.y*1.8-t*.9));
  return color(band,glow);
});

registerEffect('Typing Comet', ({key:k,t,hits,held,color}) => {
  let level=.025, phase=k.x/16;
  for(const h of hits){
    const age=t-h.time;
    if(age<0||age>2.4)continue;
    const headX=h.x+age*5.2, dx=k.x-headX, dy=k.y-h.y;
    const trail=Math.exp(-(dx*dx/2.5+dy*dy/1.2))*Math.max(0,1-age/2.4);
    if(trail>level){level=trail;phase=h.x/16+age/5;}
  }
  return held.has(k.code)?[255,255,255]:color(phase,level);
});

registerEffect('Reactive Bloom', ({key:k,hits,t,held,color}) => {
  let glow=0, phase=k.x/16;
  for(const h of hits){
    const age=t-h.time;
    if(age<0||age>3.2)continue;
    const d=Math.hypot(k.x-h.x,k.y-h.y);
    const bloom=Math.exp(-d*d/3.2-age/1.1);
    if(bloom>glow){glow=bloom;phase=h.x/18+age/8;}
  }
  return held.has(k.code)?[255,255,255]:color(phase,.025+.975*glow);
});

registerEffect('Typing Patina', ({key:k,t,hits,color,held}) => {
  let heat=0;
  for(const h of hits){
    const age=t-h.time;
    if(age<0||age>8)continue;
    const d=Math.hypot(k.x-h.x,k.y-h.y);
    heat+=Math.exp(-age/4.2-d*d/3.2);
  }
  const stain=1-Math.exp(-heat*.75);
  return held.has(k.code)?[255,255,255]:color(k.x/19+k.y/31,.10+.90*stain);
});

registerEffect('Digital Rain', ({key:k,t}) => {
  const column=Math.floor(k.x), phase=((column*37+17)%97)/97*8.2;
  let level=.015;
  for(let stream=0;stream<2;stream++){
    const headY=(t*1.35+phase+stream*4.1)%8.2-1.6, behind=headY-k.y;
    if(behind>=-.28&&behind<2.2){
      const glow=behind<0?1:Math.exp(-behind*1.45);
      level=Math.max(level,.15+.85*glow);
    }
  }
  return [2*level,255*level,35*level];
});

registerEffect('Patina + Digital Rain', ({key,t,hits,color,held}) => {
  const base=effects.get('Typing Patina')({key,t,hits,color,held});
  const rain=effects.get('Digital Rain')({key,t});
  return base.map((channel,i)=>255-(255-channel)*(255-rain[i])/255);
});
