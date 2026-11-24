const layerData = {
  crust: {tag:"Lapisan paling luar", name:"Kerak Bumi", desc:"Lapisan paling luar dan paling tipis. Tersusun atas batuan padat dan relatif kaku.", comp:"Batuan padat"},
  mantle: {tag:"Lapisan paling tebal", name:"Mantel", desc:"Lapisan paling tebal yang tersusun terutama atas batuan silikat. Umumnya padat, tetapi dapat mengalami deformasi dan mengalir sangat lambat.", comp:"Batuan silikat"},
  outer: {tag:"Inti luar", name:"Inti Luar", desc:"Berwujud cair dan terutama tersusun atas besi dan nikel. Pergerakannya berperan dalam pembentukan medan magnet bumi.", comp:"Besi dan nikel cair"},
  inner: {tag:"Inti dalam", name:"Inti Dalam", desc:"Berwujud padat dan terutama tersusun atas besi dan nikel. Tekanan sangat tinggi mempertahankan kondisi padatnya.", comp:"Besi dan nikel padat"}
};

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.go;
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    document.getElementById(id)?.classList.add("active");
    document.querySelectorAll("#sideNav button").forEach(nav => nav.classList.toggle("active", nav.dataset.go === id));
    document.querySelector(".sidebar")?.classList.remove("open");
    window.scrollTo({top:0,behavior:"smooth"});
    updateProgress(id);
  });
});

const visited = new Set(["home"]);
function updateProgress(id) {
  visited.add(id);
  const sections = ["structure","phenomena","life","resilience","sdgs","palu","evaluate"];
  const percent = Math.round((visited.size / (sections.length + 1)) * 100);
  document.getElementById("progressText").textContent = percent + "%";
  document.getElementById("progressBar").style.width = percent + "%";
}

document.querySelector(".menu-button").addEventListener("click", event => {
  const sidebar = document.querySelector(".sidebar");
  sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", sidebar.classList.contains("open"));
});
document.querySelector(".back-top").addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
window.addEventListener("scroll", () => document.querySelector(".back-top").classList.toggle("show", window.scrollY > 500));

document.querySelectorAll("[data-layer]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-layer]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const data = layerData[button.dataset.layer];
    document.getElementById("layerTag").textContent = data.tag;
    document.getElementById("layerName").textContent = data.name;
    document.getElementById("layerDescription").textContent = data.desc;
    document.getElementById("layerComposition").textContent = data.comp;
  });
});

const plateResults = {
  convergent: {title:"Konvergen", text:"Dua lempeng mendekat, membentuk zona subduksi, palung laut, gunung api, gempa, dan pegunungan.", className:"convergent"},
  divergent: {title:"Divergen", text:"Dua lempeng bergerak menjauh sehingga terbentuk kerak baru, punggung tengah samudra, aktivitas vulkanik, dan gempa dangkal.", className:"divergent"},
  transform: {title:"Transform", text:"Lempeng bergerak mendatar melewati satu sama lain, membentuk aktivitas patahan dan akumulasi tegangan yang dapat menghasilkan gempa.", className:"transform"}
};
document.querySelectorAll("[data-plate]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-plate]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const data = plateResults[button.dataset.plate];
    const animation = document.getElementById("plateAnimation");
    animation.className = "plate-animation " + data.className;
    document.getElementById("plateResultTitle").textContent = data.title;
    document.getElementById("plateResultText").textContent = data.text;
  });
});

document.querySelectorAll(".phenomenon-card").forEach(card => {
  card.addEventListener("click", () => {
    const detail = document.getElementById("phenomenonDetail");
    detail.textContent = card.querySelector("h3").textContent + ": " + card.dataset.detail;
  });
});

document.querySelectorAll(".wave-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".wave-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
  });
});

