(()=>{
 const canvas=document.getElementById('storm-background'), ctx=canvas.getContext('2d'), toggle=document.getElementById('background-motion');
 if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let w,h,points=[],bolts=[],raf=0,last=0,next=0;
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);points=Array.from({length:Math.min(95,Math.max(25,Math.floor(w*h/14500)))},()=>({x:rand(0,w),y:rand(0,h),vx:rand(-13,13),vy:rand(-10,10),r:rand(.7,2)}));bolts=[];}
 function bolt(t){let x=rand(w*.08,w*.92),y=-10;const path=[[x,y]];const end=rand(h*.35,h*.85);while(y<end){x+=rand(-42,42);y+=rand(16,42);path.push([x,y]);}const k=Math.floor(path.length*.4),branch=[path[k]];let [bx,by]=path[k];for(let i=0;i<5;i++){bx+=rand(12,34)*(k%2?1:-1);by+=rand(10,28);branch.push([bx,by]);}bolts.push({paths:[path,branch],born:t});}
 function draw(t){const dt=Math.min((t-last)/1000||0,.05);last=t;ctx.clearRect(0,0,w,h);for(const p of points){p.x=(p.x+p.vx*dt+w)%w;p.y=(p.y+p.vy*dt+h)%h;ctx.fillStyle='#80caff88';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<125){ctx.strokeStyle=`rgba(65,145,220,${.22*(1-d/125)})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}
 if(t>next){bolt(t);next=t+rand(4500,8500);}bolts=bolts.filter(b=>t-b.born<850);for(const b of bolts){const alpha=.8*Math.max(0,1-(t-b.born)/850);for(const path of b.paths){ctx.save();ctx.globalAlpha=alpha;ctx.shadowColor='#398cff';ctx.shadowBlur=18;ctx.strokeStyle='#74baff';ctx.lineWidth=3;ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#e4f4ff';ctx.lineWidth=1;ctx.stroke();ctx.restore();}}raf=requestAnimationFrame(draw);}
 function sync(){cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);bolts=[];if(toggle.checked&&!document.hidden){last=performance.now();next=last+1800;raf=requestAnimationFrame(draw);}}
 toggle.checked=!reduced.matches;toggle.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);addEventListener('resize',()=>{resize();sync();});resize();sync();
})();
