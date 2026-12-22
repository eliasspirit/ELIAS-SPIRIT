import re, json, io, sys

p='/tmp/es/index.html'
s=open(p,encoding='utf-8').read()
orig=s

EN={
"Über Elias":"About Elias",
"Videos":"Videos",
"Prognosen 2027":"Predictions 2027",
"250 Tipps":"250 Tips",
"Frag Elias":"Ask Elias",
"Intuition · Inspiration · Einblicke":"Intuition · Inspiration · Insight",
"Ein Ort für Gedanken, spirituelle Inspiration, persönliche Impulse und einen aufmerksamen Blick auf die Welt.":"A place for thoughts, spiritual inspiration, personal impulses and an attentive look at the world.",
"Mehr erfahren":"Learn more",
"Über ELIAS SPIRIT":"About ELIAS SPIRIT",
"Ein persönlicher Einblick in seine Interessen und seine spirituelle Welt.":"A personal insight into his interests and his spiritual world.",
"Intuition":"Intuition",
"Kartenlegen":"Card reading",
"Kaffeesatzlesen":"Coffee cup reading",
"Inspiration":"Inspiration",
"Videos & Originalprognosen":"Videos & Original predictions",
"Hier findest du die Originalvideos von ELIAS SPIRIT.":"Here you will find the original videos of ELIAS SPIRIT.",
"Die große Weltprognose 2027":"The great world prediction 2027",
"Jedes Thema hat ein eigenes Fenster. Öffne die Bereiche und lies die ausführlichen Gedanken zu möglichen Entwicklungen weltweit.":"Every topic has its own window. Open the sections and read the detailed thoughts on possible developments around the world.",
"🌍 Weltpolitik & internationale Beziehungen":"🌍 World politics & international relations",
"🕊️ Kriege, Konflikte & Frieden":"🕊️ Wars, conflicts & peace",
"💶 Wirtschaft, Geld & Lebenshaltungskosten":"💶 Economy, money & cost of living",
"🌦️ Natur, Klima & Umwelt":"🌦️ Nature, climate & environment",
"🤖 Technologie & künstliche Intelligenz":"🤖 Technology & artificial intelligence",
"❤️ Gesellschaft, Familie & Beziehungen":"❤️ Society, family & relationships",
"🧭 Persönliche Entscheidungen & Zukunft":"🧭 Personal decisions & the future",
"250 Tipps für 2027":"250 tips for 2027",
"Wähle eine Nummer oder lass dir einen zufälligen Tipp anzeigen. Diese Tipps sind allgemeine Impulse für den Alltag.":"Choose a number or let the site show you a random tip. These tips are general impulses for everyday life.",
"Anzeigen":"Show",
"← Zurück":"← Back",
"Zufälliger Tipp":"Random tip",
"Weiter →":"Next →",
"Frag ELIAS SPIRIT":"Ask ELIAS SPIRIT",
"Wähle aus, was dich beschäftigt. Danach wählst du ein Thema und erhältst eine ausführliche Botschaft mit einem passenden Tipp.":"Choose what is on your mind. Then choose the topic and you will receive a detailed message with a suitable piece of advice.",
"1. Was möchtest du bekommen?":"1. What would you like to receive?",
"Einen Tipp":"A tip",
"Eine Botschaft":"A message",
"2. Welches Thema beschäftigt dich?":"2. Which topic is on your mind?",
"❤️ Liebe & Beziehung":"❤️ Love & relationship",
"👨‍👩‍👧 Familie & Freundschaft":"👨‍👩‍👧 Family & friendship",
"💼 Arbeit & Geld":"💼 Work & money",
"🔮 Zukunft & Entscheidungen":"🔮 Future & decisions",
"🌙 Sorgen & schwierige Situationen":"🌙 Worries & difficult situations",
"🦁 Stärke & Selbstvertrauen":"🦁 Strength & self-confidence",
"🦋 Veränderung & Neuanfang":"🦋 Change & new beginnings",
"🤝 Vertrauen & Menschen":"🤝 Trust & people",
"✨ Innere Ruhe":"✨ Inner peace",
"🌟 Allgemeines Leben":"🌟 Life in general",
"ELIAS schreibt – Antwort anzeigen":"ELIAS is writing – show the answer",
"Eine andere Antwort":"Another answer",
"Neu auswählen":"Choose again",
"Folge ELIAS SPIRIT":"Follow ELIAS SPIRIT",
"Weitere Videos und Veröffentlichungen findest du auf seinen Kanälen.":"More videos and publications can be found on his channels.",
"Manchmal trifft die Eingebung nicht sofort.":"Sometimes inspiration does not arrive right away.",
}

