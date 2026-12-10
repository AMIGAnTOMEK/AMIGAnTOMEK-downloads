"use strict";
(()=>{
 const canvas=document.getElementById("boing-ball");
 if(!canvas)return;
 const ctx=canvas.getContext("2d",{alpha:true});
 if(!ctx)return;
 const ball=canvas.parentElement,shadow=ball.parentElement.querySelector(".ball-shadow");
 const n=canvas.width, radius=n/2-1;
 const frame=ctx.createImageData(n,n),d=frame.data;
 const samples=[];
 // Orthographic projection of a sphere; texture rotates around a tilted polar axis.
 const tilt=-Math.PI/7,ct=Math.cos(tilt),st=Math.sin(tilt);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const nx=(x+.5-n/2)/radius,ny=-(y+.5-n/2)/radius;
   const r2=nx*nx+ny*ny;if(r2>=1)continue;
   const nz=Math.sqrt(1-r2);
   const sx=ct*nx+st*ny,sy=-st*nx+ct*ny;
   const u=Math.atan2(sx,nz)/(Math.PI*2)+.5;
   const v=Math.asin(sy)/Math.PI+.5;
   const light=.37+.63*Math.max(0,-.43*nx+.58*ny+.69*nz);
   const spec=Math.pow(Math.max(0,-.25*nx+.35*ny+.902*nz),38)*.33;
   const alpha=Math.min(1,(1-Math.sqrt(r2))*radius)*255;
   samples.push({i:(y*n+x)*4,u,v,light,spec,alpha});
 }
 let start=null,last=-Infinity;
 function draw(time){
   if(start===null)start=time;
   const t=(time-start)/1000;
   // Constant gravitational acceleration between contacts; continuous axial rotation.
   const phase=(t%1.65)/1.65;
   const height=4*phase*(1-phase);
   ball.style.transform="translate3d(0,"+(-34*height).toFixed(2)+"px,0)";
   shadow.style.transform="scale("+(.88+.27*height).toFixed(3)+")";
   shadow.style.opacity=(.82-.36*height).toFixed(3);
   if(time-last>=1000/30){
     last=time;
     const spin=(t*.36)%1;
     for(const p of samples){
       const col=Math.floor((p.u+spin)*12),row=Math.floor(p.v*8);
       const red=((col+row)&1)===0;
       const base=red?[221,16,30]:[247,248,249];
       const i=p.i;
       d[i]=Math.min(255,base[0]*p.light+255*p.spec);
       d[i+1]=Math.min(255,base[1]*p.light+255*p.spec);
       d[i+2]=Math.min(255,base[2]*p.light+255*p.spec);
       d[i+3]=p.alpha;
     }
     ctx.putImageData(frame,0,0);
   }
   requestAnimationFrame(draw);
 }
 requestAnimationFrame(draw);
})();
