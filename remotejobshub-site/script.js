const $=s=>document.querySelector(s);
const jobs=window.JOBS||[], links=window.PLATFORM_LINKS||{};
let category="All";
const profile=()=>JSON.parse(localStorage.getItem("rjh_profile")||"{}");
const saved=()=>JSON.parse(localStorage.getItem("rjh_saved")||"[]");
const applyUrl=j=>j.applyUrl||links[j.platform]||"";
function matchScore(j){const p=profile();if(!p.skills)return null;const mine=p.skills.toLowerCase().split(",").map(s=>s.trim()).filter(Boolean);if(!mine.length)return null;const hits=j.skills.filter(s=>mine.some(m=>s.toLowerCase().includes(m)||m.includes(s.toLowerCase()))).length;let score=Math.round(hits/Math.max(j.skills.length,1)*100);if(p.minPay&&j.pay>=+p.minPay)score=Math.min(100,score+10);return score}
function waShare(j){const text=`${j.title} — ${j.platform} · ${j.payLabel} · ${j.location}\nApply: ${applyUrl(j)||location.href}\nMore remote jobs: ${location.href}`;return "https://wa.me/?text="+encodeURIComponent(text)}
function card(j){const s=matchScore(j),isSaved=saved().includes(j.id),url=applyUrl(j);
 return `<article class="job"><div class="meta">${j.platform} · ${j.category} · ${j.posted}</div>
 <h3>${j.title}</h3><div class="pay">${j.payLabel}</div><div class="meta">🌍 ${j.location} · ${j.type}</div>
 ${s!==null?`<div class="match">${s}% match for you</div>`:""}
 <div class="tags">${j.skills.map(x=>`<span class="tag">${x}</span>`).join("")}</div>
 <div class="actions">${url?`<a class="btn apply" href="${url}" target="_blank" rel="noopener">Apply →</a>`:`<span class="btn apply" style="opacity:.55">Link soon</span>`}
 <button class="icon-btn" onclick="openJob(${j.id})">Details</button>
 <button class="icon-btn" onclick="toggleSave(${j.id})" title="Save">${isSaved?"🔖":"☆"}</button>
 <a class="icon-btn" href="${waShare(j)}" target="_blank" rel="noopener" title="Share on WhatsApp">Share on WhatsApp</a></div></article>`}
function render(){
 const q=$("#search").value.toLowerCase(),pf=$("#platformFilter").value,sf=$("#skillFilter").value,min=+$("#payFilter").value,sort=$("#sort").value;
 let list=jobs.filter(j=>(category==="All"||j.category===category)&&(!pf||j.platform===pf)&&(!sf||j.skills.includes(sf))&&j.pay>=min&&(!q||JSON.stringify(j).toLowerCase().includes(q)));
 list.sort((a,b)=>sort==="pay"?b.pay-a.pay:sort==="match"?(matchScore(b)||0)-(matchScore(a)||0):b.posted.localeCompare(a.posted));
 $("#jobGrid").innerHTML=list.map(card).join("");$("#empty").hidden=list.length>0;
 $("#stats").textContent=`${jobs.length} live roles · ${new Set(jobs.map(j=>j.platform)).size} platforms · showing ${list.length}`;
 const sv=jobs.filter(j=>saved().includes(j.id));$("#savedGrid").innerHTML=sv.map(card).join("");$("#savedEmpty").style.display=sv.length?"none":"block";
}
window.toggleSave=id=>{let s=saved();s=s.includes(id)?s.filter(x=>x!==id):[...s,id];localStorage.setItem("rjh_saved",JSON.stringify(s));render()};
window.openJob=id=>{const j=jobs.find(x=>x.id===id),url=applyUrl(j);
 $("#modalBox").innerHTML=`<button class="icon-btn" style="float:right" onclick="document.querySelector('#modal').hidden=true">✕</button>
 <div class="meta">${j.platform} · ${j.category}</div><h2>${j.title}</h2><div class="pay">${j.payLabel}</div>
 <p class="meta">🌍 ${j.location} · ${j.type} · Posted ${j.posted}</p><p>${j.desc}</p>
 <div class="tags">${j.skills.map(x=>`<span class="tag">${x}</span>`).join("")}</div><br>
 <div class="actions">${url?`<a class="btn apply" href="${url}" target="_blank" rel="noopener">Apply on ${j.platform} →</a>`:`<span class="btn apply" style="opacity:.55">Link soon</span>`}
 <a class="icon-btn" href="${waShare(j)}" target="_blank" rel="noopener">Share on WhatsApp</a></div>`;
 $("#modal").hidden=false};
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")e.target.hidden=true});
// init filters/chips
["All",...new Set(jobs.map(j=>j.category))].forEach(c=>{const b=document.createElement("button");b.className="chip"+(c==="All"?" active":"");b.textContent=c;b.onclick=()=>{category=c;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render()};$("#chips").appendChild(b)});
[...new Set(jobs.map(j=>j.platform))].sort().forEach(p=>$("#platformFilter").insertAdjacentHTML("beforeend",`<option>${p}</option>`));
[...new Set(jobs.flatMap(j=>j.skills))].sort().forEach(p=>$("#skillFilter").insertAdjacentHTML("beforeend",`<option>${p}</option>`));
["search","platformFilter","skillFilter","payFilter","sort"].forEach(id=>$("#"+id).addEventListener("input",render));
// profile
const p=profile();Object.entries(p).forEach(([k,v])=>{if($("#profileForm")[k])$("#profileForm")[k].value=v});
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));localStorage.setItem("rjh_profile",JSON.stringify(data));$("#profileMsg").textContent="✅ Profile saved — jobs re-ranked by match. Tap 'Best match' sort.";$("#sort").value="match";render();location.hash="#jobs"});
// theme
const setTheme=t=>{document.documentElement.dataset.theme=t;localStorage.setItem("rjh_theme",t);$("#themeBtn").textContent=t==="dark"?"☀️":"🌙"};
setTheme(localStorage.getItem("rjh_theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("#themeBtn").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
render();
