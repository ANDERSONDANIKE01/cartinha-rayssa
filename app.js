const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const STORE = "entreNosRayssa_v1";
const state = JSON.parse(localStorage.getItem(STORE) || "{}");
const questions = [
 "Qual é uma coisa simples que sempre consegue melhorar seu dia?",
 "Se pudesse viajar amanhã, para onde iria?",
 "Qual música combina com uma fase feliz da sua vida?",
 "Você prefere uma aventura inesperada ou um dia tranquilo?",
 "Qual lembrança da infância sempre faz você sorrir?",
 "O que faz você se sentir realmente à vontade com alguém?",
 "Qual seria seu dia perfeito, do começo ao fim?",
 "Que lugar você ainda sonha conhecer?",
 "Qual pequeno gesto de carinho significa muito para você?",
 "O que você gostaria de aprender ou experimentar?",
 "Qual filme ou série você sempre recomenda?",
 "O que não pode faltar em uma amizade ou relação saudável?"
];
const surpriseMessages = [
 "Gosto de quando a conversa flui e a gente pode ser exatamente quem é. Que venham mais momentos assim. ♡",
 "Não quero apressar capítulos. Quero aproveitar cada conversa boa e descobrir, com calma, o que pode nascer daqui.",
 "Um convite, uma risada, uma música boa e a companhia certa já podem transformar um dia comum.",
 "Que nunca faltem respeito, leveza, sinceridade e vontade dos dois de fazer dar certo."
];
let selectedPlan = "";
let questionIndex = 0;
let deferredPrompt = null;
function persist(){ localStorage.setItem(STORE, JSON.stringify(state)); }
function toast(message){ const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2600); }
function copyText(text){ if(navigator.clipboard && window.isSecureContext){navigator.clipboard.writeText(text).then(()=>toast("Texto copiado. ♡")).catch(()=>fallbackCopy(text));}else fallbackCopy(text); }
function fallbackCopy(text){const t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();try{document.execCommand("copy");toast("Texto copiado. ♡")}catch(e){toast("Não foi possível copiar automaticamente.")}t.remove();}
function safeText(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

$("#menuBtn").addEventListener("click",()=>{const n=$("#mobileNav");n.hidden=!n.hidden;});
$("#mobileNav").addEventListener("click",e=>{if(e.target.closest("a"))$("#mobileNav").hidden=true;});
$("#openNote").addEventListener("click",()=>$("#noteDialog").showModal());
$("#closeNote").addEventListener("click",()=>$("#noteDialog").close());
$("#noteOk").addEventListener("click",()=>$("#noteDialog").close());

$$(".plan-card").forEach(card=>card.addEventListener("click",()=>{
  $$(".plan-card").forEach(c=>c.classList.remove("selected"));
  card.classList.add("selected"); selectedPlan=card.dataset.plan;
  $("#selectedPlan").textContent=card.dataset.icon+" "+selectedPlan;
  $("#sharePlan").disabled=false;
}));
$("#sharePlan").addEventListener("click",()=>copyText(`Rayssa, escolhi uma ideia: ${selectedPlan}. Você toparia combinar um dia para fazer isso comigo? Sem pressão, só achei que seria legal. ❤️`));

function renderQuestion(){ $("#questionText").textContent=questions[questionIndex]; $("#questionCount").textContent=String(questionIndex+1).padStart(2,"0")+" / "+questions.length; }
$("#nextQuestion").addEventListener("click",()=>{questionIndex=(questionIndex+1)%questions.length;renderQuestion();});
$("#copyQuestion").addEventListener("click",()=>copyText("Uma pergunta para a gente conversar: "+questions[questionIndex]));

function renderMemories(){
 const list=$("#memoriesList"); const memories=state.memories||[];
 if(!memories.length){list.innerHTML='<div class="empty-state">Ainda não há lembranças por aqui. As melhores páginas começam em branco. ♡</div>';return;}
 list.innerHTML=memories.map((m,i)=>`<article class="memory-item"><button class="memory-delete" data-delete="${i}" aria-label="Excluir lembrança">×</button><h3>${safeText(m.title)}</h3><p>${safeText(m.text)}</p><small>${m.date?new Date(m.date+"T12:00:00").toLocaleDateString("pt-BR"):"Guardado com carinho"}</small></article>`).join("");
 list.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Excluir esta lembrança deste aparelho?")){state.memories.splice(Number(b.dataset.delete),1);persist();renderMemories();}}));
}
$("#addMemory").addEventListener("click",()=>{
 const title=$("#memoryTitle").value.trim(), text=$("#memoryText").value.trim(), date=$("#memoryDate").value;
 if(!title||!text){toast("Preencha o título e a lembrança.");return;}
 state.memories=state.memories||[];state.memories.unshift({title,text,date});persist();
 $("#memoryTitle").value="";$("#memoryText").value="";$("#memoryDate").value="";
 renderMemories();toast("Lembrança guardada neste aparelho. ♡");
});

function spotifyId(url){
 try{const u=new URL(url);if(!["open.spotify.com","www.open.spotify.com"].includes(u.hostname))return null;const parts=u.pathname.split("/").filter(Boolean);if(parts.length<2)return null;const type=parts[parts.length-2],id=parts[parts.length-1].split("?")[0];if(!["track","album","playlist","episode","show"].includes(type)||!/^[A-Za-z0-9]+$/.test(id))return null;return {type,id,url:u.href};}catch(e){return null;}
}
function renderSpotify(url){
 const parsed=spotifyId(url);const embed=$("#spotifyEmbed"),open=$("#spotifyOpen");
 if(!parsed){embed.innerHTML="<span>Adicione um link válido de faixa, álbum ou playlist do Spotify.</span>";open.hidden=true;return;}
 embed.innerHTML=`<iframe title="Player do Spotify" src="https://open.spotify.com/embed/${parsed.type}/${parsed.id}?utm_source=generator&theme=0" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
 open.href=parsed.url;open.hidden=false;
}
$("#saveSpotify").addEventListener("click",()=>{const url=$("#spotifyUrl").value.trim(),parsed=spotifyId(url);if(!parsed){toast("Cole um link válido do Spotify.");return;}state.spotify=parsed.url;persist();renderSpotify(parsed.url);toast("Música salva neste aparelho. ♡");});
if(state.spotify){$("#spotifyUrl").value=state.spotify;renderSpotify(state.spotify);}

$("#surpriseBtn").addEventListener("click",()=>{const msg=surpriseMessages[Math.floor(Math.random()*surpriseMessages.length)];$("#surpriseMessage").textContent=msg;$("#surpriseMessage").hidden=false;});
$("#resetData").addEventListener("click",()=>{if(confirm("Isso apaga as lembranças e o link de música salvos neste aparelho. Continuar?")){localStorage.removeItem(STORE);location.reload();}});

window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installBtn").hidden=false;});
$("#installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installBtn").hidden=true;});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
renderQuestion();renderMemories();
