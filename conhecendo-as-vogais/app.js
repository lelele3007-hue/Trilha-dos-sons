"use strict";

// Todas as palavras começam com a vogal em português do Brasil.
const VOGAIS = [
  { letra:"A", cor:"#e63946", exemplos:[
      {palavra:"Abelha", desenho:"abelha"}, {palavra:"Amanda", desenho:"amanda"}, {palavra:"Abacate", desenho:"abacate"}],
    dentro:["casa","bola","pato"], quiz:{pergunta:"Qual palavra começa com A?", opcoes:["Abelha","Bola","Pato"], certa:"Abelha"} },
  { letra:"E", cor:"#118ab2", exemplos:[
      {palavra:"Elefante", desenho:"elefante"}, {palavra:"Escola", desenho:"escola"}, {palavra:"Estrela", desenho:"estrela"}],
    dentro:["mesa","dedo","peixe"], quiz:{pergunta:"Qual palavra começa com E?", opcoes:["Casa","Estrela","Uva"], certa:"Estrela"} },
  { letra:"I", cor:"#7b2cbf", exemplos:[
      {palavra:"Ilha", desenho:"ilha"}, {palavra:"Ioiô", desenho:"ioio"}, {palavra:"Iguana", desenho:"iguana"}],
    dentro:["livro","sino","peixe"], quiz:{pergunta:"Qual palavra começa com I?", opcoes:["Ilha","Ovo","Mesa"], certa:"Ilha"} },
  { letra:"O", cor:"#f77f00", exemplos:[
      {palavra:"Ovo", desenho:"ovo"}, {palavra:"Orelha", desenho:"orelha"}, {palavra:"Ônibus", desenho:"onibus"}],
    dentro:["bola","pato","ovo"], quiz:{pergunta:"Qual palavra começa com O?", opcoes:["Uva","Ovo","Abelha"], certa:"Ovo"} },
  { letra:"U", cor:"#087f5b", exemplos:[
      {palavra:"Uva", desenho:"uva"}, {palavra:"Urso", desenho:"urso"}, {palavra:"Unha", desenho:"unha"}],
    dentro:["lua","rua","urso"], quiz:{pergunta:"Qual palavra começa com U?", opcoes:["Elefante","Ilha","Uva"], certa:"Uva"} },
];

const ordinais = ["primeira","segunda","terceira","quarta","quinta"];
let passos = [{tipo:"inicio"}];
VOGAIS.forEach((v,i)=>{
  passos.push({tipo:"pergunta", vogal:i});
  passos.push({tipo:"letra", vogal:i, vez:1});
  passos.push({tipo:"letra", vogal:i, vez:2});
  v.exemplos.forEach((ex,j)=>passos.push({tipo:"exemplo", vogal:i, exemplo:j}));
  passos.push({tipo:"dentro", vogal:i});
  passos.push({tipo:"quiz", vogal:i});
});
passos.push({tipo:"revisao"});
passos.push({tipo:"quizFinal"});
passos.push({tipo:"parabens"});

let indice = Math.min(Number(localStorage.getItem("vogais-passo")||0), passos.length-1);
let estrelas = Number(localStorage.getItem("vogais-estrelas")||0);
let somLigado = localStorage.getItem("vogais-som") !== "desligado";
let falaAtual = "";
let respondeu = false;
let audioCtx = null;
function garantirAudio(){
  if(!somLigado) return null;
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==="suspended") audioCtx.resume();
    return audioCtx;
  }catch(e){ return null; }
}
function nota(freq, inicio, duracao, tipo="sine", volume=0.16){
  const ctx=garantirAudio(); if(!ctx) return;
  const osc=ctx.createOscillator(), ganho=ctx.createGain();
  osc.type=tipo; osc.frequency.value=freq;
  const t=ctx.currentTime+inicio;
  ganho.gain.setValueAtTime(0.0001,t);
  ganho.gain.exponentialRampToValueAtTime(volume,t+0.02);
  ganho.gain.exponentialRampToValueAtTime(0.0001,t+duracao);
  osc.connect(ganho).connect(ctx.destination); osc.start(t); osc.stop(t+duracao+0.05);
}
function somPop(){ nota(520,0,0.12,"sine",0.10); nota(780,0.05,0.10,"sine",0.07); }
function somAcerto(){ [880,1108.7,1318.5,1760].forEach((f,i)=>nota(f,i*0.11,0.34,"triangle",0.16)); }
function somQuase(){ nota(392,0,0.18,"sine",0.08); nota(329.6,0.14,0.22,"sine",0.08); }
function somFanfarra(){ [523.25,659.25,783.99,1046.5,783.99,1046.5].forEach((f,i)=>nota(f,i*0.14,0.42,"triangle",0.17)); }
function somLetra(){ nota(659.25,0,0.22,"triangle",0.10); nota(987.77,0.10,0.26,"triangle",0.09); }


