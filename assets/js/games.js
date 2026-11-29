(()=>{
const $=s=>document.querySelector(s),box=$("#gameBox");if(!box||!window.ANIMALS)return;
const A=ANIMALS,rnd=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>[...a].sort(()=>Math.random()-.5);
const get=()=>{try{return+localStorage.getItem("aeGameBest")||0}catch{return 0}};
let game="photo",score=0,streak=0,best=get(),locked=false;
const sync=()=>{$("#gScore").textContent=score;$("#gStreak").textContent=streak;$("#gBest").textContent=best};
function hit(ok){locked=true;if(ok){score+=10+Math.min(streak,5)*2;streak++}else streak=0;if(score>best){best=score;try{localStorage.setItem("aeGameBest",best)}catch{}}sync()}
const pic=a=>`<img src="${a.img||a.image}" alt="Foto satwa yang harus ditebak" decoding="async" data-remote="${thumb(a.remoteImage||"",900)}" onerror="if(this.dataset.remote&&this.src!==this.dataset.remote){this.src=this.dataset.remote}else{this.style.display='none';this.parentElement.classList.add('fallback')}">`;
function photo(){
  locked=false;const a=rnd(A),opts=shuf([a,...shuf(A.filter(x=>x.group===a.group&&x.id!==a.id)).slice(0,3)]);
  box.innerHTML=`<div class="gPhoto"><div class="gImg animalImg">${pic(a)}</div><div><h4>Satwa apakah ini?</h4><p class="gHint">Petunjuk: hidup di <b>${a.region}</b>, kelompok <b>${a.group}</b>.</p><div class="gOpts">${opts.map(o=>`<button data-id="${o.id}">${o.name}</button>`).join("")}</div><p class="gMsg" aria-live="polite"></p><button class="outline gNext" hidden>Soal berikutnya →</button></div></div>`;
  box.querySelector(".gOpts").onclick=e=>{const b=e.target.closest("button");if(!b||locked)return;const ok=b.dataset.id===a.id;hit(ok);
    box.querySelectorAll(".gOpts button").forEach(x=>{x.disabled=true;if(x.dataset.id===a.id)x.classList.add("correct")});if(!ok)b.classList.add("wrong");
    box.querySelector(".gMsg").textContent=(ok?"Tepat! ":"Belum tepat. Jawabannya "+a.name+". ")+a.fact;box.querySelector(".gNext").hidden=false};
  box.querySelector(".gNext").onclick=photo;
}
function tf(){
  locked=false;const a=rnd(A.filter(x=>x.region.length<24)),truth=Math.random()<.5,other=rnd(A.filter(x=>x.region!==a.region&&x.region.length<24)).region,shown=truth?a.region:other;
  box.innerHTML=`<div class="gTf"><h4>Benar atau salah?</h4><p class="gStmt"><b>${a.name}</b> ditemukan di <b>${shown}</b>.</p><div class="gOpts two"><button data-v="1">Benar</button><button data-v="0">Salah</button></div><p class="gMsg" aria-live="polite"></p><button class="outline gNext" hidden>Soal berikutnya →</button></div>`;
  box.querySelector(".gOpts").onclick=e=>{const b=e.target.closest("button");if(!b||locked)return;const ok=(b.dataset.v==="1")===truth;hit(ok);
    box.querySelectorAll(".gOpts button").forEach(x=>{x.disabled=true;if((x.dataset.v==="1")===truth)x.classList.add("correct")});if(!ok)b.classList.add("wrong");
    box.querySelector(".gMsg").textContent=(ok?"Benar! ":"Kurang tepat. ")+a.name+" tercatat di "+a.region+". "+a.fact;box.querySelector(".gNext").hidden=false};
  box.querySelector(".gNext").onclick=tf;
}
function memory(){
  const pool=shuf(A.filter(x=>x.region.length<22&&x.name.length<22)),pick=[];
  for(const x of pool){if(pick.length<6&&!pick.some(y=>y.region===x.region))pick.push(x)}
  const cards=shuf(pick.flatMap(x=>[{k:x.id,t:x.name,type:"Satwa"},{k:x.id,t:x.region,type:"Wilayah"}]));let open=[],moves=0,done=0;
  box.innerHTML=`<div class="gMem"><h4>Pasangkan satwa dengan wilayahnya</h4><p class="gHint">Langkah: <b id="mMoves">0</b> · Cocok: <b id="mDone">0</b>/${pick.length}</p><div class="memGrid">${cards.map((c,i)=>`<button class="memCard" data-i="${i}"><span class="front">?</span><span class="back"><small>${c.type}</small>${c.t}</span></button>`).join("")}</div><p class="gMsg" aria-live="polite"></p><button class="outline gNext">Acak ulang ↻</button></div>`;
  box.querySelector(".gNext").onclick=memory;
  box.querySelector(".memGrid").onclick=e=>{const b=e.target.closest(".memCard");if(!b||locked||b.classList.contains("flip")||b.classList.contains("ok"))return;
    b.classList.add("flip");open.push(b);if(open.length<2)return;moves++;$("#mMoves").textContent=moves;
    const[x,y]=open;if(cards[x.dataset.i].k===cards[y.dataset.i].k){x.classList.add("ok");y.classList.add("ok");open=[];done++;$("#mDone").textContent=done;score+=15;streak++;if(score>best){best=score;try{localStorage.setItem("aeGameBest",best)}catch{}}sync();
      if(done===pick.length)box.querySelector(".gMsg").textContent="Hebat! Semua pasangan ketemu dalam "+moves+" langkah."}
    else{locked=true;streak=0;sync();setTimeout(()=>{x.classList.remove("flip");y.classList.remove("flip");open=[];locked=false},850)}};
}
const run={photo,tf,memory};
$("#gameTabs").onclick=e=>{const b=e.target.closest("[data-game]");if(!b)return;game=b.dataset.game;document.querySelectorAll("#gameTabs button").forEach(x=>x.classList.toggle("on",x===b));run[game]()};
sync();photo();
})();