const canvas = document.getElementById("waveCanvas");
const ctx = canvas.getContext("2d");
let waveType = "P", waveFrame = 0;
function drawWave() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle="#082b46"; ctx.fillRect(0,0,w,h);
  ctx.strokeStyle="rgba(255,255,255,.12)";
  for(let x=0;x<w;x+=60){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
  ctx.strokeStyle="#69b8dc"; ctx.lineWidth=5; ctx.beginPath();
  for(let x=0;x<w;x++){
    let y=h/2;
    if(waveType==="P") y += Math.sin((x-waveFrame)/18)*22;
    if(waveType==="S") y += Math.sin((x-waveFrame)/26)*46;
    if(waveType==="L") y += Math.sin((x-waveFrame)/35)*Math.sin(x/80)*55;
    x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
  }
  ctx.stroke();
  ctx.fillStyle="#f6a62d";ctx.beginPath();ctx.arc((waveFrame%w),h/2,7,0,Math.PI*2);ctx.fill();
  waveFrame += 3;
  requestAnimationFrame(drawWave);
}
drawWave();
document.querySelectorAll("[data-wave-sim]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-wave-sim]").forEach(item => item.classList.remove("active"));
    button.classList.add("active"); waveType=button.dataset.waveSim;
  });
});

let tsunamiTimer, tsunamiStepIndex=0;
const tsunamiSteps=[
"1. Gangguan dasar laut memicu perpindahan massa air.",
"2. Massa air bergerak secara tiba-tiba dan gelombang menyebar.",
"3. Gelombang melintasi laut dengan amplitudo rendah.",
"4. Gelombang mendekati pantai dan kedalaman laut berkurang.",
"5. Gelombang meninggi ketika memasuki perairan dangkal.",
"6. Gelombang mencapai daratan."
];
document.querySelectorAll("[data-tsunami]").forEach(button => {
  button.addEventListener("click", () => {
    const stage=document.querySelector(".tsunami-sim"), action=button.dataset.tsunami;
    if(action==="start"){
      stage.classList.remove("paused");stage.classList.add("running");clearInterval(tsunamiTimer);tsunamiStepIndex=0;
      tsunamiTimer=setInterval(()=>{tsunamiStepIndex=(tsunamiStepIndex+1)%tsunamiSteps.length;document.getElementById("tsunamiStep").textContent=tsunamiSteps[tsunamiStepIndex];},1400);
    }else if(action==="pause"){clearInterval(tsunamiTimer);stage.classList.add("paused")}
    else{clearInterval(tsunamiTimer);stage.classList.remove("running","paused");tsunamiStepIndex=0;document.getElementById("tsunamiStep").textContent=tsunamiSteps[0]}
  });
});

document.getElementById("landslideStart").addEventListener("click", () => {
  document.getElementById("slopeStage").classList.remove("active");
  requestAnimationFrame(()=>document.getElementById("slopeStage").classList.add("active"));
});

const resilienceData={
 social:{title:"Komponen Sosial",text:"Kerja sama, komunikasi, dan gotong royong membantu masyarakat mengenali bahaya dan bertindak bersama."},
 economic:{title:"Komponen Ekonomi",text:"Kemampuan ekonomi masyarakat menentukan kecepatan pemulihan dan proses pembangunan kembali setelah bencana."},
 infra:{title:"Komponen Infrastruktur",text:"Bangunan aman, fasilitas kesehatan, jalur evakuasi, dan sistem peringatan dini memperkuat kesiapsiagaan."},
 institution:{title:"Komponen Kelembagaan",text:"Pemerintah, organisasi masyarakat, dan lembaga kebencanaan berperan dalam koordinasi mitigasi dan pemulihan."}
};
document.querySelectorAll("[data-resilience]").forEach(button=>{
  button.addEventListener("click",()=>{
    const data=resilienceData[button.dataset.resilience];
    document.getElementById("resilienceDetail").innerHTML=`<strong>${data.title}</strong><p>${data.text}</p>`;
  });
});

