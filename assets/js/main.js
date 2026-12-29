// Menu, project filter, image viewer, Lorenz simulation. No dependency.
(function(){
var burger=document.querySelector(".burger"),menu=document.getElementById("menu");
function toggle(open){menu.classList.toggle("open",open);burger.setAttribute("aria-expanded",open)}
burger.addEventListener("click",function(){toggle(!menu.classList.contains("open"))});
menu.addEventListener("click",function(e){if(e.target.closest("a"))toggle(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&menu.classList.contains("open")){toggle(false);burger.focus()}});

var buttons=document.querySelectorAll(".filters button"),groups=document.querySelectorAll(".group");
function filter(f){buttons.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.f===f)});groups.forEach(function(g){g.hidden=f!=="all"&&g.dataset.group!==f})}
buttons.forEach(function(b){b.addEventListener("click",function(){filter(b.dataset.f)})});
// A link to a project hidden by the filter shows it again.
document.addEventListener("click",function(e){var a=e.target.closest('a[href^="#"]'),t=a&&document.getElementById(a.getAttribute("href").slice(1));if(t&&t.closest(".group[hidden]"))filter("all")});

var box=document.getElementById("lightbox"),big=box.querySelector("img");
box.addEventListener("click",function(){box.close()});
document.querySelectorAll(".zoom").forEach(function(b){b.addEventListener("click",function(){var i=b.querySelector("img");big.src=i.src;big.alt=i.alt;box.showModal()})});
})();

// Lorenz simulation: 60 trajectories, fourth-order Runge-Kutta, step 0.01.
(function(){
var pc=document.getElementById("phase"),sc=document.getElementById("spread"),rg=document.getElementById("rho"),
still=matchMedia("(prefers-reduced-motion:reduce)").matches,N=60,T=25,H=.01,C=[[122,170,232],[150,160,165],[190,174,106],[227,195,74]],P,S,t,raf,g,h,W,A,w2,h2,seed;
function col(u,a){u=Math.max(0,Math.min(.999,u))*3;var i=u|0,f=u-i,p=C[i],q=C[i+1];return"rgba("+[0,1,2].map(function(k){return Math.round(p[k]+(q[k]-p[k])*f)})+","+a+")"}
function size(c){var d=Math.min(devicePixelRatio||1,2),b=c.getBoundingClientRect(),x;c.width=b.width*d;c.height=b.height*d;x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);return[x,b.width,b.height]}
function X(v){return 30+(v+22)/44*(W-40)}function Z(v){return A-30-v/52*(A-42)}function TX(v){return 46+v/T*(w2-56)}function SY(v){return h2-22-(v+2)/4*(h2-32)}
function frame(){
 g.clearRect(0,0,W,A);g.strokeStyle="rgba(255,255,255,.13)";g.fillStyle="#C9D3E2";g.font="13px DM Sans,sans-serif";g.lineWidth=1;
 g.textAlign="center";[-20,-10,0,10,20].forEach(function(v){g.beginPath();g.moveTo(X(v),Z(0));g.lineTo(X(v),Z(51));g.stroke();g.fillText(String(v).replace("-","−"),X(v),A-10)});
 g.textAlign="right";[0,20,40].forEach(function(v){g.beginPath();g.moveTo(X(-22),Z(v));g.lineTo(X(22),Z(v));g.stroke();g.fillText(v,24,Z(v)+4)});
 g.font="italic 18px Georgia,serif";g.fillStyle="#fff";g.fillText("x",W-2,A-8);g.fillText("z",24,18);
 h.clearRect(0,0,w2,h2);h.font="13px DM Sans,sans-serif";h.fillStyle="#C9D3E2";h.strokeStyle="rgba(255,255,255,.13)";h.textAlign="right";
 [[-2,"0.01"],[0,"1"],[2,"100"]].forEach(function(v){h.beginPath();h.moveTo(TX(0),SY(v[0]));h.lineTo(w2-10,SY(v[0]));h.stroke();h.fillText(v[1],40,SY(v[0])+4)});
 h.textAlign="center";[0,5,10,15,20].forEach(function(v){h.fillText(v,TX(v),h2-4)});h.textAlign="right";h.fillText("time",w2-10,h2-4);
 h.textAlign="left";h.fillText("Gap between trajectories",TX(0)+6,SY(2)+14)}
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function sd(){var v=0;for(var k=0;k<3;k++){var m=0,q=0;P.forEach(function(p){m+=p[k];q+=p[k]*p[k]});m/=N;v+=Math.max(0,q/N-m*m)}return Math.log10(Math.max(Math.sqrt(v),.001))}
function d(p,r){return[10*(p[1]-p[0]),p[0]*(r-p[2])-p[1],p[0]*p[1]-8/3*p[2]]}
function ad(p,k,s){return[p[0]+k[0]*s,p[1]+k[1]*s,p[2]+k[2]*s]}
function step(r){var u=(S+2)/3.1,m=Math.max(0,Math.min(1,u));g.strokeStyle=col(u,.95-.75*m);g.lineWidth=2-.9*m;g.beginPath();
 for(var i=0;i<N;i++){var p=P[i],a=d(p,r),b=d(ad(p,a,H/2),r),c=d(ad(p,b,H/2),r),e=d(ad(p,c,H),r),q=[0,1,2].map(function(k){return p[k]+H/6*(a[k]+2*b[k]+2*c[k]+e[k])});g.moveTo(X(p[0]),Z(p[2]));g.lineTo(X(q[0]),Z(q[2]));P[i]=q}
 g.stroke();var o=S,n=sd();h.strokeStyle=col(u,1);h.lineWidth=2.4;h.beginPath();h.moveTo(TX(t),SY(Math.max(-2,o)));t+=H;h.lineTo(TX(t),SY(Math.max(-2,n)));h.stroke();S=n}
function run(){cancelAnimationFrame(raf);var a=size(pc);g=a[0];W=a[1];A=a[2];a=size(sc);h=a[0];w2=a[1];h2=a[2];seed=42;t=0;P=[];
 for(var i=0;i<N;i++)P.push([1+.02*(rnd()-.5),1+.02*(rnd()-.5),1+.02*(rnd()-.5)]);S=sd();frame();var r=+rg.value;if(still){while(t<T)step(r);return}
 (function f(){for(var i=0;i<3&&t<T;i++)step(r);if(t<T)raf=requestAnimationFrame(f)})()}
rg.addEventListener("input",function(){document.getElementById("ro").textContent=document.getElementById("rv").textContent=rg.value;run()});
document.getElementById("go").addEventListener("click",run);
var lw=innerWidth,seen=false;addEventListener("resize",function(){if(seen&&innerWidth!==lw){lw=innerWidth;run()}});
function start(){if(!seen){seen=true;(document.fonts?document.fonts.ready:Promise.resolve()).then(run)}}
if(still||!("IntersectionObserver"in window))start();else{var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();start()}},{threshold:.35});io.observe(pc)}
})();
