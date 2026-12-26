window.PPWidget=function(env){
var document=env.document,window=env.window,navigator=env.window.navigator,sendPrompt=env.sendPrompt,DATA=env.DATA;
var root=document.getElementById("pp");
if(!root||root.dataset.ready)return;
try{
if(!DATA||!DATA.segs)throw new Error("没有读到稿子的数据");
root.removeAttribute("style");root.style.padding="0.5rem 0 1rem";
root.innerHTML="<style>"+".wp{font-family:var(--font-voice);margin:0}\n.grid{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:16px;align-items:start}\n@media(max-width:600px){.grid{grid-template-columns:minmax(0,1fr)}#card{margin-top:0 !important}}\n.hl{border-radius:4px;padding:1px 1px}\n.sug{background:var(--bg-success)}\n.ask{background:var(--bg-warning)}\n.on{outline:1.5px solid var(--text-primary);outline-offset:1px}\n.tag{font-family:var(--font-sans);font-size:11px;font-weight:500;color:var(--text-secondary);margin-right:4px;user-select:none;cursor:pointer}\n.tx:empty::after{content:\"（空）\";font-family:var(--font-sans);font-size:12px;color:var(--text-secondary)}\n#pr{outline:none;border:0.5px solid var(--border-strong);border-radius:12px;padding:12px 14px;background:var(--surface-2)}\n#pr:focus{border-color:var(--border-accent)}\n.opt{display:block;width:100%;text-align:left;height:auto;padding:8px 10px;margin:0 0 6px;white-space:normal;line-height:1.5}\n.opt[aria-pressed=\"true\"]{background:var(--bg-accent);border-color:var(--border-accent)}\n.pill{font-size:12px;padding:2px 8px;border-radius:var(--radius)}\n.box{border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface-2)}\n.ta{width:100%;box-sizing:border-box;font-size:14px}\n.lab{display:block;font-size:13px;color:var(--text-secondary);margin:0 0 4px}\n.row{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.55;padding:6px 0;border-bottom:0.5px solid var(--border)}"+"</style>"+"<div style=\"display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 1rem;font-size:13px\">\n<span class=\"pill\" style=\"background:var(--bg-warning);color:var(--text-warning)\">要你定或要你补事实</span>\n<span class=\"pill\" style=\"background:var(--bg-success);color:var(--text-success)\">已定或我的建议，可换</span>\n</div>\n<div style=\"display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin:0 0 6px\">\n<span style=\"font-size:13px;color:var(--text-secondary)\"><i class=\"ti ti-edit\" aria-hidden=\"true\" style=\"font-size:16px;vertical-align:-2px;margin-right:4px\"></i><span id=\"ver\"></span></span>\n<span id=\"cnt\" aria-live=\"polite\" aria-atomic=\"true\" style=\"font-size:13px;font-weight:500\"></span>\n</div>\n<div class=\"grid\">\n<div>\n<div id=\"pr\" class=\"wp\" contenteditable=\"true\" role=\"textbox\" aria-multiline=\"true\" aria-label=\"新稿，可以直接修改文字\" spellcheck=\"true\" style=\"font-size:16px;line-height:1.8;position:relative\"></div>\n<div class=\"box\" style=\"margin-top:12px\">\n<p id=\"pick\" aria-live=\"polite\" style=\"font-size:13px;line-height:1.5;margin:0 0 6px\"></p>\n<label for=\"sn\" class=\"lab\">对你划的这段，想说什么</label>\n<textarea id=\"sn\" class=\"ta\" rows=\"2\" aria-describedby=\"serr\" placeholder=\"先在稿子里划一段字，再写在这里\"></textarea>\n<p id=\"serr\" aria-live=\"polite\" style=\"font-size:13px;color:var(--text-danger);margin:4px 0 0;min-height:1em\"></p>\n<button id=\"sadd\" style=\"margin-top:2px\">记下这条</button>\n</div>\n</div>\n<div id=\"card\" class=\"box\" style=\"padding:12px 14px\">\n<div style=\"display:flex;align-items:center;gap:6px;margin:0 0 8px\">\n<span id=\"cid\" style=\"font-weight:500;font-size:14px\"></span>\n<span id=\"ctag\" class=\"pill\"></span>\n<span style=\"margin-left:auto;display:flex;gap:4px\">\n<button id=\"pv\" aria-label=\"上一处\" style=\"padding:0 8px\"><i class=\"ti ti-chevron-left\" aria-hidden=\"true\"></i></button>\n<button id=\"nx\" aria-label=\"下一处\" style=\"padding:0 8px\"><i class=\"ti ti-chevron-right\" aria-hidden=\"true\"></i></button>\n</span>\n</div>\n<p id=\"cnote\" style=\"font-size:14px;line-height:1.65;margin:0 0 10px\"></p>\n<p id=\"hand\" aria-live=\"polite\" style=\"font-size:13px;color:var(--text-warning);margin:0 0 8px\"></p>\n<div id=\"copts\"></div>\n<label id=\"rlab\" for=\"rn\" class=\"lab\" style=\"margin-top:8px\"></label>\n<textarea id=\"rn\" class=\"ta\" rows=\"3\" placeholder=\"只属于这一处，先记着，最后一起发\"></textarea>\n</div>\n</div>\n<div style=\"margin-top:1.25rem\">\n<p style=\"font-size:14px;font-weight:500;margin:0 0 4px\">你记下的想法</p>\n<div id=\"list\" aria-live=\"polite\"></div>\n<label for=\"all\" class=\"lab\" style=\"margin-top:10px\">对整段的想法，可不填</label>\n<textarea id=\"all\" class=\"ta\" rows=\"2\" aria-describedby=\"err\" placeholder=\"比如：整体还是太长，或者某两句之间接不上\"></textarea>\n<p id=\"err\" aria-live=\"polite\" style=\"font-size:13px;color:var(--text-danger);margin:4px 0 0;min-height:1em\"></p>\n<div style=\"display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:4px\">\n<button id=\"go\">把全部想法一次发给 Claude ↗</button>\n<button id=\"cp\">复制最终版</button>\n<span id=\"msg\" aria-live=\"polite\" aria-atomic=\"true\" style=\"font-size:13px;color:var(--text-secondary)\"></span>\n</div>\n</div>";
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
$("ver").textContent="新稿第 "+DATA.version+" 版，可以直接改字";
S.forEach(s=>{
if(typeof s==="string"){const n=document.createElement("span");n.textContent=s;pr.appendChild(n);return;}
const e=document.createElement("span");e.className="hl "+(s.k==="ask"?"ask":"sug");e.dataset.id=s.id;
const g=document.createElement("span");g.className="tag";g.contentEditable="false";g.textContent=s.id;
const x=document.createElement("span");x.className="tx";x.textContent=s.opts[s.pick||0];
e.append(g,x);pr.appendChild(e);
});
function txt(){const c=pr.cloneNode(true);c.querySelectorAll(".tag").forEach(n=>n.remove());return norm(c.textContent);}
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
b.onclick=()=>{x.textContent=o;upd();card();place();list();const p=box.querySelector('[aria-pressed="true"]');if(p)p.focus({preventScroll:true});};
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
pr.addEventListener("keydown",ev=>{if(ev.key==="Enter")ev.preventDefault();});
pr.addEventListener("paste",ev=>{ev.preventDefault();const t=(ev.clipboardData||window.clipboardData).getData("text/plain").replace(/\s+/g," ");document.execCommand("insertText",false,t);});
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
if(!out.length){$("err").textContent="先写至少一条想法";return;}
sendPrompt("我对第 "+DATA.version+" 版的想法：\n"+out.map((t,i)=>(i+1)+". "+t).join("\n")+"\n\n当前全文：\n"+txt());
};
$("cp").onclick=()=>{
const t=txt(),ok=()=>{$("msg").textContent="已复制，"+cnt(t)+" "+U;};
const fb=()=>{const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok();}catch(e){$("msg").textContent="复制不了，请手动选中新稿";}ta.remove();};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();
};
if(C.length)setAct(act);upd();tags();list();pickUI();
}catch(e){root.dataset.ready="";root.textContent="对照稿出错了，把这句话发给 Claude："+(e&&e.message?e.message:String(e));}
};
