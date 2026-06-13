
const c=document.getElementById('game'),x=c.getContext('2d');
let phase=1,maxPhase=5;
let p={x:50,y:420,vx:0,vy:0,hp:5};
let keys={},shots=[];
document.onkeydown=e=>keys[e.key]=1;
document.onkeyup=e=>keys[e.key]=0;

function enemiesForPhase(ph){
 let arr=[];
 let n=ph+2;
 for(let i=0;i<n;i++) arr.push({x:300+i*100,y:440,hp:ph>=3&&i==n-1?10:2,boss:ph>=3&&i==n-1});
 return arr;
}
let enemies=enemiesForPhase(phase);

function resetPhase(){
 p.x=50;p.y=420;shots=[];enemies=enemiesForPhase(phase);
}

function loop(){
 requestAnimationFrame(loop);
 if(keys["ArrowRight"]) p.x+=5;
 if(keys["ArrowLeft"]) p.x-=5;
 if(keys[" "] && shots.length<5) shots.push({x:p.x+20,y:p.y+20});
 if(keys["ArrowUp"] && p.y>=420) p.vy=-12;
 p.vy+=0.6;p.y+=p.vy;if(p.y>420){p.y=420;p.vy=0;}

 shots.forEach(s=>s.x+=10);

 enemies.forEach(e=>{
   if(Math.abs(e.x-p.x)<30 && Math.abs(e.y-p.y)<30) p.hp=0;
 });
 shots.forEach(s=>enemies.forEach(e=>{
   if(Math.abs(s.x-e.x)<25 && Math.abs(s.y-e.y)<25) e.hp--;
 }));
 enemies=enemies.filter(e=>e.hp>0);

 if(enemies.length===0){
   phase++;
   if(phase>maxPhase){alert("Você venceu o Agrinho Defender!"); phase=1;}
   resetPhase();
 }
 if(p.hp<=0){alert("Game Over"); phase=1; p.hp=5; resetPhase();}

 x.clearRect(0,0,c.width,c.height);
 x.fillStyle="#5c9"; x.fillRect(0,470,960,70);

 x.fillStyle="blue"; x.fillRect(p.x,p.y,30,50);
 x.fillStyle="black"; x.fillText("Fase "+phase,20,20);

 enemies.forEach(e=>{
   x.fillStyle=e.boss?"purple":"red";
   x.fillRect(e.x,e.y,e.boss?60:30,e.boss?60:30);
 });
 x.fillStyle="yellow";
 shots.forEach(s=>x.fillRect(s.x,s.y,10,4));

 x.fillStyle="black";
 x.fillText("Fazendeiro vs pragas, poluição e gafanhotos",300,20);
}
loop();