# add data-en next to every data-de occurrence
missing=[]
for de,en in EN.items():
    needle='data-de="%s"'%de
    if needle not in s:
        missing.append(de); continue
    s=s.replace(needle,'data-de="%s" data-en="%s"'%(de,en.replace('"','&quot;')),1)
if missing:
    print("MISSING data-de:",missing)

# English content blocks for the nine German blocks
EN_BLOCKS={
0:"""<p><strong class="gold">ELIAS SPIRIT</strong> is a clairvoyant who works with intuition, card reading and reading the coffee cup.</p>
<p>His special passion belongs to perception, to recognising connections, and to sharing personal impressions and spiritual inspiration.</p>
<p>ELIAS SPIRIT comes from Lebanon and shares his thoughts, impulses and predictions with people who are interested in spirituality and intuitive perception.</p>""",
1:"""<p>2027 could become a year in which political relations keep changing internationally. Many states face the task of protecting their interests while at the same time finding ways to cooperate. The world is increasingly shaped by economic interests, security questions, technology and the competition for influence.</p>
<p>For people this means following the news attentively and not treating every headline as final truth straight away. Political decisions can affect energy prices, trade, travel, jobs and daily life, including in countries that are not directly involved in a conflict.</p>
<p>An important thought for 2027 is therefore this: stay calm, check information from different sources, and do not let fear or rumours guide you. Conversation, diplomacy and cooperation remain decisive when tensions are to be reduced.</p>
<h4>What to pay attention to</h4>
<p>International negotiations, political changes, new alliances, economic agreements, and the effect of political decisions on ordinary families.</p>""",
2:"""<p>Conflicts and the search for peace will remain important themes in 2027 as well. In various regions political tensions, security interests and historical conflicts can influence the situation. At the same time the wish for stability, protection and a normal life will be especially strong for many people.</p>
<p>A responsible view of the future must not claim that particular wars or events are certain to happen. Developments depend on decisions, negotiations, social pressure and many unpredictable factors.</p>
<p>For every individual it matters to stay human: not judging people by their origin, not using suffering for political propaganda, and looking for reliable information. Peace does not begin with governments alone, but also in how we treat one another.</p>
<h4>What to pay attention to</h4>
<p>Peace talks, humanitarian aid, the protection of civilians, diplomatic initiatives, and the voices of the people affected by conflicts.</p>""",
3:"""<p>Economic changes could be especially noticeable for many households in 2027. Prices, energy, housing costs, employment and international trade relations influence how safely people can plan their future. Some sectors could see new opportunities while others come under pressure to change.</p>
<p>Technological developments and new ways of working could change professions. Further training, adaptability and a conscious approach to money will therefore remain important themes. Anyone who knows their expenses, builds savings where possible and checks decisions carefully can respond better to uncertainty.</p>
<p>The most important message is not to be afraid of financial change, but to be prepared. Big promises and quick profits should be viewed critically. In money matters facts and realistic planning are more important than rumours.</p>
<h4>What to pay attention to</h4>
<p>Price developments, the labour market, new professional fields, housing costs, energy, and your own financial planning.</p>""",
4:"""<p>Environmental and climate questions will play a large role worldwide in 2027. Many regions are dealing with heat, water shortages, heavy rainfall, forest fires and the protection of natural habitats. How strongly individual places are affected cannot be predicted in a general way.</p>
<p>Preparation therefore becomes more important: cities and communities must protect their infrastructure, people need reliable warning systems, and families should know how to behave in local dangers. Small everyday decisions can also help to use resources more consciously.</p>
<p>Nature deserves attention and respect. Instead of reading every unusual weather situation as a sign of a particular event, one should pay attention to scientific information and local warnings.</p>
<h4>What to pay attention to</h4>
<p>Official weather warnings, water and energy supply, protective measures, environmental policy, and the way natural resources are handled.</p>""",
5:"""<p>Technology and artificial intelligence could move even more strongly into everyday life in 2027. They can change work processes, make new services possible and make access to knowledge easier. At the same time questions arise about privacy, security, manipulation and the future of certain professions.</p>
<p>People will have to learn to examine digital content critically. Not every picture, every video and every message on the internet is real. It becomes more important to compare sources, protect personal data and use digital tools consciously.</p>
<p>Technology should serve people and not replace their own judgement. Anyone who stays curious and keeps learning can understand new possibilities better without blindly following every technical trend.</p>
<h4>What to pay attention to</h4>
<p>AI at work, digital security, privacy, new learning opportunities, and the question of how technology is used responsibly.</p>""",
6:"""<p>Socially too, 2027 could be a year in which many people rearrange their priorities. Questions of cohesion, trust, family, friendship and mutual support gain importance when life changes quickly.</p>
<p>Digital communication brings people together but can also create misunderstandings and distance. Personal conversations, listening and honest encounters remain important. Not every difference of opinion has to become a quarrel.</p>
<p>For the individual it can help to cultivate relationships consciously, to respect boundaries and to value the people who are there in difficult times. A strong community grows from small daily actions: respect, patience, helpfulness and honesty.</p>
<h4>What to pay attention to</h4>
<p>How people treat one another, family support, loneliness, digital habits, and the willingness to listen to each other.</p>""",
7:"""<p>For many people 2027 will be an opportunity to review their own direction. Some will think about a professional change, others about relationships, places to live, education or personal goals. Not every change has to happen immediately.</p>
<p>A clear look at your own values can help you make decisions. What gives strength? Which obligations really matter? Which habits cost unnecessary energy? Such questions can help to create more order and clarity step by step.</p>
<p>The future is not completely fixed. Decisions, encounters and new information can change a path. That is why it makes sense to stay open without giving in to every outside pressure.</p>
<h4>What to pay attention to</h4>
<p>Your own goals, recurring problems, new chances to learn, personal boundaries, and decisions with long-term consequences.</p>""",
8:"""<strong>And my prediction for 2028:</strong>
It will be even harder than 2027. More on that I will publish before the end of 2027.""",
}