const sdgData={
1:{tag:"SDG 1",title:"Tanpa Kemiskinan",text:"Mengurangi kerentanan dan dampak ekonomi rumah tangga akibat bencana."},
11:{tag:"SDG 11",title:"Kota dan Permukiman Berkelanjutan",text:"Peta bahaya, penilaian risiko, penataan ruang, dan permukiman tangguh mendukung Target 11.b tentang pengelolaan risiko bencana secara holistik."},
13:{tag:"SDG 13",title:"Penanganan Perubahan Iklim",text:"Memperkuat kapasitas adaptasi dan ketahanan terhadap bahaya alam. Gempa tektonik bukan disebabkan oleh perubahan iklim."},
15:{tag:"SDG 15",title:"Ekosistem Daratan",text:"Pengelolaan dan pemulihan lahan serta ekosistem membantu mengurangi dampak dan mendukung ketahanan lingkungan."}
};
document.querySelectorAll("[data-sdg]").forEach(button=>{
  button.addEventListener("click",()=>{
    const data=sdgData[button.dataset.sdg];
    document.getElementById("sdgDetail").innerHTML=`<span>${data.tag}</span><h3>${data.title}</h3><p>${data.text}</p>`;
  });
});

document.querySelectorAll("[data-location]").forEach(button=>{
  button.addEventListener("click",()=>{
    const [title,text]=button.dataset.location.split(": ");
    document.getElementById("locationDetail").innerHTML=`<strong>${title}</strong><p>${text}</p>`;
  });
});

const liqStages=[
{title:"1. Tanah jenuh air",text:"Butiran tanah saling menopang dan air mengisi ruang antarbutir.",className:""},
{title:"2. Guncangan gempa",text:"Getaran menyebabkan butiran bergerak dan tekanan air pori meningkat.",className:"shake"},
{title:"3. Tegangan efektif turun",text:"Tekanan air pori mengurangi gaya antarbutir tanah.",className:"shake"},
{title:"4. Deformasi besar",text:"Tanah kehilangan kekuatan geser dan berubah seperti lumpur.",className:"flow"},
{title:"5. Dampak",text:"Tanah mengalami penurunan atau pergeseran yang merusak bangunan.",className:"flow"}
];
let liqIndex=0;
function renderLiq(){
  const data=liqStages[liqIndex],column=document.getElementById("soilColumn");
  column.className="soil-column "+data.className;
  document.getElementById("liqStageTitle").textContent=data.title;
  document.getElementById("liqStageText").textContent=data.text;
}
document.getElementById("liqPrev").addEventListener("click",()=>{liqIndex=Math.max(0,liqIndex-1);renderLiq()});
document.getElementById("liqNext").addEventListener("click",()=>{liqIndex=Math.min(liqStages.length-1,liqIndex+1);renderLiq()});
document.getElementById("liqReset").addEventListener("click",()=>{liqIndex=0;renderLiq()});

document.querySelectorAll(".eval-tab").forEach(tab=>{
  tab.addEventListener("click",()=>{
    document.querySelectorAll(".eval-tab").forEach(item=>item.classList.remove("active"));
    tab.classList.add("active");
    document.querySelectorAll(".eval-panel").forEach(panel=>panel.classList.remove("active"));
    document.getElementById(tab.dataset.eval+"Panel").classList.add("active");
  });
});