const cartao = document.getElementById("cartao");
const voltarBtn = document.getElementById("voltarBtn");
const avancarBtn = document.getElementById("avancarBtn");
const ouvirBtn = document.getElementById("ouvirBtn");
const somBtn = document.getElementById("somBtn");

function olhos(x1,x2,y){return `<g class="olho"><circle cx="${x1}" cy="${y}" r="7" fill="#17324f"/><circle cx="${x2}" cy="${y}" r="7" fill="#17324f"/><circle cx="${x1+2}" cy="${y-2}" r="2" fill="#fff"/><circle cx="${x2+2}" cy="${y-2}" r="2" fill="#fff"/></g>`}
function desenho(nome){
  const base = {
    abelha:`<ellipse cx="105" cy="72" rx="48" ry="28" fill="#dff6ff" transform="rotate(-25 105 72)"/><ellipse cx="215" cy="72" rx="48" ry="28" fill="#dff6ff" transform="rotate(25 215 72)"/><ellipse cx="160" cy="140" rx="82" ry="68" fill="#ffd93d"/><path d="M122 82v116M160 74v132M198 82v116" stroke="#17324f" stroke-width="22"/><circle cx="160" cy="140" r="52" fill="#ffd93d"/>${olhos(142,178,132)}<path d="M142 158q18 16 36 0" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/><circle cx="122" cy="154" r="10" fill="#ffb3c1"/><circle cx="198" cy="154" r="10" fill="#ffb3c1"/>`,
    amanda:`<circle cx="160" cy="92" r="58" fill="#8d5524"/><path d="M100 92a60 60 0 0 1 120 0l-8-48a66 66 0 0 0-104 0z" fill="#3b2314"/><circle cx="160" cy="102" r="48" fill="#c68642"/>${olhos(142,178,100)}<path d="M142 124q18 16 36 0" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/><path d="M105 225l22-78h66l22 78z" fill="#ef476f"/><circle cx="205" cy="48" r="17" fill="#ffd93d"/>`,
    abacate:`<path d="M160 28c58 48 82 92 82 132a82 72 0 1 1-164 0c0-40 24-84 82-132z" fill="#2a9d4a"/><path d="M160 55c42 38 60 72 60 105a60 54 0 1 1-120 0c0-33 18-67 60-105z" fill="#cdeac0"/><circle cx="160" cy="178" r="34" fill="#8d5524"/>${olhos(146,174,168)}<path d="M146 190q14 12 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    elefante:`<ellipse cx="165" cy="145" rx="92" ry="72" fill="#a8c5e8"/><circle cx="92" cy="122" r="48" fill="#8fb4dd"/><circle cx="228" cy="122" r="48" fill="#8fb4dd"/><circle cx="160" cy="118" r="58" fill="#bcd6f2"/><path d="M160 145q-8 58 22 72" fill="none" stroke="#8fb4dd" stroke-width="30" stroke-linecap="round"/>${olhos(138,182,112)}<circle cx="126" cy="142" r="11" fill="#ffb3c1"/><circle cx="194" cy="142" r="11" fill="#ffb3c1"/>`,
    escola:`<rect x="62" y="112" width="196" height="112" rx="12" fill="#ffd6a5"/><path d="M42 118L160 38l118 80z" fill="#e63946"/><rect x="136" y="158" width="48" height="66" rx="8" fill="#7f4f24"/><rect x="82" y="140" width="38" height="38" rx="6" fill="#b8f1ff"/><rect x="200" y="140" width="38" height="38" rx="6" fill="#b8f1ff"/><circle cx="160" cy="104" r="24" fill="#fff"/><path d="M160 104V88M160 104l12 7" stroke="#17324f" stroke-width="5" stroke-linecap="round"/>`,
    estrela:`<path d="M160 22l34 78 85 8-64 56 20 83-75-46-75 46 20-83-64-56 85-8z" fill="#ffd93d" stroke="#f4a261" stroke-width="8" stroke-linejoin="round"/>${olhos(138,182,128)}<path d="M140 154q20 18 40 0" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/><circle cx="118" cy="150" r="11" fill="#ffb3c1"/><circle cx="202" cy="150" r="11" fill="#ffb3c1"/>`,
    ilha:`<ellipse cx="160" cy="205" rx="125" ry="34" fill="#118ab2"/><path d="M58 202q102-58 204 0q-102 34-204 0z" fill="#ffe29a"/><path d="M160 190q-6-72 22-112" fill="none" stroke="#7f4f24" stroke-width="18" stroke-linecap="round"/><path d="M184 78q-58-38-88 2M184 78q-18-58 28-66M184 78q48-42 82-8M184 78q62-8 66 34" fill="none" stroke="#2a9d4a" stroke-width="17" stroke-linecap="round"/><circle cx="172" cy="88" r="13" fill="#8d5524"/><circle cx="196" cy="88" r="13" fill="#8d5524"/>`,
    ioio:`<path d="M160 28v72" stroke="#17324f" stroke-width="5"/><circle cx="160" cy="150" r="72" fill="#ef476f"/><circle cx="160" cy="150" r="48" fill="#ffd93d"/><circle cx="160" cy="150" r="24" fill="#118ab2"/>${olhos(146,174,142)}<path d="M146 164q14 12 28 0" fill="none" stroke="#17324f" stroke-width="5" stroke-linecap="round"/>`,
    iguana:`<ellipse cx="158" cy="158" rx="96" ry="58" fill="#57cc6a"/><path d="M238 150q66 8 58 48q-48-8-72-28z" fill="#38b24d"/><circle cx="92" cy="126" r="42" fill="#74d98a"/><path d="M92 82l14-28 14 28 16-30 14 30 18-26 12 30" fill="#2a9d4a"/>${olhos(78,108,122)}<path d="M66 146q24 16 48 2" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="150" r="12" fill="#cdeac0"/><circle cx="198" cy="166" r="10" fill="#cdeac0"/>`,
    ovo:`<path d="M160 28c52 58 76 104 76 146a76 62 0 1 1-152 0c0-42 24-88 76-146z" fill="#fff" stroke="#e9c46a" stroke-width="7"/><circle cx="160" cy="158" r="48" fill="#ffb703"/>${olhos(143,177,150)}<path d="M143 174q17 15 34 0" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/><circle cx="122" cy="170" r="10" fill="#ffb3c1"/><circle cx="198" cy="170" r="10" fill="#ffb3c1"/>`,
    orelha:`<path d="M112 42c70-24 126 28 116 92-8 54-50 72-62 106-8 24-48 24-58-4C92 190 66 150 74 104 80 70 92 50 112 42z" fill="#f2b880"/><path d="M126 82c36-12 68 18 60 54-6 30-34 40-42 66" fill="none" stroke="#c97b4a" stroke-width="15" stroke-linecap="round"/><circle cx="126" cy="118" r="7" fill="#17324f"/><path d="M104 148q20 16 42 4" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/>`,
    onibus:`<rect x="42" y="58" width="236" height="142" rx="28" fill="#ffb703"/><rect x="62" y="82" width="196" height="58" rx="14" fill="#b8f1ff"/><path d="M112 82v58M160 82v58M208 82v58" stroke="#fff" stroke-width="8"/><circle cx="92" cy="206" r="27" fill="#17324f"/><circle cx="228" cy="206" r="27" fill="#17324f"/><circle cx="92" cy="206" r="11" fill="#fff"/><circle cx="228" cy="206" r="11" fill="#fff"/><circle cx="76" cy="168" r="11" fill="#fff3b0"/><circle cx="244" cy="168" r="11" fill="#fff3b0"/>`,
    uva:`<path d="M160 62q8-34 42-42" fill="none" stroke="#7f4f24" stroke-width="12" stroke-linecap="round"/><path d="M166 48q54-34 76 8q-44 34-76-8z" fill="#2a9d4a"/><g fill="#7b2cbf"><circle cx="112" cy="104" r="34"/><circle cx="160" cy="96" r="36"/><circle cx="208" cy="104" r="34"/><circle cx="128" cy="150" r="36"/><circle cx="192" cy="150" r="36"/><circle cx="160" cy="196" r="38"/></g>${olhos(146,174,188)}<path d="M146 210q14 12 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    urso:`<circle cx="88" cy="72" r="38" fill="#8d5524"/><circle cx="232" cy="72" r="38" fill="#8d5524"/><circle cx="88" cy="72" r="18" fill="#e6ccb2"/><circle cx="232" cy="72" r="18" fill="#e6ccb2"/><circle cx="160" cy="142" r="92" fill="#a9713f"/><ellipse cx="160" cy="176" rx="48" ry="36" fill="#e6ccb2"/>${olhos(126,194,126)}<ellipse cx="160" cy="160" rx="17" ry="12" fill="#17324f"/><path d="M160 172v14M160 186q-16 14-32 2M160 186q16 14 32 2" fill="none" stroke="#17324f" stroke-width="6" stroke-linecap="round"/>`,
    unha:`<path d="M104 232V104a28 28 0 0 1 56 0V78a28 28 0 0 1 56 0v126z" fill="#f2b880"/><ellipse cx="132" cy="104" rx="19" ry="30" fill="#ffd6e0"/><ellipse cx="188" cy="82" rx="19" ry="30" fill="#ffd6e0"/><circle cx="146" cy="176" r="6" fill="#17324f"/><circle cx="178" cy="176" r="6" fill="#17324f"/><path d="M146 198q16 14 32 0" fill="none" stroke="#17324f" stroke-width="5" stroke-linecap="round"/>`,
  };
  return `<svg class="desenho" viewBox="0 0 320 260" role="img" aria-label="Desenho de ${nome}">${base[nome]||base.estrela}</svg>`;
}