ms=list(re.finditer(r'<div data-lang="de">(.*?)</div>',s,re.S))
assert len(ms)==9, len(ms)
for i in range(len(ms)-1,-1,-1):
    m=ms[i]
    en=EN_BLOCKS[i]
    ins='\n          <div data-lang="en" hidden>\n            %s\n          </div>'%en
    s=s[:m.end()]+ins+s[m.end():]

# language gate: three languages
old_gate="""    <p>Wähle deine Sprache / اختار لغتك</p>
    <div class="language-buttons">
      <button class="gold-button" onclick="enterSite('de')">Deutsch</button>
      <button class="gold-button" onclick="enterSite('lb')">العربية اللبنانية</button>
    </div>"""
new_gate="""    <p class="gate-label">Wähle deine Sprache · اختار لغتك · Choose your language</p>
    <div class="language-buttons">
      <button class="gold-button" onclick="enterSite('de')">Deutsch</button>
      <button class="gold-button" onclick="enterSite('lb')">العربية اللبنانية</button>
      <button class="gold-button" onclick="enterSite('en')">English</button>
    </div>"""
assert old_gate in s
s=s.replace(old_gate,new_gate,1)

# nav language switch -> three buttons
old_sw='<button class="language-switch" onclick="toggleLanguage()">DE / LB</button>'
new_sw='''<div class="lang-switch" role="group" aria-label="Language">
        <button type="button" data-l="de" onclick="setLanguage('de')">DE</button>
        <button type="button" data-l="lb" onclick="setLanguage('lb')">LB</button>
        <button type="button" data-l="en" onclick="setLanguage('en')">EN</button>
      </div>'''
assert old_sw in s
s=s.replace(old_sw,new_sw,1)

# setLanguage for three languages
old_set=s[s.index('function setLanguage(language){'):s.index('/* Fenster der Prognosebereiche')]
new_set='''function setLanguage(language){
  currentLanguage=language;
  const rtl=language==="lb";
  document.documentElement.lang=rtl?"ar":language;
  document.documentElement.dir=rtl?"rtl":"ltr";
  document.body.dir=rtl?"rtl":"ltr";
  document.querySelectorAll("[data-de][data-lb]").forEach(el=>{
    const value=el.dataset[language]||el.dataset.de;
    if(value!==undefined)el.textContent=value;
  });
  document.querySelectorAll("[data-lang]").forEach(el=>{
    el.hidden=el.dataset.lang!==language;
  });
  document.querySelectorAll(".lang-switch button").forEach(b=>{
    b.classList.toggle("active",b.dataset.l===language);
  });
  if(typeof refreshLanguage==="function")refreshLanguage();
}

'''
s=s.replace(old_set,new_set,1)

open(p,'w',encoding='utf-8').write(s)
print("patched ok, size",len(s),"delta",len(s)-len(orig))
