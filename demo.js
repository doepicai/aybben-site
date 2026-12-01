(()=>{const D=JSON.parse(document.querySelector("#ddata").textContent),T=D.t,S=D.signs,P=D.pool;
const $=s=>document.querySelector(s),mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
let i=0,ok=0,order=[],audio=null;
function play(a){if(audio)audio.pause();if(a){audio=new Audio(a);audio.play().catch(()=>{})}}
function show(){const w=order[i];$("#step").textContent=(i+1)+" "+T.of+" 5";$("#sign").textContent=w.sign;$("#sign").dataset.a=w.a;
$("#next").hidden=true;const o=$("#opts");o.textContent="";
const wrong=mix(P.filter(p=>p.sign!==w.sign)).slice(0,3);
mix([w,...wrong]).forEach(c=>{const b=document.createElement("button");b.type="button";b.textContent=c.text;b.onclick=()=>{if(!$("#next").hidden)return;if(c===w)ok++;else b.className="no";
[...o.children].forEach(x=>{if(x.textContent===w.text)x.className="ok"});play(w.a);$("#next").textContent=i==4?T.finish:T.next;$("#next").hidden=false};o.appendChild(b)})}
function finish(){$("#play").style.display="none";$("#res").style.display="block";$("#rt").textContent=T.result.replace("%d",ok);$("#rv").textContent=T.verdict[ok];draw()}
function draw(){const c=$("#cv"),x=c.getContext("2d");c.width=c.height=1080;x.fillStyle="#1c0f24";x.fillRect(0,0,1080,1080);
x.fillStyle="#ffcb52";x.strokeStyle="#e09a2b";x.lineWidth=12;x.beginPath();x.roundRect(90,150,900,330,40);x.fill();x.stroke();
x.fillStyle="#3a1840";x.textAlign="center";x.textBaseline="middle";x.font="150px Sylfaen,'Noto Sans Armenian',serif";x.fillText(S[0].sign,540,315,820);
x.fillStyle="#fff4e6";x.font="800 76px 'Segoe UI',sans-serif";wrap(T.card.replace("%d",ok),540,620,900,92);
x.fillStyle="#cdb3c4";x.font="600 46px 'Segoe UI',sans-serif";x.fillText(T.verdict[ok],540,860);
x.fillStyle="#ffcb52";x.font="800 46px 'Segoe UI',sans-serif";x.fillText("AybBen · aybben.doepic.ai",540,980)}
function wrap(t,cx,y,w,lh){const x=$("#cv").getContext("2d");let l="",ls=[];t.split(" ").forEach(q=>{const n=l?l+" "+q:q;if(x.measureText(n).width>w&&l){ls.push(l);l=q}else l=n});ls.push(l);ls.forEach((v,k)=>x.fillText(v,cx,y+k*lh))}
function start(){i=0;ok=0;order=mix(S).map(s=>({...s}));$("#play").style.display="block";$("#res").style.display="none";show()}
$("#sign").onclick=()=>play($("#sign").dataset.a);
$("#next").onclick=()=>{if(i==4)finish();else{i++;show()}};
$("#again").onclick=start;
$("#save").onclick=()=>{$("#cv").toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="aybben-signs.png";a.click()})};
$("#share").onclick=()=>{const d={title:T.h1,text:T.result.replace("%d",ok),url:location.href};if(navigator.share)navigator.share(d).catch(()=>{});else navigator.clipboard&&navigator.clipboard.writeText(location.href)};
start()})();
