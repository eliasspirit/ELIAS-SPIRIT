/* ================= Auswahl-Logik für Frag ELIAS ================= */
let selectedArea="";
let selectedSub=-1;
let lastPicks=null;

function currentLang(){
  return (currentLanguage==="de"||currentLanguage==="lb"||currentLanguage==="en")?currentLanguage:"de";
}
function areaName(key){
  const a=ASKS[key];
  return a?a.name[currentLang()]||a.name.de:"";
}
function subName(key,i){
  const a=ASKS[key];
  if(!a||!a.subs[i])return "";
  return a.subs[i].t[currentLang()]||a.subs[i].t.de;
}
function subLine(key,i){
  const a=ASKS[key];
  if(!a||!a.subs[i])return "";
  return a.subs[i].l[currentLang()]||a.subs[i].l.de;
}
function renderAreas(){
  const box=document.getElementById("areaChoices");
  if(!box)return;
  const lang=currentLang();
  box.innerHTML="";
  Object.keys(ASKS).forEach(key=>{
    const b=document.createElement("button");
    b.className="choice-button"+(selectedArea===key?" selected":"");
    b.type="button";
    b.textContent=ASKS[key].name[lang]||ASKS[key].name.de;
    b.onclick=()=>selectArea(key);
    box.appendChild(b);
  });
}
function selectArea(key){
  selectedArea=key;
  selectedSub=-1;
  renderAreas();
  renderSubs();
  document.getElementById("getAnswer").disabled=true;
  document.getElementById("answerBox").classList.remove("visible");
  const step=document.getElementById("subStep");
  if(step)step.hidden=false;
  if(step)setTimeout(()=>step.scrollIntoView({behavior:"smooth",block:"center"}),120);
}
function renderSubs(){
  const box=document.getElementById("subChoices");
  const step=document.getElementById("subStep");
  if(!box||!step)return;
  if(!selectedArea){step.hidden=true;box.innerHTML="";return;}
  const lang=currentLang();
  const a=ASKS[selectedArea];
  box.innerHTML="";
  a.subs.forEach((s,i)=>{
    const b=document.createElement("button");
    b.className="choice-button"+(selectedSub===i?" selected":"");
    b.type="button";
    b.textContent=s.t[lang]||s.t.de;
    b.onclick=()=>selectSub(i);
    box.appendChild(b);
  });
  step.hidden=false;
}
function selectSub(i){
  selectedSub=i;
  renderSubs();
  document.getElementById("getAnswer").disabled=!(selectedType&&selectedArea&&selectedSub>=0);
  document.getElementById("answerBox").classList.remove("visible");
}
function chooseOption(button){
  const group=button.dataset.choice;
  document.querySelectorAll(`[data-choice="${group}"]`).forEach(b=>b.classList.remove("selected"));
  button.classList.add("selected");
  if(group==="type")selectedType=button.dataset.value;
  document.getElementById("getAnswer").disabled=!(selectedType&&selectedArea&&selectedSub>=0);
  document.getElementById("answerBox").classList.remove("visible");
}
function pickIndexes(){
  const a=selectedArea;
  const lang=currentLang();
  const introPool=lang==="en"?EN_TOPICS[a]:(lang==="de"?topics[a].intro:topics[a].introLb);
  const endPool=lang==="en"?EN_ENDINGS:(lang==="de"?endings.de:endings.lb);
  const tipPool=lang==="en"?EN_TIPS[a]:(lang==="de"?tipsForTopic[a].de:tipsForTopic[a].lb);
  const i1=Math.floor(Math.random()*introPool.length);
  let i2=Math.floor(Math.random()*introPool.length);
  if(i2===i1)i2=(i1+1)%introPool.length;
  return {p1:i1,p2:i2,e:Math.floor(Math.random()*endPool.length),t:Math.floor(Math.random()*tipPool.length)};
}
function renderAnswer(picks){
  const a=selectedArea;
  const lang=currentLang();
  const introPool=lang==="en"?EN_TOPICS[a]:(lang==="de"?topics[a].intro:topics[a].introLb);
  const endPool=lang==="en"?EN_ENDINGS:(lang==="de"?endings.de:endings.lb);
  const tipPool=lang==="en"?EN_TIPS[a]:(lang==="de"?tipsForTopic[a].de:tipsForTopic[a].lb);
  const typeTitle=selectedType==="tip"
    ?{de:"Ein Tipp für dich",lb:"نصيحة إلك",en:"A tip for you"}[lang]
    :{de:"Eine Botschaft für dich",lb:"رسالة إلك",en:"A message for you"}[lang];
  document.getElementById("answerTitle").textContent=typeTitle+" · "+areaName(a)+" · "+subName(a,selectedSub);
  document.getElementById("answerBody").innerHTML=
    `<p class="sub-line">${subLine(a,selectedSub)}</p>`+
    `<p>${introPool[picks.p1]}</p>`+
    `<p>${introPool[picks.p2]}</p>`+
    `<p>${endPool[picks.e]}</p>`;
  document.getElementById("answerTip").textContent=
    ({de:"Dein Tipp: ",lb:"نصيحتك: ",en:"Your advice: "}[lang])+tipPool[picks.t];
}
function getAnswer(){
  if(!selectedType||!selectedArea||selectedSub<0)return;
  const waiting=document.getElementById("waiting");
  const answerBox=document.getElementById("answerBox");
  const button=document.getElementById("getAnswer");
  button.disabled=true;
  answerBox.classList.remove("visible");
  waiting.classList.add("visible");
  const lang=currentLang();
  document.getElementById("writingLabel").textContent=
    {de:"ELIAS schreibt …",lb:"إلياس عم يكتب...",en:"ELIAS is writing …"}[lang];
  const waitingLines={
    de:["Denk immer positiv.","Du bist mehr wert.","Bleib stark und verliere deinen Mut nicht.","Lass deine Wut dich nicht runterziehen, Krieger.","Gib dir Zeit. Jeder Schritt zählt."],
    lb:["ضلّ فكّر بإيجابية.","إنت بتستاهل أكتر.","ضلّ قوي وما تخسر شجاعتك.","ما تخلّي غضبك يكسرك يا محارب.","خد وقتك، كل خطوة إلها قيمة."],
    en:["Think positively.","You are worth more.","Stay strong and do not lose your courage.","Do not let your anger pull you down, fighter.","Give yourself time. Every step counts."]
  }[lang];
  document.getElementById("waitingLine").textContent=
    waitingLines[Math.floor(Math.random()*waitingLines.length)];
  const picks=pickIndexes();
  lastPicks=picks;
  setTimeout(()=>{
    renderAnswer(picks);
    waiting.classList.remove("visible");
    answerBox.classList.add("visible");
    button.disabled=false;
    answerBox.scrollIntoView({behavior:"smooth",block:"nearest"});
  },1400);
}
function resetQuestion(){
  selectedType="";
  selectedArea="";
  selectedSub=-1;
  lastPicks=null;
  document.querySelectorAll(".choice-button").forEach(b=>b.classList.remove("selected"));
  document.querySelectorAll('[data-choice="type"]').forEach(b=>b.classList.remove("selected"));
  document.getElementById("answerBox").classList.remove("visible");
  document.getElementById("getAnswer").disabled=true;
  document.getElementById("subStep").hidden=true;
  renderAreas();
  document.getElementById("ask").scrollIntoView({behavior:"smooth"});
}
function refreshLanguage(){
  renderAreas();
  renderSubs();
  if(document.getElementById("getAnswer"))
    document.getElementById("getAnswer").disabled=!(selectedType&&selectedArea&&selectedSub>=0);
  if(lastPicks&&document.getElementById("answerBox").classList.contains("visible"))renderAnswer(lastPicks);
  if(letterSeed!==null&&document.getElementById("letterView")&&!document.getElementById("letterView").hidden)showLetter();
}
renderAreas();