const questions=[
{q:"Lapisan bumi paling luar dan tipis adalah...",o:["Mantel","Kerak bumi","Inti luar","Inti dalam"],a:1,e:"Kerak bumi merupakan lapisan paling luar dan paling tipis."},
{q:"Material mantel umumnya bersifat...",o:["Cair sepenuhnya","Padat dan dapat mengalir sangat lambat","Berupa gas","Terdiri dari besi cair"],a:1,e:"Mantel tersusun batuan silikat dan dapat mengalami deformasi serta mengalir sangat lambat."},
{q:"Inti luar berwujud...",o:["Padat","Cair","Gas","Plastik"],a:1,e:"Inti luar terutama terdiri atas besi dan nikel cair."},
{q:"Litosfer terdiri atas...",o:["Inti dan mantel","Kerak serta bagian atas mantel","Awan dan atmosfer","Mantel dan inti luar"],a:1,e:"Litosfer terdiri atas kerak bumi dan bagian atas mantel."},
{q:"Batas lempeng divergen ditandai dengan...",o:["Lempeng menjauh","Lempeng mendekat","Lempeng bergeser mendatar","Lempeng berhenti"],a:0,e:"Pada batas divergen, lempeng bergerak menjauh dan dapat membentuk kerak baru."},
{q:"Zona subduksi umumnya terbentuk pada batas...",o:["Konvergen","Divergen","Transform","Sesarkan normal"],a:0,e:"Konvergensi dapat menghasilkan subduksi salah satu lempeng."},
{q:"Gelombang P dapat merambat melalui...",o:["Padat saja","Fluida saja","Padat dan fluida","Ruang hampa saja"],a:2,e:"Gelombang P dapat merambat melalui material padat maupun fluida."},
{q:"Gelombang S tidak dapat merambat melalui...",o:["Batu","Tanah","Fluida","Lapisan kerak"],a:2,e:"Gelombang S tidak dapat merambat melalui fluida."},
{q:"Titik di permukaan tepat di atas hiposentrum disebut...",o:["Episentrum","Pusat patahan","Litosfer","Vulkan"],a:0,e:"Episentrum adalah titik permukaan yang berada tepat di atas hiposentrum."},
{q:"Magnitudo mengukur...",o:["Dampak di lokasi","Ukuran gempa berdasarkan energi","Jumlah korban","Ketinggian tsunami"],a:1,e:"Magnitudo menunjukkan ukuran gempa berdasarkan energi yang dilepaskan."},
{q:"Skala MMI digunakan untuk menjelaskan...",o:["Magnitudo satuan energi","Intensitas guncangan dan dampak","Kecepatan lempeng","Ketebalan mantel"],a:1,e:"MMI menggambarkan intensitas guncangan dan dampak di lokasi tertentu."},
{q:"Tipe gunung api dengan bentuk kerucut curam adalah...",o:["Shield volcano","Stratovolcano","Cinder cone","Lava dome"],a:1,e:"Stratovolcano berbentuk kerucut tinggi dan curam dengan lapisan lava serta material piroklastik."},
{q:"Magma berbeda dari lava karena...",o:["Magma berada di permukaan","Lava berada di dalam bumi","Magma berada di dalam bumi, lava telah mencapai permukaan","Tidak memiliki suhu"],a:2,e:"Magma adalah material cair di dalam bumi; lava adalah magma yang mencapai permukaan."},
{q:"Tsunami dapat disebabkan oleh...",o:["Hujan ringan","Gangguan dasar laut oleh gempa","Angin darat","Kabut"],a:1,e:"Gempa bawah laut dapat mengganggu dasar laut dan memindahkan massa air."},
{q:"Mitigasi tsunami yang tepat adalah...",o:["Membangun di garis pantai","Menghindari zona rawan","Menutup jalur evakuasi","Mengabaikan peringatan"],a:1,e:"Menghindari pembangunan di zona rawan merupakan salah satu upaya mitigasi."},
{q:"Tanah longsor terutama dipengaruhi gravitasi dan...",o:["Pengurangan kestabilan lereng","Kenaikan permukaan laut","Rotasi bumi","Medan magnet"],a:0,e:"Material lereng bergerak turun ketika kestabilan lereng menurun."},
{q:"Patahan terbentuk ketika...",o:["Batuan mengalami rekahan dan pergeseran","Atmosfer mendung","Air laut menguap","Tanah menjadi subur"],a:0,e:"Patahan adalah sesar yang terbentuk melalui rekahan dan pergeseran batuan."},
{q:"Community resilience berarti...",o:["Kemampuan komunitas memahami dan pulih dari risiko","Hanya kemampuan pemerintah","Penghindaran semua aktivitas","Penurunan kepadatan penduduk"],a:0,e:"Ketahanan masyarakat mencakup mengenali risiko, bersiap, bertindak, dan pulih."},
{q:"Disaster Risk Reduction menekankan...",o:["Hanya respon setelah kejadian","Pengurangan risiko sebelum bencana","Mengabaikan pemetaan","Relokasi setelah semua korban"],a:1,e:"Pengurangan risiko dilakukan sebelum bencana melalui edukasi, pemetaan, dan mitigasi."},
{q:"Likuefaksi dapat terjadi ketika tanah jenuh air mengalami...",o:["Pembekuan","Guncangan gempa","Pertumbuhan pohon","Pengeringan"],a:1,e:"Guncangan meningkatkan tekanan air pori dan mengurangi kekuatan geser tanah jenuh."}
];
let quizIndex=0,score=0,answered=false;
function renderQuiz(){
  answered=false;
  const item=questions[quizIndex];
  document.getElementById("quizCounter").textContent=`Soal ${quizIndex+1} dari ${questions.length}`;
  document.getElementById("quizProgress").style.width=((quizIndex+1)/questions.length*100)+"%";
  document.getElementById("quizQuestion").textContent=item.q;
  document.getElementById("quizExplanation").classList.remove("show");
  document.getElementById("quizNext").disabled=true;
  document.getElementById("quizNext").textContent=quizIndex===questions.length-1?"Lihat skor":"Soal berikutnya";
  const options=document.getElementById("quizOptions");options.innerHTML="";
  item.o.forEach((text,i)=>{
    const button=document.createElement("button");button.className="quiz-option";button.textContent=String.fromCharCode(65+i)+". "+text;
    button.addEventListener("click",()=>answerQuiz(i,button));options.appendChild(button);
  });
}
function answerQuiz(choice,button){
  if(answered)return;answered=true;
  const item=questions[quizIndex];
  [...document.querySelectorAll(".quiz-option")].forEach((option,i)=>{
    option.disabled=true;if(i===item.a)option.classList.add("correct");else if(i===choice)option.classList.add("wrong");
  });
  if(choice===item.a)score++;
  const explanation=document.getElementById("quizExplanation");
  explanation.innerHTML="<strong>"+(choice===item.a?"Jawaban benar.":"Jawaban perlu ditinjau.")+"</strong> "+item.e;
  explanation.classList.add("show");document.getElementById("quizNext").disabled=false;
}
document.getElementById("quizNext").addEventListener("click",()=>{
  if(quizIndex<questions.length-1){quizIndex++;renderQuiz()}else showQuizResult();
});
function showQuizResult(){
  const card=document.querySelector(".quiz-card"),result=document.getElementById("quizResult");
  card.style.display="none";result.hidden=false;
  let category=score>=16?"Sangat Baik":score>=12?"Baik":score>=8?"Cukup":"Perlu Belajar Lagi";
  result.innerHTML=`<strong>${score}/${questions.length}</strong><h3>${category}</h3><p>Skor menunjukkan tingkat pemahaman Anda terhadap materi.</p><button class="primary-button small" id="quizRetry">Ulangi kuis</button>`;
  document.getElementById("quizRetry").addEventListener("click",()=>{score=0;quizIndex=0;card.style.display="block";result.hidden=true;renderQuiz()});
}
renderQuiz();

