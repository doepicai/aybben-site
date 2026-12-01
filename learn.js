document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b)new Audio(b.dataset.a).play().catch(()=>{})});
(()=>{const box=document.querySelector("#quiz");if(!box)return;
const D=JSON.parse(document.querySelector("#qdata").textContent),q=box.querySelector("#q"),o=box.querySelector(".opts"),s=box.querySelector("#score"),n=box.querySelector("#next");
let ok=0,all=0,left=[];const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
function ask(){if(!left.length)left=mix(D.slice());const w=left.pop();q.textContent=w[0];n.hidden=true;o.textContent="";
const wrong=mix([...new Set(D.map(x=>x[1]).filter(x=>x!==w[1]))]).slice(0,3);
mix([w[1],...wrong]).forEach(t=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>{if(!n.hidden)return;all++;if(t===w[1])ok++;else b.className="no";
[...o.children].forEach(c=>{if(c.textContent===w[1])c.className="ok"});s.textContent=ok+" / "+all;n.hidden=false};o.appendChild(b)})}
n.onclick=ask;ask()})();
