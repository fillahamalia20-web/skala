const locations = [
 {name:"Candi Jawi",area:"Prigen",icon:"🏛️",desc:"Candi bersejarah peninggalan masa Singhasari yang berada di Kecamatan Prigen.",type:"JARAK SEBENARNYA",question:"Pada peta berskala 1 : 50.000, jarak Candi Jawi ke pos penjaga adalah 4 cm. Berapa jarak sebenarnya dalam kilometer?",hint:"Jarak sebenarnya = jarak peta × penyebut skala. Hasil cm ubah ke km (100.000 cm = 1 km).",answer:2,unit:"km",explain:"4 × 50.000 = 200.000 cm = 2 km."},
 {name:"Candi Gunung Gangsir",area:"Beji",icon:"🛕",desc:"Situs candi bersejarah yang menjadi salah satu tujuan wisata sejarah Kabupaten Pasuruan.",type:"JARAK PADA PETA",question:"Jarak sebenarnya antara dua titik adalah 3 km. Jika skala peta 1 : 100.000, berapa jarak pada peta dalam cm?",hint:"Jarak peta = jarak sebenarnya ÷ penyebut skala. Ubah 3 km menjadi cm terlebih dahulu.",answer:3,unit:"cm",explain:"3 km = 300.000 cm. Jarak peta = 300.000 ÷ 100.000 = 3 cm."},
 {name:"Danau Ranu Grati",area:"Grati",icon:"🏞️",desc:"Danau alam di Grati dengan panorama pegunungan Tengger.",type:"MENENTUKAN SKALA",question:"Jarak dua tempat pada peta adalah 5 cm. Jarak sebenarnya 5 km. Tentukan skalanya dalam bentuk 1 : n.",hint:"Skala = jarak pada peta ÷ jarak sebenarnya. Samakan satuan menjadi cm, lalu sederhanakan.",answer:100000,unit:"",explain:"5 km = 500.000 cm. Skala = 5 : 500.000 = 1 : 100.000."},
 {name:"Kebun Raya Purwodadi",area:"Purwodadi",icon:"🌳",desc:"Kawasan konservasi tumbuhan dan wisata edukasi di Purwodadi.",type:"JARAK SEBENARNYA",question:"Pada peta berskala 1 : 25.000, jarak Kebun Raya ke gerbang peta adalah 8 cm. Berapa jarak sebenarnya dalam kilometer?",hint:"Kalikan 8 cm dengan 25.000, lalu ubah cm ke km.",answer:2,unit:"km",explain:"8 × 25.000 = 200.000 cm = 2 km."},
 {name:"Air Terjun Kakek Bodo",area:"Prigen",icon:"💦",desc:"Air terjun di kawasan Tretes, Prigen. Tujuan terakhir sebelum menuju harta karun!",type:"JARAK PADA PETA",question:"Jarak sebenarnya dari pos petualang ke air terjun adalah 7,5 km. Skala peta 1 : 150.000. Berapa jarak pada peta dalam cm?",hint:"Ubah 7,5 km menjadi cm, kemudian bagi dengan 150.000.",answer:5,unit:"cm",explain:"7,5 km = 750.000 cm. Jarak peta = 750.000 ÷ 150.000 = 5 cm."}
];
let current=0, score=0, completed=[], player="Penjelajah", soundOn=true, answered=false;
const $=id=>document.getElementById(id);
function show(id){["homeScreen","gameScreen","finishScreen"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function beep(freq=540,duration=.12){if(!soundOn)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=freq;g.gain.value=.045;o.start();o.stop(c.currentTime+duration);}catch(e){}}
function toast(msg){$("toast").textContent=msg;$("toast").classList.remove("hidden");setTimeout(()=>$("toast").classList.add("hidden"),2300);}
function start(){player=$("playerName").value.trim()||"Penjelajah";current=0;score=0;completed=[];$("greetingName").textContent=player;$("score").textContent="0";show("gameScreen");render();}
function render(){const d=locations[current];answered=false;$("missionContent").innerHTML=`
 <p class="eyebrow">TITIK PETUALANGAN ${current+1} DARI 5</p>
 <h3 class="mission-location">${d.icon} ${d.name}</h3><p class="location-desc">📍 ${d.area} • ${d.desc}</p>
 <div class="challenge"><span class="challenge-type">${d.type}</span><p class="question">${d.question}</p>
 <div class="formula-hint">📘 <b>Petunjuk:</b> ${d.hint}</div>
 <div class="answer-row"><input id="answerInput" type="number" step="any" inputmode="decimal" placeholder="Tulis jawaban (${d.unit||'nilai n'})" aria-label="Jawaban"><button id="checkBtn">CEK</button></div>
 <button class="hint-btn" id="showHint">💡 Tampilkan petunjuk lagi</button>
 <div class="feedback" id="feedback" aria-live="polite"></div><div id="nextSlot"></div></div>`;
 document.querySelectorAll(".map-place").forEach((el,i)=>{el.classList.toggle("active",i===current);el.classList.toggle("done",completed.includes(i));el.querySelector(".place-icon").textContent=completed.includes(i)?"★":locations[i].icon;});
 $("progressText").textContent=`${completed.length}/5 lokasi`;$("progressBar").style.width=`${completed.length/5*100}%`;$("keyCount").textContent=completed.length;
 $("checkBtn").addEventListener("click",check);$("answerInput").addEventListener("keydown",e=>{if(e.key==="Enter")check()});$("showHint").addEventListener("click",()=>toast(d.hint));$("answerInput").focus();
}
function check(){if(answered)return;const d=locations[current],input=$("answerInput"),v=Number(input.value),f=$("feedback");if(input.value.trim()===""){f.textContent="Masukkan jawaban terlebih dahulu, ya.";f.className="feedback bad";return;}
 if(Math.abs(v-d.answer)<0.0001){answered=true;score+=100;completed.push(current);$("score").textContent=score;f.textContent=`Benar! ${d.explain} Kamu mendapat 100 poin dan 1 kunci.`;f.className="feedback good";beep(760,.18);$("checkBtn").disabled=true;$("answerInput").disabled=true;$("nextSlot").innerHTML=`<button class="next-btn" id="nextBtn">${current===4?"BUKA PETI HARTA KARUN":"LANJUTKAN PETUALANGAN"} ➜</button>`;$("nextBtn").addEventListener("click",next);}
 else{f.textContent="Belum tepat. Coba periksa kembali rumus dan satuannya, lalu coba lagi!";f.className="feedback bad";beep(220,.18);}
}
function next(){current++;if(current>=locations.length){$("finalScore").textContent=score;$("finishMessage").textContent=`Luar biasa, ${player}! Kamu berhasil mengunjungi lima tempat dan menemukan harta karun dengan skor ${score}.`;show("finishScreen");beep(880,.35);}else render();}
$("startBtn").addEventListener("click",start);$("playerName").addEventListener("keydown",e=>{if(e.key==="Enter")start()});$("restartBtn").addEventListener("click",()=>{show("homeScreen");$("playerName").value=player;});$("soundToggle").addEventListener("click",()=>{soundOn=!soundOn;$("soundToggle").textContent=soundOn?"🔊":"🔇";toast(soundOn?"Suara aktif":"Suara dimatikan");});
