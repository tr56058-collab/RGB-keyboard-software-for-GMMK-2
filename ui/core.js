(()=>{
 const {abs,max,min,sin,cos,floor,atan2}=Math,mod=(a,b)=>a%b;
 const list=["Glorious Mode","Wave #1","Wave #2","Spiraling Wave","Acid Mode","Breathing · CORE","Normally On","Ripple Graff","Pass Without Trace","Fast Run Without Trace","Matrix 2","Matrix 3","Rainbow","Heartbeat Sensor","Digital Times","Kamehemeha","Pingpong","Surmount","LED Off"];
 list.forEach((name,i)=>registerEffect(name,({key:{x,y,index},hits,t,color})=>{
 const mode=i+12,row=y-.5, seed=mod(floor(x)*37+17,97), r=abs(x-8)+abs(y-2.5), beat=mod(t,1.5),angle=atan2(y-2.5,x-8);
 let glow=0;
 if(mode>=19&&mode<=21)for(const h of hits){
 const hx=h.x,hy=h.y,age=t-h.time,d=abs(x-hx)+abs(y-hy);
 if(mode==19) glow=max(glow,max(0,1-abs(d-age*7)*1.6));
 else if(mode==20 && d==0) glow=max(glow,max(0,1-age*.8));
 else if(mode==21 && y==hy) glow=max(glow,max(0,1-abs(abs(x-hx)-age*14)*.7));
 }
 switch(mode){
 case 12:return color(x/18+y/20-t*.19,.72+.28*cos(x*.8-t*3));
 case 13:return color(x/16-t*.32,.55+.45*cos(x*.39-t*2));
 case 14:return color(y/5+t*.4,.6+.4*cos(y*1.26+t*2.5));
 case 15:return color(angle*.15915+r*.07-t*.3,.62+.38*cos(angle*2+r*.88-t*3.77));
 case 16:return color(sin(x*.64+t)+cos(y*.9-t*.7)+t*.15,.65+.35*sin(x*.7+y+t*2));
 case 17:return color(t/10,.5-.5*cos(t*2.5));
 case 18:return color(0,1);
 case 19:return color(x/16+t*.25,glow);
 case 20:return color(x/16+y/8,glow);
 case 21:return color(x/16+t*.2,glow);
 case 22:return color(seed/17+t*.12,max(0,1-mod(t*4+seed-y+8,8)*.36));
 case 23:return color(y/7+t*.17,max(0,1-mod(t*6+row*7-x+20,20)*.22));
 case 24:return color(x/16+y/28,1);
 case 25:return color(t/12,.04+.96*max(0,1-min(abs(beat-.18)*9,abs(beat-.46)*13)));
 case 26:return color(seed/11+floor(t*3)/10,mod(floor(t*3)+index*13,11)<4?1:.04);
 case 27:return color(x/20-t*.3,max(0,1-abs(x-mod(t*10,22)+3)*.23)*max(0,1-abs(y-2.5)*.38));
 case 28:return color(t/6,max(0,1-abs(x-abs(mod(t*8,32)-16))*.5));
 case 29:return color(r/10-t*.32,max(0,1-abs(r-mod(t*4,13)+2)*.5));
 case 30:return color(0,0);
 }
 }));
})();
