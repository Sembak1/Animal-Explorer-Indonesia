(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let filter="Semua",limit=6;
const img=a=>`<div class="animalImg"><img src="${a.img||a.image}" alt="${a.name}" loading="lazy" decoding="async" data-remote="${thumb(a.remoteImage||'',900)}" onerror="if(this.dataset.remote && this.src!==this.dataset.remote){this.src=this.dataset.remote}else{this.style.display='none';this.parentElement.classList.add('fallback')}"><small>${a.region}</small></div>`;
function render(){let q=$("#search").value.toLowerCase();let list=ANIMALS.filter(a=>(filter==="Semua"||a.group===filter)&&`${a.name} ${a.sci} ${a.region}`.toLowerCase().includes(q));$("#cards").innerHTML=list.slice(0,limit).map(a=>`<button class="card" data-id="${a.id}">${img(a)}<div class="cardBody"><small>${a.group.toUpperCase()} • ${a.region.toUpperCase()}</small><h3>${a.name}</h3><p>${a.desc}</p><b>Kenali satwa ↗</b></div></button>`).join("")||"<p>Satwa tidak ditemukan. Coba kata kunci lain.</p>";$("#showAll").hidden=list.length<=limit}
function detail(id){let a=ANIMALS.find(x=>x.id===id);$("#animalDetail").innerHTML=`${img(a)}<div class="detail"><small>${a.group.toUpperCase()} • ${a.region.toUpperCase()}</small><h2>${a.name}</h2><i>${a.sci}</i><p>${a.desc}</p><h4>Habitat</h4><p>${a.habitat}</p><h4>Makanan</h4><p>${a.food}</p><h4>Fakta menarik</h4><p>${a.fact}</p><h4>Status konservasi</h4><p><b>${a.status}</b></p><small>Status konservasi dapat berubah. Periksa sumber resmi terbaru sebelum publikasi.</small></div>`;$("#animalModal").classList.add("show")}
$("#filters").onclick=e=>{let b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;$$("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));limit=6;render()};
$("#search").oninput=()=>{limit=ANIMALS.length;render()};$("#cards").onclick=e=>{let b=e.target.closest("[data-id]");if(b)detail(b.dataset.id)};$("#showAll").onclick=()=>{limit=ANIMALS.length;render()};
const close=()=>$$(".overlay").forEach(x=>x.classList.remove("show"));$$("[data-close],[data-qclose]").forEach(b=>b.onclick=close);$$(".overlay").forEach(o=>o.onclick=e=>{if(e.target===o)close()});document.onkeydown=e=>{if(e.key==="Escape")close()};
const regions={
  "Sumatra":["Harimau Sumatra","Predator penting di hutan Sumatra.","assets/images/harimau.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Sumatran_Tiger_Berlin_Tierpark.jpg"],
  "Jawa dan Bali":["Elang Jawa","Raptor endemik Pulau Jawa yang menghuni kawasan hutan.","assets/images/elang-jawa.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Javan_hawk_eagle_(Nisaetus_bartelsi).jpg"],
  "Kalimantan":["Orangutan Kalimantan","Primata penghuni kanopi hutan hujan dan rawa gambut.","assets/images/orangutan.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Orangutan_(Pongo_pygmaeus)_in_Borneo.jpg"],
  "Sulawesi":["Maleo","Burung endemik Sulawesi dengan perilaku penetasan telur yang unik.","assets/images/maleo.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Maleo_(Macrocephalon_maleo).jpg"],
  "Nusa Tenggara":["Komodo","Kadal besar yang hidup di beberapa pulau Nusa Tenggara.","assets/images/komodo.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Komodo_dragon_(Varanus_komodoensis).jpg"],
  "Maluku":["Kakatua Seram","Kakatua endemik Pulau Seram dengan jambul merah muda.","assets/images/kakatua-seram.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Salmon-crested_cockatoo_(Cacatua_moluccensis).jpg"],
  "Papua":["Cenderawasih Merah","Burung khas Raja Ampat dengan bulu hias yang mencolok.","assets/images/cenderawasih.jpg","https://commons.wikimedia.org/wiki/Special:FilePath/Red_bird_of_paradise_(Paradisaea_rubra).jpg"]
};
$$("[data-region]").forEach(b=>b.onclick=()=>{
  const region=b.dataset.region, r=regions[region];
  $$("[data-region]").forEach(x=>x.classList.toggle("active",x===b));
  $("#regionAnimal").textContent=r[0];$("#regionDesc").textContent=r[1];
  const photo=$("#regionAnimalImage");
  if(photo){
    photo.style.display="block";photo.src=r[2];photo.dataset.remote=thumb(r[3],1200);photo.alt=r[0];
    photo.onerror=function(){
      if(this.dataset.remote && this.src!==this.dataset.remote){this.src=this.dataset.remote}
      else{this.style.display="none";this.parentElement.classList.add("photo-missing")}
    };
  }
  renderMapRegion(region);
  document.querySelector("#peta").scrollIntoView({behavior:"smooth",block:"start"});
});
// Peta geografis Leaflet + GeoJSON lokal: pilih pulau/wilayah untuk melihat satwa.
const mapRegions={
  "Sumatra":{icon:"",desc:"Fauna yang tercatat di Sumatra dan pulau-pulau sekitarnya."},
  "Jawa dan Bali":{icon:"",desc:"Satwa yang tersebar di Pulau Jawa, Bali, dan pulau-pulau terdekat."},
  "Kalimantan":{icon:"",desc:"Fauna hutan hujan, rawa gambut, sungai, dan kawasan pesisir Kalimantan."},
  "Sulawesi":{icon:"",desc:"Satwa khas Sulawesi, termasuk sejumlah spesies endemik."},
  "Nusa Tenggara":{icon:"",desc:"Satwa kepulauan Nusa Tenggara, dari savana hingga kawasan pesisir."},
  "Maluku":{icon:"",desc:"Fauna kepulauan Maluku, termasuk burung dan mamalia berkantung."},
  "Papua":{icon:"",desc:"Satwa Papua dan pulau-pulau sekitarnya, termasuk cenderawasih dan kanguru pohon."},
  "Perairan Indonesia":{icon:"",desc:"Satwa laut, pesisir, terumbu karang, dan perairan Indonesia."}
};
let selectedMapRegion=null, indonesiaMap=null, indonesiaGeoLayer=null;
function matchesRegion(a,r){
  const v=(a.region||"").toLowerCase();
  const aliases={
    "Sumatra":["sumatra","indonesia bagian barat"],
    "Jawa dan Bali":["jawa","bali"],
    "Kalimantan":["kalimantan","sungai mahakam"],
    "Sulawesi":["sulawesi"],
    "Nusa Tenggara":["nusa tenggara","rote","flores","timor"],
    "Maluku":["maluku","tanimbar"],
    "Papua":["papua","raja ampat"],
    "Perairan Indonesia":["perair","laut","karang","pesisir","mangrove","pantai","lamun","laut dalam","jalur migrasi"]
  };
  if(r==="Perairan Indonesia") return a.group==="Satwa Air" || aliases[r].some(k=>v.includes(k));
  if(r==="Jawa dan Bali") return aliases[r].some(k=>v.includes(k));
  return aliases[r].some(k=>v.includes(k));
}
function renderMapRegion(r){
  selectedMapRegion=r; const info=mapRegions[r]; const list=ANIMALS.filter(a=>matchesRegion(a,r));
  $("#mapRegionTitle").textContent=r;
  $("#mapRegionText").textContent=info.desc; $("#mapAnimalCount").textContent=list.length;
  $("#mapResultsTitle").textContent="Satwa di "+r; $("#mapResultsCount").textContent=list.length+" satwa";
  $("#mapCards").innerHTML=list.length?list.map(a=>`<button class="card map-animal-card" data-map-animal="${a.id}">${img(a)}<div class="cardBody"><small>${a.group.toUpperCase()} • ${a.region.toUpperCase()}</small><h3>${a.name}</h3><p>${a.desc}</p><b>Kenali satwa ↗</b></div></button>`).join(""):'<p class="map-empty">Belum ada data satwa yang cocok untuk wilayah ini.</p>';
  if(indonesiaGeoLayer) indonesiaGeoLayer.setStyle(feature=>({color:feature.properties.region===r?'#c76b35':'#68816b',weight:feature.properties.region===r?2.8:1.1,fillColor:feature.properties.region===r?'#e9a66d':'#8ea98a',fillOpacity:feature.properties.region===r?0.9:0.72}));
}
function resetMapRegion(){
  selectedMapRegion=null; $("#mapRegionTitle").textContent="Pilih pulau pada peta";
  $("#mapRegionText").textContent="Klik salah satu wilayah pada peta untuk melihat koleksi satwanya.";
  $("#mapAnimalCount").textContent=ANIMALS.length; $("#mapResultsTitle").textContent="Satwa pilihan wilayah";
  $("#mapResultsCount").textContent="Belum dipilih"; $("#mapCards").innerHTML='<p class="map-empty">Pilih pulau untuk menampilkan satwa di sini.</p>';
  if(indonesiaGeoLayer) indonesiaGeoLayer.setStyle({color:'#68816b',weight:1.1,fillColor:'#8ea98a',fillOpacity:0.72});
}
function initIndonesiaMap(){
  const host=$("#indonesiaLeafletMap"); if(!host || !window.L){if(host)host.innerHTML='<p class="map-error">Peta tidak dapat dimuat. Periksa koneksi internet untuk memuat Leaflet.</p>';return;}
  indonesiaMap=L.map(host,{scrollWheelZoom:false,zoomControl:true,minZoom:3,maxZoom:9}).setView([-2.4,118],4.2);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © Esri — Sources: Esri, GEBCO, NOAA, National Geographic',maxZoom:8}).addTo(indonesiaMap);
  fetch('assets/data/indonesia-land.geojson').then(res=>{if(!res.ok)throw new Error('GeoJSON tidak ditemukan');return res.json()}).then(data=>{
    indonesiaGeoLayer=L.geoJSON(data,{
      style:{color:'#68816b',weight:1.1,fillColor:'#8ea98a',fillOpacity:0.72},
      onEachFeature:(feature,layer)=>{
        const region=feature.properties.region;
        layer.bindTooltip(region,{sticky:true,direction:'top'});
        layer.on({click:()=>renderMapRegion(region),mouseover:e=>{if(!selectedMapRegion||selectedMapRegion!==region)e.target.setStyle({weight:2.2,fillColor:'#b7c79b',fillOpacity:.95});},mouseout:e=>{if(!selectedMapRegion||selectedMapRegion!==region)indonesiaGeoLayer.resetStyle(e.target);}});
      }
    }).addTo(indonesiaMap);
    indonesiaMap.fitBounds(indonesiaGeoLayer.getBounds(),{padding:[16,16]});
  }).catch(err=>{console.error(err);host.insertAdjacentHTML('beforeend','<div class="map-error">Data peta gagal dimuat. Pastikan folder assets/data ikut diekstrak.</div>')});
  setTimeout(()=>indonesiaMap.invalidateSize(),250);
}
$("#mapCards").onclick=e=>{const b=e.target.closest("[data-map-animal]");if(b)detail(b.dataset.mapAnimal)};
$("#mapReset").onclick=resetMapRegion;
$("#marineRegionBtn").onclick=()=>renderMapRegion('Perairan Indonesia');
initIndonesiaMap();
$("#mapAnimalCount").textContent=ANIMALS.length;
let qi=0,score=0,answered=false;function quiz(){qi=0;score=0;$("#quizModal").classList.add("show");question()}
function question(){answered=false;let q=QUIZ[qi];$("#quizContent").innerHTML=`<div class="qtop">WILDLIFE QUIZ <b>${qi+1} / ${QUIZ.length}</b></div><div class="progress"><span style="width:${qi/QUIZ.length*100}%"></span></div><small>PERTANYAAN ${qi+1}</small><h2>${q.q}</h2><div class="options">${q.a.map((x,i)=>`<button data-opt="${i}"><b>${"ABCD"[i]}</b>${x}</button>`).join("")}</div><div id="feedback"></div><button class="btn next" id="next" disabled>${qi===QUIZ.length-1?"Lihat hasil":"Pertanyaan berikutnya"} →</button>`;$$("[data-opt]").forEach(b=>b.onclick=()=>answer(+b.dataset.opt));$("#next").onclick=()=>{qi++;qi<QUIZ.length?question():result()}}
function answer(n){if(answered)return;answered=true;let q=QUIZ[qi],ok=n===q.c;if(ok)score++;$$("[data-opt]").forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");else if(i===n)b.classList.add("wrong")});$("#feedback").innerHTML=`<p class="feedback"><b>${ok?"Tepat sekali! ":"Belum tepat, yuk pelajari!"}</b><br>${q.w}</p>`;$("#next").disabled=false}
function result(){let pct=Math.round(score/QUIZ.length*100),best=Math.max(pct,+(localStorage.getItem("aeBest")||0));localStorage.setItem("aeBest",best);$("#quizContent").innerHTML=`<div class="result"><small>QUIZ COMPLETED</small><h2>Petualangan selesai!</h2><strong>${score}<small> / ${QUIZ.length}</small></strong><p>Nilai: ${pct}% · Skor terbaik: ${best}%</p><p>${pct>=80?"Hebat! Kamu mengenal satwa Indonesia dengan baik.":pct>=50?"Bagus! Terus jelajahi dan tambah pengetahuanmu.":"Terus belajar, setiap penjelajahan adalah awal yang baik!"}</p><button class="btn" id="retry">Coba lagi ↻</button><button class="plain" id="done">Kembali</button></div>`;$("#retry").onclick=quiz;$("#done").onclick=close}
$("#startQuiz").onclick=quiz;$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");$$("nav a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));$("#year").textContent=new Date().getFullYear();render();
$("#randomBtn").onclick=()=>{const a=ANIMALS[Math.floor(Math.random()*ANIMALS.length)];detail(a.id)};
window.aeMapFix=()=>{if(!indonesiaMap)return;indonesiaMap.invalidateSize();if(indonesiaGeoLayer)indonesiaMap.fitBounds(indonesiaGeoLayer.getBounds(),{padding:[16,16]})};})();