(()=>{
const V=[["home","Beranda"],["peta","Peta Persebaran"],["explore","Semua Satwa"],["belajar","Learning Lab"],["quiz","Kuis"],["protect","Konservasi"],["about","Tentang"]],ids=V.map(v=>v[0]);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cur=null;
function count(){$$("[data-count]").forEach(el=>{const to=+el.dataset.count,t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
function show(){
  let v=(location.hash||"#home").slice(1);if(!ids.includes(v))v="home";
  if(v===cur)return;cur=v;
  $$("[data-view]").forEach(el=>{const on=el.dataset.view===v;el.classList.toggle("view-hidden",!on);el.classList.remove("view-in");if(on){void el.offsetWidth;el.classList.add("view-in")}});
  $$("nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+v));
  const i=ids.indexOf(v);
  document.title=(i?V[i][1]+" · ":"")+"Animal Explorer Indonesia";
  window.scrollTo({top:0,behavior:"instant"});
  if(v==="home")count();
  if(v==="peta")setTimeout(()=>window.aeMapFix&&window.aeMapFix(),60);
}
window.addEventListener("hashchange",show);
document.addEventListener("click",e=>{const a=e.target.closest("a[href^='#']");if(a&&a.getAttribute("href")==="#"+cur){e.preventDefault();window.scrollTo({top:0,behavior:"smooth"})}});
show();
})();