const glossary=[
["Kerak bumi","Lapisan luar dan tipis bumi yang tersusun atas batuan padat dan relatif kaku."],
["Mantel","Lapisan tebal tersusun batuan silikat yang dapat mengalami deformasi dan mengalir sangat lambat."],
["Inti luar","Lapisan bumi cair terutama terdiri dari besi dan nikel."],
["Inti dalam","Lapisan bumi padat terutama terdiri dari besi dan nikel akibat tekanan sangat tinggi."],
["Litosfer","Kerak bumi dan bagian atas mantel."],
["Tektonik lempeng","Konsep pergerakan lempeng litosfer di atas mantel bumi."],
["Konvergen","Pergerakan dua lempeng saling mendekat."],
["Divergen","Pergerakan dua lempeng saling menjauh."],
["Transform","Pergerakan lempeng yang bergeser mendatar melewati satu sama lain."],
["Subduksi","Proses satu lempeng samudra masuk ke bawah lempeng lain."],
["Magma","Material batuan cair atau setengah cair dari dalam bumi."],
["Lava","Magma yang mencapai permukaan bumi."],
["Vulkanisme","Aktivitas magma dan material vulkanik dari dalam bumi menuju permukaan."],
["Stratovolcano","Gunung api kerucut tinggi dan curam yang tersusun dari lapisan lava, abu, serta material piroklastik."],
["Shield volcano","Gunung api berlereng landai yang terbentuk dari aliran lava luas."],
["Cinder cone","Gunung api kecil dari penumpukan skoria, abu, dan fragmen batuan."],
["Lava dome","Kubungan lava sangat kental di sekitar ventilasi."],
["Hiposentrum","Titik di dalam bumi tempat energi gempa dilepaskan."],
["Episentrum","Titik permukaan tepat di atas hiposentrum."],
["Gelombang seismik","Gelombang energi yang merambat akibat pelepasan gempa."],
["Magnitudo","Ukuran gempa berdasarkan energi yang dilepaskan pada sumber gempa."],
["Intensitas","Kekuatan guncangan dan dampak gempa di suatu lokasi."],
["Sesar","Patahan atau rekahan batuan yang mengalami pergeseran."],
["Deformasi","Perubahan bentuk, posisi, atau struktur batuan akibat gaya tektonik."],
["Tsunami","Gelombang laut besar akibat perpindahan massa air secara tiba-tiba."],
["Likuefaksi","Hilangnya kekuatan geser tanah jenuh air akibat guncangan sehingga berperilaku seperti lumpur."],
["Community resilience","Kemampuan komunitas mengenali risiko, bersiap, menghadapi, beradaptasi, dan pulih setelah bencana."]
];
function renderGlossary(keyword=""){
  const list=document.getElementById("glossaryList");
  const filtered=glossary.filter(item=>item[0].toLowerCase().includes(keyword.toLowerCase()));
  list.innerHTML=filtered.map(item=>`<article class="glossary-item"><strong>${item[0]}</strong><p>${item[1]}</p></article>`).join("")||"<p>Tidak ada istilah yang ditemukan.</p>";
}
renderGlossary();
document.getElementById("glossarySearch").addEventListener("input",event=>renderGlossary(event.target.value));

