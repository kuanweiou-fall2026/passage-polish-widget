window.PPWidget=function(env){
var document=env.document,window=env.window,navigator=env.window.navigator,sendPrompt=env.sendPrompt,DATA=env.DATA;
var root=document.getElementById("pp");
if(!root||root.dataset.ready)return;
try{
if(!DATA||!DATA.segs)throw new Error("没有读到稿子的数据");
root.removeAttribute("style");root.style.padding="0.5rem 0 1rem";
root.innerHTML="<style>"+".wp{font-family:var(--font-voice);margin:0}\n.grid{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:16px;align-items:start}\n@media(max-width:600px){.grid{grid-template-columns:minmax(0,1fr)}#card{margin-top:0 !important}}\n.hl{border-radius:4px;padding:1px 1px}\n.sug{background:var(--bg-success)}\n.ask{background:var(--bg-warning)}\n.on{outline:1.5px solid var(--text-primary);outline-offset:1px}\n.tag{font-family:var(--font-sans);font-size:11px;font-weight:500;color:var(--text-secondary);margin-right:4px;user-select:none;cursor:pointer}\n.tx:empty::after{content:\"（空）\";font-family:var(--font-sans);font-size:12px;color:var(--text-secondary)}\n#pr{outline:none;border:0.5px solid var(--border-strong);border-radius:12px;padding:12px 14px;background:var(--surface-2);white-space:pre-wrap;overflow-wrap:break-word}\n#pr:focus{border-color:var(--border-accent)}\n.opt{display:block;width:100%;text-align:left;height:auto;padding:8px 10px;margin:0 0 6px;white-space:normal;line-height:1.5}\n.opt[aria-pressed=\"true\"]{background:var(--bg-accent);border-color:var(--border-accent)}\n.pill{font-size:12px;padding:2px 8px;border-radius:var(--radius)}\n.box{border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface-2)}\n.ta{width:100%;box-sizing:border-box;font-size:14px}\n.lab{display:block;font-size:13px;color:var(--text-secondary);margin:0 0 4px}\n.row{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.55;padding:6px 0;border-bottom:0.5px solid var(--border)}"+"</style>"+"<div style=\"display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 1rem;font-size:13px\">\n<span class=\"pill\" style=\"background:var(--bg-warning);color:var(--text-warning)\">要你定或要你补事实</span>\n<span class=\"pill\" style=\"background:var(--bg-success);color:var(--text-success)\">已定或我的建议，可换</span>\n</div>\n<div style=\"display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin:0 0 6px\">\n<span style=\"font-size:13px;color:var(--text-secondary)\"><i class=\"ti ti-edit\" aria-hidden=\"true\" style=\"font-size:16px;vertical-align:-2px;margin-right:4px\"></i><span id=\"ver\"></span></span>\n<span id=\"cnt\" aria-live=\"polite\" aria-atomic=\"true\" style=\"font-size:13px;font-weight:500\"></span>\n</div>\n<div class=\"grid\">\n<div>\n<div id=\"pr\" class=\"wp\" contenteditable=\"true\" role=\"textbox\" aria-multiline=\"true\" aria-label=\"新稿，可以直接修改文字\" spellcheck=\"true\" style=\"font-size:16px;line-height:1.8;position:relative\"></div>\n<div class=\"box\" style=\"margin-top:12px\">\n<p id=\"pick\" aria-live=\"polite\" style=\"font-size:13px;line-height:1.5;margin:0 0 6px\"></p>\n<label for=\"sn\" class=\"lab\">对你划的这段，想说什么</label>\n<textarea id=\"sn\" class=\"ta\" rows=\"2\" aria-describedby=\"serr\" placeholder=\"先在稿子里划一段字，再写在这里\"></textarea>\n<p id=\"serr\" aria-live=\"polite\" style=\"font-size:13px;color:var(--text-danger);margin:4px 0 0;min-height:1em\"></p>\n<button id=\"sadd\" style=\"margin-top:2px\">记下这条</button>\n</div>\n</div>\n<div id=\"card\" class=\"box\" style=\"padding:12px 14px\">\n<div style=\"display:flex;align-items:center;gap:6px;margin:0 0 8px\">\n<span id=\"cid\" style=\"font-weight:500;font-size:14px\"></span>\n<span id=\"ctag\" class=\"pill\"></span>\n<span style=\"margin-left:auto;display:flex;gap:4px\">\n<button id=\"pv\" aria-label=\"上一处\" style=\"padding:0 8px\"><i class=\"ti ti-chevron-left\" aria-hidden=\"true\"></i></button>\n<button id=\"nx\" aria-label=\"下一处\" style=\"padding:0 8px\"><i class=\"ti ti-chevron-right\" aria-hidden=\"true\"></i></button>\n</span>\n</div>\n<p id=\"cnote\" style=\"font-size:14px;line-height:1.65;margin:0 0 10px\"></p>\n<p id=\"hand\" aria-live=\"polite\" style=\"font-size:13px;color:var(--text-warning);margin:0 0 8px\"></p>\n<div id=\"copts\"></div>\n<label id=\"rlab\" for=\"rn\" class=\"lab\" style=\"margin-top:8px\"></label>\n<textarea id=\"rn\" class=\"ta\" rows=\"3\" placeholder=\"只属于这一处，先记着，最后一起发\"></textarea>\n</div>\n</div>\n<div style=\"margin-top:1.25rem\">\n<p style=\"font-size:14px;font-weight:500;margin:0 0 4px\">你记下的想法</p>\n<div id=\"list\" aria-live=\"polite\"></div>\n<label for=\"all\" class=\"lab\" style=\"margin-top:10px\">对整段的想法，可不填</label>\n<textarea id=\"all\" class=\"ta\" rows=\"2\" aria-describedby=\"err\" placeholder=\"比如：整体还是太长，或者某两句之间接不上\"></textarea>\n<p id=\"err\" aria-live=\"polite\" style=\"font-size:13px;color:var(--text-danger);margin:4px 0 0;min-height:1em\"></p>\n<div style=\"display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:4px\">\n<button id=\"go\">把全部想法一次发给 Claude ↗</button>\n<button id=\"cp\">复制最终版</button>\n<span id=\"msg\" aria-live=\"polite\" aria-atomic=\"true\" style=\"font-size:13px;color:var(--text-secondary)\"></span>\n</div>\n</div>";
root.dataset.ready="1";
const S=DATA.segs,C=S.filter(s=>typeof s!=="string");
const U=DATA.unit==="word"?"词":"字符";
const cnt=t=>DATA.unit==="word"?(t.trim()?t.trim().split(/\s+/).length:0):t.length;
const notes={};C.forEach(s=>notes[s.id]="");
const sels=[];
let act=C.length?(C.find(s=>s.k==="ask")||C[0]).id:"",picked="";
const $=id=>document.getElementById(id);
const pr=$("pr");
const norm=t=>t.replace(/\u00a0/g," ").replace(/\s+/g," ").trim();
const cut=(t,n)=>t.length>n?t.slice(0,n)+"…":t;
const flat=t=>String(t).replace(/\s*\n\s*/g," ").replace(/[ \t\u00a0]{2,}/g," ");
const para=t=>String(t).replace(/\r/g,"").replace(/[ \t\u00a0]{2,}/g," ").replace(/[ \t]*\n[ \t\n]*/g," \n\n");
$("ver").textContent="新稿第 "+DATA.version+" 版，可以直接改字，按 Enter 分段";
S.forEach(s=>{
if(typeof s==="string"){const n=document.createElement("span");n.textContent=para(s);pr.appendChild(n);return;}
const e=document.createElement("span");e.className="hl "+(s.k==="ask"?"ask":"sug");e.dataset.id=s.id;
const g=document.createElement("span");g.className="tag";g.contentEditable="false";g.textContent=s.id;
const x=document.createElement("span");x.className="tx";x.textContent=flat(s.opts[s.pick||0]);
e.append(g,x);pr.appendChild(e);
});
function txt(){
const c=pr.cloneNode(true);c.querySelectorAll(".tag").forEach(n=>n.remove());
c.querySelectorAll("br").forEach(n=>n.replaceWith("\n"));
c.querySelectorAll("div,p").forEach(n=>{n.before("\n");n.after("\n");});
return c.textContent.split(/\n+/).map(norm).filter(Boolean).join("\n\n");
}
function node(id){return pr.querySelector('.hl[data-id="'+id+'"]');}
function spanText(id){const e=node(id);const x=e?e.querySelector(".tx"):null;return x?norm(x.textContent):"";}
function upd(){
const n=cnt(txt()),c=$("cnt"),L=DATA.limit;
c.textContent=L?n+" / "+L+" "+U+(n>L?"，超出 "+(n-L)+"，要删别处":"，还剩 "+(L-n)):n+" "+U;
c.style.color=L&&n>L?"var(--text-danger)":"var(--text-success)";
$("msg").textContent="";
}
function tags(){
C.forEach(s=>{const e=node(s.id);if(!e)return;const g=e.querySelector(".tag");if(!g)return;
g.textContent=s.id;
if(notes[s.id].trim()){const i=document.createElement("i");i.className="ti ti-message";i.setAttribute("aria-hidden","true");i.style.marginLeft="2px";g.appendChild(i);}
});
}
function list(){
const box=$("list");box.textContent="";
let k=0;
C.forEach(s=>{const v=notes[s.id].trim();if(!v)return;k++;
const r=document.createElement("div");r.className="row";
const a=document.createElement("span");a.style.flex="1";
const b=document.createElement("span");b.style.fontWeight="500";b.textContent=s.id+" ";
a.appendChild(b);a.appendChild(document.createTextNode("“"+cut(spanText(s.id)||"（空）",60)+"”："+v));
r.appendChild(a);box.appendChild(r);
});
sels.forEach((o,i)=>{k++;
const r=document.createElement("div");r.className="row";
const a=document.createElement("span");a.style.flex="1";
const b=document.createElement("span");b.style.fontWeight="500";b.textContent="划的 ";
a.appendChild(b);a.appendChild(document.createTextNode("“"+cut(o.q,60)+"”："+o.v));
const d=document.createElement("button");d.setAttribute("aria-label","删掉这条");d.style.padding="0 6px";
const ic=document.createElement("i");ic.className="ti ti-x";ic.setAttribute("aria-hidden","true");d.appendChild(ic);
d.onclick=()=>{sels.splice(i,1);list();};
r.append(a,d);box.appendChild(r);
});
if(!k){const p=document.createElement("p");p.style.cssText="font-size:13px;color:var(--text-secondary);margin:4px 0";p.textContent="还没有。点一个高亮，在它的卡片里写；或者划一段字，在稿子下面写。";box.appendChild(p);}
}
function pickUI(){
$("pick").textContent=picked?"你划了：“"+cut(picked,110)+"”":"想对任意一段留言：先在稿子里划一段字。";
}
function card(){
const s=C.find(x=>x.id===act);if(!s)return;
const isAsk=s.k==="ask",e=node(s.id);
$("cid").textContent=s.id+" · "+(C.indexOf(s)+1)+"/"+C.length;
const tg=$("ctag");
tg.textContent=isAsk?"要你定":"建议";
tg.style.background=isAsk?"var(--bg-warning)":"var(--bg-success)";
tg.style.color=isAsk?"var(--text-warning)":"var(--text-success)";
$("cnote").textContent=s.note||"";
$("rlab").textContent="你对 "+s.id+" 的想法";
const box=$("copts");box.textContent="";
const x=e?e.querySelector(".tx"):null;
const now=x?norm(x.textContent):null;
const hit=now===null?-2:s.opts.findIndex(o=>norm(o)===now);
$("hand").textContent=now===null?"这一处被你整段删掉了。":hit<0?"你手动改过这一处。点下面任一版本会覆盖你的修改。":"";
if(!x)return;
s.opts.forEach((o,i)=>{
const b=document.createElement("button");b.className="opt";b.setAttribute("aria-pressed",String(hit===i));
const d=cnt(o)-cnt(s.opts[0]);
const h=document.createElement("span");h.style.cssText="display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:500";
const h1=document.createElement("span");h1.textContent=(s.labs&&s.labs[i])||("版本 "+(i+1));
const h2=document.createElement("span");h2.style.cssText="font-weight:400;color:var(--text-secondary);white-space:nowrap";h2.textContent=i===0?"":(d>0?"+"+d:d<0?"−"+(-d):"±0");
h.append(h1,h2);b.appendChild(h);
const a=document.createElement("span");a.style.cssText="display:block;font-family:var(--font-voice);font-size:14px;margin-top:2px";a.textContent=o.trim()===""?"（这里不放字）":o.trim();b.appendChild(a);
b.onclick=()=>{x.textContent=flat(o);upd();card();place();list();const p=box.querySelector('[aria-pressed="true"]');if(p)p.focus({preventScroll:true});};
box.appendChild(b);
});
}
function place(){const e=node(act);if(e)$("card").style.marginTop=Math.max(0,e.offsetTop-6)+"px";}
function setAct(id){
act=id;
pr.querySelectorAll(".hl").forEach(e=>e.classList.toggle("on",e.dataset.id===act));
$("rn").value=notes[act]||"";
card();place();
}
function caretSpan(){
const sl=window.getSelection();if(!sl||!sl.anchorNode)return null;
const n=sl.anchorNode.nodeType===1?sl.anchorNode:sl.anchorNode.parentElement;
return n&&n.closest?n.closest(".hl"):null;
}
function selText(){
const sl=window.getSelection();if(!sl||!sl.rangeCount||sl.isCollapsed)return "";
const f=sl.getRangeAt(0).cloneContents();f.querySelectorAll(".tag").forEach(n=>n.remove());
return norm(f.textContent);
}
document.addEventListener("selectionchange",()=>{
const sl=window.getSelection();if(!sl||!sl.anchorNode||!pr.contains(sl.anchorNode))return;
if(sl.isCollapsed)return;
const t=selText();if(t&&t!==picked){picked=t;pickUI();$("serr").textContent="";}
});
pr.addEventListener("click",ev=>{const h=ev.target.closest?ev.target.closest(".hl"):null;if(h&&h.dataset.id!==act)setAct(h.dataset.id);});
pr.addEventListener("keyup",()=>{const h=caretSpan();if(h&&pr.contains(h)&&h.dataset.id!==act)setAct(h.dataset.id);});
pr.addEventListener("input",()=>{upd();card();place();list();});
function refresh(){upd();card();place();list();}
function sansTag(rg){const f=rg.cloneContents();f.querySelectorAll(".tag").forEach(n=>n.remove());return f.textContent;}
function addBreak(keep){
const sl=window.getSelection();if(!sl||!sl.rangeCount)return;
if(!sl.isCollapsed)document.execCommand("delete");
if(!sl.rangeCount)return;
const r=sl.getRangeAt(0),sc=r.startContainer,so=r.startOffset;if(!pr.contains(sc))return;
const br=document.createTextNode(keep?" \n\n":"\n\n");
const el=sc.nodeType===1?sc:sc.parentElement;
const hl=el&&el.closest?el.closest(".hl"):null;
let mid="";
function into(t,o){
if(!keep){while(o<t.length&&t.data[o]===" ")o++;}
if(o<=0)t.parentNode.insertBefore(br,t);
else if(o>=t.length)t.parentNode.insertBefore(br,t.nextSibling);
else t.parentNode.insertBefore(br,t.splitText(o));
}
if(hl&&pr.contains(hl)){
const a=document.createRange();a.selectNodeContents(hl);a.setEnd(sc,so);
const b=document.createRange();b.selectNodeContents(hl);b.setStart(sc,so);
if(sansTag(a).trim()==="")hl.parentNode.insertBefore(br,hl);
else{
if(sansTag(b).trim()!=="")mid=hl.dataset.id;
let nx=hl.nextSibling;
if(nx&&nx.nodeType===1&&!nx.classList.contains("hl")&&nx.firstChild&&nx.firstChild.nodeType===3)nx=nx.firstChild;
if(nx&&nx.nodeType===3&&nx.data[0]===" ")into(nx,0);
else hl.parentNode.insertBefore(br,hl.nextSibling);
}
}else if(sc.nodeType===3)into(sc,so);
else r.insertNode(br);
sl.collapse(br,br.length);
refresh();
if(mid){setAct(mid);$("hand").textContent="高亮中间不能分段，已经分在 "+mid+" 这一处的后面。";}
}
function delBreak(dir){
const sl=window.getSelection();if(!sl||!sl.rangeCount||!sl.isCollapsed)return false;
const r=sl.getRangeAt(0),sc=r.startContainer;let so=r.startOffset;if(!pr.contains(sc))return false;
const w=document.createTreeWalker(pr,4,null),a=[];let t;
while((t=w.nextNode())){if(!(t.parentElement&&t.parentElement.closest(".tag")))a.push(t);}
const rel=x=>x===sc?0:(r.comparePoint(x,0)>0?1:-1);
let n=0;
if(dir<0){
for(let i=a.length-1;i>=0;i--){const x=a[i],p=rel(x);if(p>0)continue;
let s=p===0?so:x.length;
if(!n){while(s>0&&x.data[s-1]===" ")s--;}
const e0=s;while(s>0&&x.data[s-1]==="\n")s--;
if(s<e0){x.deleteData(s,e0-s);n+=e0-s;if(p===0)so-=e0-s;}
if(s>0)break;}
}else{
for(let i=0;i<a.length;i++){const x=a[i],p=rel(x);if(p<0)continue;
let e=p===0?so:0;
if(!n){while(e<x.length&&x.data[e]===" ")e++;}
const s0=e;while(e<x.length&&x.data[e]==="\n")e++;
const more=e<x.length;
if(e>s0){x.deleteData(s0,e-s0);n+=e-s0;}
if(more)break;}
}
if(!n)return false;
if(sc.nodeType===3&&sc.data===""&&sc.parentNode){
const p=sc.parentNode,nx=sc.nextSibling;sc.remove();
sl.collapse(p,nx?Array.prototype.indexOf.call(p.childNodes,nx):p.childNodes.length);
}else if(sc.nodeType===3)sl.collapse(sc,Math.min(so,sc.length));
refresh();
return true;
}
let busy=false;
const hasBI=typeof InputEvent!=="undefined"&&"getTargetRanges" in InputEvent.prototype;
pr.addEventListener("beforeinput",ev=>{
if(busy||ev.isComposing)return;
const k=ev.inputType;
if(k==="insertParagraph"||k==="insertLineBreak"){ev.preventDefault();busy=true;try{addBreak();}finally{busy=false;}return;}
if(k==="deleteContentBackward"||k==="deleteContentForward"){let did=false;busy=true;try{did=delBreak(k==="deleteContentBackward"?-1:1);}finally{busy=false;}if(did)ev.preventDefault();}
});
pr.addEventListener("keydown",ev=>{
if(hasBI||ev.key!=="Enter"||ev.isComposing||ev.keyCode===229)return;
ev.preventDefault();busy=true;try{addBreak();}finally{busy=false;}
});
pr.addEventListener("paste",ev=>{
ev.preventDefault();
const raw=(ev.clipboardData||window.clipboardData).getData("text/plain");
const ps=raw.split(/\n+/).map(norm).filter(Boolean);
if(ps.length<2||caretSpan()){document.execCommand("insertText",false,raw.replace(/\s+/g," "));return;}
if(/^\s/.test(raw))ps[0]=" "+ps[0];
if(/\s$/.test(raw))ps[ps.length-1]+=" ";
busy=true;try{ps.forEach((p,i)=>{if(i)addBreak(true);document.execCommand("insertText",false,p);});}finally{busy=false;}
refresh();
});
const ix=()=>C.findIndex(x=>x.id===act);
$("pv").onclick=()=>{if(C.length)setAct(C[(ix()+C.length-1)%C.length].id);};
$("nx").onclick=()=>{if(C.length)setAct(C[(ix()+1)%C.length].id);};
$("rn").oninput=()=>{if(!act)return;notes[act]=$("rn").value;tags();list();$("err").textContent="";};
$("sn").oninput=()=>{$("serr").textContent="";};
$("all").oninput=()=>{$("err").textContent="";};
$("sadd").onclick=()=>{
const v=$("sn").value.trim();
if(!picked){$("serr").textContent="先在稿子里划一段字";return;}
if(!v){$("serr").textContent="写下你对这段的想法";return;}
sels.push({q:picked,v:v});picked="";$("sn").value="";pickUI();list();$("err").textContent="";
};
$("go").onclick=()=>{
const pend=$("sn").value.trim();
if(pend&&picked){sels.push({q:picked,v:pend});picked="";$("sn").value="";pickUI();list();}
const out=[];
C.forEach(s=>{const v=notes[s.id].trim();if(v)out.push(s.id+" “"+(spanText(s.id)||"（空）")+"”："+v);});
sels.forEach(o=>out.push("我划的 “"+o.q+"”："+o.v));
const all=$("all").value.trim();if(all)out.push("整段："+all);
if(!out.length){
if(txt()===base){$("err").textContent="先写至少一条想法，或者直接在稿子上改";return;}
out.push("整段：没写想法。我直接在稿子上改了（点选、改字或分段），以当前全文为准。");
}
sendPrompt("我对第 "+DATA.version+" 版的想法：\n"+out.map((t,i)=>(i+1)+". "+t).join("\n")+"\n\n当前全文：\n"+txt());
};
$("cp").onclick=()=>{
const t=txt(),ok=()=>{$("msg").textContent="已复制，"+cnt(t)+" "+U;};
const fb=()=>{const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok();}catch(e){$("msg").textContent="复制不了，请手动选中新稿";}ta.remove();};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();
};
const base=txt();
if(C.length)setAct(act);upd();tags();list();pickUI();
}catch(e){root.dataset.ready="";root.textContent="对照稿出错了，把这句话发给 Claude："+(e&&e.message?e.message:String(e));}
};
