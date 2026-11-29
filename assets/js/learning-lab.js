(() => {
 const $ = s => document.querySelector(s);
 const regions = ["Hutan hujan tropis","Savana dan hutan musim","Padang lamun dan perairan pesisir","Hutan mangrove dan rawa","Terumbu karang"];
 const facts = [
  ["Kasuari membantu hutan","Kasuari memakan buah dan dapat membantu menyebarkan biji ke berbagai bagian hutan.","KASUARI • PAPUA","kasuari"],
  ["Dugong dan padang lamun","Dugong bergantung pada padang lamun sebagai sumber makanan. Menjaga lamun berarti ikut menjaga habitatnya.","DUGONG • LAUT","dugong"],
  ["Komodo punya penciuman tajam","Komodo menggunakan lidah bercabang untuk menangkap partikel bau di udara.","KOMODO • NUSA TENGGARA","komodo"],
  ["Mangrove adalah rumah penting","Akar mangrove menjadi tempat berlindung dan area asuhan bagi berbagai organisme.","EKOSISTEM PESISIR","bekantan"],
  ["Kuda laut jantan mengerami telur","Pada kuda laut, jantan membawa telur dalam kantong khusus hingga berkembang.","KUDA LAUT • LAUT","kuda-laut"]
 ];
 const day = Math.floor(Date.now()/86400000) % facts.length, f=facts[day];
 if($("#dailyFactTitle")){$("#dailyFactTitle").textContent=f[0];$("#dailyFactText").textContent=f[1];$("#dailyFactMeta").textContent=f[2];const animal=ANIMALS.find(a=>a.id===f[3]);const photo=$("#dailyFactImage");if(animal&&photo){photo.src=animal.img||animal.image;photo.alt=animal.name;photo.dataset.remote=thumb(animal.remoteImage||"",900);photo.onerror=function(){if(this.dataset.remote&&this.src!==this.dataset.remote)this.src=this.dataset.remote;else this.style.display="none"}}}
 const H={hut:"Hutan hujan tropis",sav:"Savana dan hutan musim",lam:"Padang lamun dan perairan pesisir",man:"Hutan mangrove dan rawa",ter:"Terumbu karang",dal:"Laut dalam dan samudra terbuka",air:"Sungai dan rawa air tawar",gun:"Hutan pegunungan"};
 const pool=[...Object.values(H),"Gurun pasir","Padang salju"];
 const bank=[
  ["harimau","hut","Harimau Sumatra hidup di berbagai tipe hutan di Sumatra."],
  ["orangutan","hut","Orangutan hidup di kanopi hutan hujan Kalimantan dan Sumatra."],
  ["cenderawasih","hut","Beragam spesies cenderawasih hidup di hutan tropis Papua dan sekitarnya."],
  ["kuskus-beruang","hut","Kuskus beruang memanjat kanopi hutan tropis Sulawesi."],
  ["komodo","sav","Komodo hidup di savana, hutan musim, dan kawasan kering di Nusa Tenggara."],
  ["rusa-timor","sav","Rusa timor menyukai padang rumput, savana, dan hutan terbuka."],
  ["banteng","sav","Banteng banyak ditemukan di hutan terbuka, padang rumput, dan hutan musim."],
  ["kakatua-sumba","sav","Kakatua sumba hidup di hutan musim dan savana berpohon di Pulau Sumba."],
  ["walabi","sav","Walabi menyukai padang rumput, savana, dan hutan terbuka."],
  ["dugong","lam","Dugong mencari makan di padang lamun perairan pesisir."],
  ["penyu","lam","Penyu hijau memakan lamun di perairan pesisir yang dangkal."],
  ["kuda-laut","lam","Kuda laut berlindung di padang lamun, mangrove, dan terumbu karang."],
  ["bekantan","man","Bekantan banyak hidup di mangrove, rawa, dan hutan riparian Kalimantan."],
  ["buaya-muara","man","Buaya muara hidup di muara, mangrove, sungai, dan pesisir."],
  ["kepiting-bakau","man","Kepiting bakau tinggal di antara akar hutan mangrove."],
  ["ikan-badut","ter","Ikan badut berlindung di anemon laut pada terumbu karang dangkal."],
  ["bintang-laut","ter","Bintang laut mahkota duri hidup di terumbu karang tropis."],
  ["kima-raksasa","ter","Kima raksasa menempel di terumbu karang dan dasar laut dangkal."],
  ["paus-biru","dal","Paus biru menjelajah samudra terbuka dan perairan dalam."],
  ["ikan-mola","dal","Ikan mola-mola hidup di perairan laut terbuka."],
  ["ikan-arwana","air","Arwana asia hidup di sungai berarus lambat, rawa, dan danau hutan."],
  ["ikan-pelangi","air","Ikan pelangi Papua hidup di sungai jernih dan anak sungai."],
  ["ikan-toman","air","Ikan toman hidup di sungai, danau, dan rawa air tawar."],
  ["katak-merah","gun","Katak merah menyukai hutan pegunungan lembap dekat aliran air jernih."],
  ["landak-papua","gun","Landak Papua hidup di hutan pegunungan dan padang rumput dataran tinggi."]
 ].filter(b=>ANIMALS.some(a=>a.id===b[0])).sort(()=>Math.random()-.5);
 let cur=null;
 const build=b=>{const a=ANIMALS.find(x=>x.id===b[0]),ok=H[b[1]],wrong=pool.filter(x=>x!==ok).sort(()=>Math.random()-.5).slice(0,2),h=[ok,...wrong].sort(()=>Math.random()-.5);return{id:b[0],animal:a.name,habitats:h,correct:h.indexOf(ok),why:b[2]}};
 let matchIndex=0, matchDone=false;
 function renderMatch(){
  const m=cur=build(bank[matchIndex%bank.length]);matchDone=false;
  $("#matchAnimal").textContent=m.animal;$("#matchFeedback").textContent="";const animal=ANIMALS.find(a=>a.id===m.id),photo=$("#matchAnimalImage");if(animal&&photo){photo.src=animal.img||animal.image;photo.alt=animal.name;photo.dataset.remote=thumb(animal.remoteImage||"",900);photo.onerror=function(){if(this.dataset.remote&&this.src!==this.dataset.remote)this.src=this.dataset.remote;else this.style.display="none"};photo.style.display="block"}
  $("#matchOptions").innerHTML=m.habitats.map((h,i)=>`<button data-match="${i}">${h}</button>`).join("");
 }
 $("#matchOptions")?.addEventListener("click",e=>{
  const b=e.target.closest("[data-match]");if(!b||matchDone)return;matchDone=true;
  const m=cur,ok=+b.dataset.match===m.correct;
  [...$("#matchOptions").children].forEach((x,i)=>{x.disabled=true;if(i===m.correct)x.classList.add("correct");else if(i===+b.dataset.match)x.classList.add("wrong")});
  $("#matchFeedback").textContent=(ok?"Tepat! ":"Belum tepat. ")+m.why;
 });
 $("#nextMatch")?.addEventListener("click",()=>{matchIndex++;renderMatch()});
 if($("#matchAnimal"))renderMatch();

 const key="animalExplorerFavorites";
 const getFav=()=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
 const saveFav=a=>{let fav=getFav();fav=fav.includes(a)?fav.filter(x=>x!==a):[...fav,a];localStorage.setItem(key,JSON.stringify(fav));renderFav();return fav.includes(a)};
 function renderFav(){
  const fav=getFav(),target=$("#savedAnimals");if(!target)return;
  if(!fav.length){target.innerHTML="<span>Belum ada satwa tersimpan.</span>";return}
  target.innerHTML=fav.map(id=>{const a=ANIMALS.find(x=>x.id===id);return a?`<article class="favorite-item"><img src="${a.img||a.image}" alt="${a.name}" loading="lazy" data-remote="${thumb(a.remoteImage||'',400)}" onerror="if(this.dataset.remote&&this.src!==this.dataset.remote){this.src=this.dataset.remote}else{this.style.display='none'}"><div><b>${a.name}</b><small>${a.group} • ${a.region}</small><button data-remove="${id}" aria-label="Hapus ${a.name} dari favorit">Hapus</button></div></article>`:""}).join("");
 }
 $("#savedAnimals")?.addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){saveFav(b.dataset.remove)}});
 // Add a save/unsave control to the currently opened animal detail modal.
 const detailHost=$("#animalDetail");
 if(detailHost){
  const observer=new MutationObserver(()=>{
   const title=detailHost.querySelector("h2");if(!title||detailHost.querySelector("[data-fav]"))return;
   const a=ANIMALS.find(x=>x.name===title.textContent);if(!a)return;
   const btn=document.createElement("button");btn.className="button button-outline fav-button";btn.dataset.fav=a.id;
   const update=()=>{btn.textContent=getFav().includes(a.id)?" Tersimpan di favorit":" Simpan ke favorit"};
   update();btn.addEventListener("click",()=>{saveFav(a.id);update()});detailHost.appendChild(btn);
  });
  observer.observe(detailHost,{childList:true,subtree:true});
 }
 renderFav();
})();