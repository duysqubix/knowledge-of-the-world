'use strict';
const science=new Map(), TAU=Math.PI*2;
function lesson(entry){if(science.has(entry.id))throw Error('Duplicate '+entry.id);science.set(entry.id,entry)}
function clamp(x){return Math.min(1,Math.max(0,x))}
function mix(a,b,f){return a+(b-a)*f}
function ease(x){x=clamp(x);return x*x*(3-2*x)}
function finishShape(c,fill,stroke,width){
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function circle(c,x,y,r,fill,stroke=null,width=2){
 c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);finishShape(c,fill,stroke,width)
}
function box(c,x,y,w,h,r,fill,stroke=null,width=2){
 c.beginPath();c.roundRect(x,y,w,h,Math.max(0,r));finishShape(c,fill,stroke,width)
}
function line(c,x,y,X,Y,col,width=3){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
function arrow(c,x,y,X,Y,col,width=4){
 const d=Math.atan2(Y-y,X-x),s=Math.min(Math.hypot(X-x,Y-y)*.5,Math.max(10,width*3.4));
 line(c,x,y,X-.66*s*Math.cos(d),Y-.66*s*Math.sin(d),col,width);
 poly(c,[[X,Y],[X-s*Math.cos(d+.5),Y-s*Math.sin(d+.5)],[X-s*Math.cos(d-.5),Y-s*Math.sin(d-.5)]],col)
}
function label(c,text,x,y,size=24,col='#fff',align='center'){
 c.save();c.font='600 '+size+'px Inter,system-ui,sans-serif';c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y);c.restore()
}
function poly(c,points,fill,stroke=null,width=2){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();finishShape(c,fill,stroke,width)
}
function glow(c,x,y,r,col){
 if(r<=0)return;
 const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,col);grad.addColorStop(1,col+'00');circle(c,x,y,r,grad)
}
function paintLesson(canvas,data,t,v){
 const c=canvas.getContext('2d');c.save();c.scale(canvas.width/800,canvas.height/500);
 const sky=c.createLinearGradient(0,0,0,500);sky.addColorStop(0,'#101f37');sky.addColorStop(1,'#060e20');
 c.fillStyle=sky;c.fillRect(0,0,800,500);c.lineJoin=c.lineCap='round';
 try{data.draw(c,t,v)}finally{c.restore()}
}