function falar(texto){
  falaAtual = texto;
  if(!somLigado || !("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const partes = texto.split("|").map(s=>s.trim()).filter(Boolean);
  const vozes = speechSynthesis.getVoices();
  const voz = vozes.find(v=>v.lang && v.lang.toLowerCase().startsWith("pt-br") && /female|maria|luciana|francisca|camila|vitoria/i.test(v.name))
    || vozes.find(v=>v.lang && v.lang.toLowerCase().startsWith("pt-br"))
    || vozes.find(v=>v.lang && v.lang.toLowerCase().startsWith("pt"));
  partes.forEach(parte=>{
    const u = new SpeechSynthesisUtterance(parte);
    u.lang = "pt-BR"; u.rate = 0.72; u.pitch = 1.08;
    if(voz) u.voice = voz;
    speechSynthesis.speak(u);
  });
}
if("speechSynthesis" in window) speechSynthesis.onvoiceschanged = ()=>{};

function palavraDestacada(palavra, letra){
  const i = palavra.toLowerCase().indexOf(letra.toLowerCase());
  if(i<0) return palavra;
  return palavra.slice(0,i)+`<span class="destaque">${palavra[i]}</span>`+palavra.slice(i+1);
}
function dentroPalavra(palavra, letra, cor){
  return [...palavra].map(c=>c.toLowerCase()===letra.toLowerCase()?`<b style="background:${cor}">${c}</b>`:c).join("");
}

function atualizarProgresso(passo){
  document.getElementById("barraFill").style.width = ((indice+1)/passos.length*100)+"%";
  const atual = passo.vogal !== undefined ? passo.vogal : (passo.tipo==="inicio" ? -1 : 5);
  document.getElementById("progressoTexto").textContent =
    passo.tipo==="inicio" ? "Vamos conhecer as vogais!" :
    passo.vogal !== undefined ? `Vogal ${passo.vogal+1} de 5 • Letra ${VOGAIS[passo.vogal].letra}` :
    "Revisão das vogais";
  document.getElementById("vogaisProgresso").innerHTML = VOGAIS.map((v,i)=>
    `<span class="${i===atual?"ativa":i<atual?"feita":""}" style="${i<=atual?`background:${v.cor}`:""}">${v.letra}</span>`).join("");
  voltarBtn.disabled = indice===0;
  avancarBtn.textContent = passo.tipo==="inicio" ? "Começar ▶" : indice===passos.length-1 ? "Brincar de novo ↺" : "Avançar ➡";
  localStorage.setItem("vogais-passo", String(indice));
}

function opcoesHTML(opcoes, certa){
  return `<div class="opcoes">${opcoes.map(o=>`<button type="button" class="opcao" data-opcao="${o}" data-certa="${o===certa}">${o}</button>`).join("")}</div><div class="feedback" id="feedback"></div>`;
}
function ligarQuiz(certa, falaCerta){
  respondeu = false;
  avancarBtn.disabled = true;
  cartao.querySelectorAll(".opcao").forEach(btn=>btn.addEventListener("click",()=>{
    const fb = document.getElementById("feedback");
    if(btn.dataset.certa==="true"){
      btn.classList.add("certa");
      if(!respondeu){ estrelas++; localStorage.setItem("vogais-estrelas",String(estrelas)); }
      respondeu = true; avancarBtn.disabled = false;
      somAcerto(); fb.textContent = `Muito bem! Você ganhou uma estrela! ⭐ Total: ${estrelas}`;
      falar(falaCerta+" | Muito bem! Você ganhou uma estrela!");
    }else{
      btn.classList.add("errada");
      somQuase(); fb.textContent = "Quase! Olhe a primeira letrinha e tente de novo. Você consegue!";
      falar("Quase! Tente de novo. Você consegue!");
    }
  }));
}

function mostrar(){
  const passo = passos[indice];
  atualizarProgresso(passo);
  avancarBtn.disabled = false;
  let html = "", fala = "";
  if(passo.tipo==="inicio"){
    html = `<h1 class="titulo">Conhecendo<br>as Vogais</h1>
      <div class="letras-todas">${VOGAIS.map(v=>`<span style="color:${v.cor}">${v.letra}</span>`).join("")}</div>
      <p class="sub">Vamos aprender uma vogal de cada vez,<br>com desenhos, palavras e brincadeiras!</p>
      <p class="estrelas" aria-label="Estrelas ganhas">${"⭐".repeat(Math.min(estrelas,10))}</p>`;
    fala = "Conhecendo as vogais! | A, E, I, O, U. | Vamos aprender brincando!";
  }else if(passo.tipo==="pergunta"){
    const v=VOGAIS[passo.vogal];
    html = `<p class="sub">Prepare os olhinhos e os ouvidinhos...</p>
      <h2 class="pergunta">Qual é a ${ordinais[passo.vogal]} vogal?</h2>
      <div class="letra-gigante" style="color:${v.cor}">?</div>
      <p class="sub">Toque em Avançar para descobrir!</p>`;
    fala = `Qual é a ${ordinais[passo.vogal]} vogal?`;
  }else if(passo.tipo==="letra"){
    const v=VOGAIS[passo.vogal];
    html = `<p class="sub">${passo.vez===1?`A ${ordinais[passo.vogal]} vogal é...`:"Olhe de novo! A letrinha é..."}</p>
      <div class="letra-gigante" style="color:${v.cor}">${v.letra}</div>
      <p class="palavra" style="color:${v.cor}">${v.letra}</p>`;
    fala = `${v.letra}! | ${v.letra}!`; if(audioCtx) somLetra();
  }else if(passo.tipo==="exemplo"){
    const v=VOGAIS[passo.vogal], ex=v.exemplos[passo.exemplo];
    html = `<div class="letra-media" style="color:${v.cor}">${v.letra}</div>
      ${desenho(ex.desenho)}
      <p class="palavra" style="color:${v.cor}">${palavraDestacada(ex.palavra,v.letra)}</p>
      <p class="sub">${v.letra} de ${ex.palavra}!</p>`;
    fala = `${v.letra}... | ${ex.palavra}! | ${v.letra} de ${ex.palavra}!`;
  }else if(passo.tipo==="dentro"){
    const v=VOGAIS[passo.vogal];
    html = `<h2 class="pergunta">Onde o <span style="color:${v.cor}">${v.letra}</span> aparece?</h2>
      <p class="sub">A vogal ${v.letra} também mora dentro das palavras.<br>Olhe a letrinha colorida!</p>
      <div class="dentro">${v.dentro.map(p=>`<div>${dentroPalavra(p,v.letra,v.cor)}</div>`).join("")}</div>`;
    fala = `Onde o ${v.letra} aparece? | ${v.dentro.join(", ")}. | Você achou o ${v.letra} nas palavras?`;
  }else if(passo.tipo==="quiz"){
    const v=VOGAIS[passo.vogal];
    html = `<div class="letra-media" style="color:${v.cor}">${v.letra}</div>
      <h2 class="pergunta">${v.quiz.pergunta}</h2>
      ${opcoesHTML(v.quiz.opcoes,v.quiz.certa)}`;
    fala = v.quiz.pergunta;
    cartao.innerHTML = html; falar(fala); ligarQuiz(v.quiz.certa, `Isso! ${v.letra} de ${v.quiz.certa}!`); return;
  }else if(passo.tipo==="revisao"){
    html = `<h2 class="titulo">Agora todas juntas!</h2>
      <div class="letras-todas">${VOGAIS.map(v=>`<span style="color:${v.cor}">${v.letra}</span>`).join("")}</div>
      <p class="sub">A, E, I, O, U!<br>Essas são as cinco vogais!</p>
      ${desenho("estrela")}`;
    fala = "Agora todas juntas! | A! E! I! O! U! | Essas são as cinco vogais!";
  }else if(passo.tipo==="quizFinal"){
    html = `<h2 class="pergunta">Última brincadeira!<br>Qual é a vogal da palavra Uva?</h2>
      ${opcoesHTML(["A","U","E"],"U")}`;
    fala = "Última brincadeira! Qual é a vogal da palavra Uva?";
    cartao.innerHTML = html; falar(fala); ligarQuiz("U","Isso! U de Uva!"); return;
  }else if(passo.tipo==="parabens"){
    html = `<div class="confete"></div><h2 class="titulo">Parabéns! 🎉</h2>
      ${desenho("estrela")}
      <p class="sub">Você conheceu as vogais<br><strong>A, E, I, O e U!</strong></p>
      <p class="estrelas">${"⭐".repeat(Math.max(1,Math.min(estrelas,10)))}</p>
      <p class="sub">Você ganhou ${estrelas} ${estrelas===1?"estrela":"estrelas"}!</p>`;
    fala = "Parabéns! Você conheceu as vogais: A, E, I, O e U!"; if(audioCtx) somFanfarra();
  }
  cartao.innerHTML = html;
  falar(fala);
}

voltarBtn.addEventListener("click",()=>{ somPop(); if(indice>0){indice--; mostrar();} });
avancarBtn.addEventListener("click",()=>{ somPop();
  if(indice===passos.length-1){ indice=0; }
  else indice++;
  mostrar();
});
ouvirBtn.addEventListener("click",()=>{ somPop(); falar(falaAtual); });
function atualizarSom(){
  somBtn.textContent = somLigado ? "🔊 Som ligado" : "🔇 Som desligado";
  somBtn.setAttribute("aria-pressed", String(somLigado));
  localStorage.setItem("vogais-som", somLigado?"ligado":"desligado");
}
somBtn.addEventListener("click",()=>{
  somLigado=!somLigado; atualizarSom();
  if(!somLigado && "speechSynthesis" in window) speechSynthesis.cancel();
  else falar(falaAtual);
});
atualizarSom();
mostrar();