const matchTerms=[
{term:"Hiposentrum",meaning:"Titik di dalam bumi tempat energi gempa dilepaskan"},
{term:"Episentrum",meaning:"Titik permukaan tepat di atas hiposentrum"},
{term:"Magma",meaning:"Material batuan cair di dalam bumi"},
{term:"Lava",meaning:"Magma yang mencapai permukaan"},
{term:"Litosfer",meaning:"Kerak bumi dan bagian atas mantel"},
{term:"Konvergen",meaning:"Lempeng bergerak saling mendekat"},
{term:"Likuefaksi",meaning:"Tanah kehilangan kekuatan geser dan berperilaku seperti lumpur"},
{term:"Community resilience",meaning:"Kemampuan komunitas mengenali risiko, bertindak, dan pulih"}
];
let selectedTerm=null,matchedCount=0;
function renderMatching(){
  const game=document.getElementById("matchingGame");game.innerHTML="";
  const terms=[...matchTerms].sort(()=>Math.random()-0.5),meanings=[...matchTerms].sort(()=>Math.random()-0.5);
  const left=document.createElement("div"),right=document.createElement("div");left.className="match-column";right.className="match-column";
  terms.forEach(item=>{
    const button=document.createElement("button");button.className="match-button";button.textContent=item.term;button.dataset.term=item.term;
    button.addEventListener("click",()=>{
      if(button.classList.contains("matched"))return;
      document.querySelectorAll(".match-column:first-child .match-button").forEach(item=>item.classList.remove("selected"));
      button.classList.add("selected");selectedTerm=item.term;
    });left.appendChild(button);
  });
  meanings.forEach(item=>{
    const button=document.createElement("button");button.className="match-button";button.textContent=item.meaning;button.dataset.term=item.term;
    button.addEventListener("click",()=>{
      if(!selectedTerm||button.classList.contains("matched"))return;
      if(selectedTerm===button.dataset.term){
        button.classList.add("matched");
        const termButton=[...document.querySelectorAll(".match-column:first-child .match-button")].find(el=>el.dataset.term===selectedTerm);
        termButton?.classList.add("matched");termButton?.classList.remove("selected");selectedTerm=null;matchedCount++;
        document.getElementById("matchingStatus").textContent=matchedCount===matchTerms.length?"Semua istilah berhasil dicocokkan!":"Pasangan benar.";
      }else document.getElementById("matchingStatus").textContent="Belum tepat. Coba pasangan lain.";
    });right.appendChild(button);
  });
  game.append(left,right);matchedCount=0;selectedTerm=null;
  document.getElementById("matchingStatus").textContent="Pilih istilah di kiri, kemudian pengertian di kanan.";
}
renderMatching();
document.getElementById("matchingReset").addEventListener("click",renderMatching);
