/* ===== Ergänzende Bereiche: Geld und Gesundheit ===== */
const EXTRA_ASKS={
money:{name:{de:"Geld & Sicherheit",lb:"المصاري والأمان",en:"Money & security"},subs:[
{t:{de:"Finanzielle Sorgen",lb:"همّ المصاري",en:"Financial worries"},l:{de:"Geldnot ist selten nur eine Zahl. Sie sitzt im Nacken und macht jede Entscheidung schwerer, als sie sein müsste.",lb:"ضيق المصاري مش رقم وبس. بيقعد بظهرك وبيخلّي كل قرار تقيل أكتر ما لازم يكون.",en:"Money trouble is rarely just a number. It sits on your shoulders and makes every decision heavier than it needs to be."}},
{t:{de:"Ein neuer Job und mehr Einkommen",lb:"شغل جديد ودخل أكبر",en:"A new job and more income"},l:{de:"Mehr Einkommen kommt fast nie aus einem einzigen großen Sprung, sondern aus einer Reihe kleiner Entscheidungen, die du heute triffst.",lb:"الدخل الأكبر ما بيجي إلا نادراً من قفزة وحدة كبيرة، بيجي من سلسلة قرارات صغيرة عم تتخذها اليوم.",en:"More income almost never comes from one big jump. It comes from a row of small decisions you make today."}},
{t:{de:"Schulden und Verpflichtungen",lb:"الديون والالتزامات",en:"Debts and obligations"},l:{de:"Schulden sind kein Beweis für Charakterschwäche. Sie sind eine Situation, und Situationen lassen sich ordnen, wenn man sie einmal ehrlich aufschreibt.",lb:"الدين مش دليل ضعف بالشخصية. الدين وضع، والوضع بينترتّب لما تكتبه مرة بصدق.",en:"Debt is not proof of weak character. It is a situation, and situations can be put in order once you write them down honestly."}},
{t:{de:"Sparen und Rücklagen",lb:"التوفير والمدّخرات",en:"Saving and reserves"},l:{de:"Rücklagen sind keine Verzichtsübung. Sie sind der Beweis, dass du dir selbst für später vertraust.",lb:"المدّخرات مش تمرين حرمان. هنّي الدليل إنك واثق بنفسك لبعدين.",en:"Reserves are not an exercise in self-denial. They are proof that you trust yourself for later."}},
{t:{de:"Eine große Anschaffung",lb:"شراء كبير",en:"A big purchase"},l:{de:"Bei einer großen Anschaffung entscheidet nicht der Preis allein, sondern ob sie dein Leben wirklich leichter macht oder nur den Wunsch nach Erleichterung bedient.",lb:"بالشراء الكبير ما بيقرّر السعر لحالو، بيقرّر إذا بيفرّج حياتك فعلاً ولا بس بيلبّي رغبة إنك ترتاح.",en:"With a big purchase the price alone does not decide, but whether it truly makes your life easier or only satisfies a wish for relief."}}
]},
health:{name:{de:"Gesundheit & Energie",lb:"الصحة والطاقة",en:"Health & energy"},subs:[
{t:{de:"Erschöpfung und Müdigkeit",lb:"التعب والإرهاق",en:"Exhaustion and fatigue"},l:{de:"Müdigkeit ist oft nicht der Mangel an Schlaf, sondern der Mangel an Ruhe, die du dir selbst erlaubst.",lb:"التعب كتير مرات مش نقص نوم، هو نقص راحة بتسمح فيها لنفسك.",en:"Fatigue is often not a lack of sleep but a lack of rest you allow yourself."}},
{t:{de:"Körperliche Beschwerden",lb:"وجع بالجسم",en:"Physical complaints"},l:{de:"Der Körper spricht selten leise, wenn man ihn lange überhört hat. Was du jetzt spürst, ist eine Information, keine Strafe.",lb:"الجسم ما بيحكي بهدوء لما تتجاهلو كتير. اللي عم تحسّو هلق معلومة، مش عقاب.",en:"The body rarely speaks quietly once it has been ignored for long. What you feel now is information, not punishment."}},
{t:{de:"Schlaf und innere Unruhe",lb:"النوم والقلق الداخلي",en:"Sleep and inner restlessness"},l:{de:"Innere Unruhe lässt sich nicht wegdenken. Sie beruhigt sich, wenn du ihr einen festen Platz am Tag gibst, statt sie in die Nacht zu schieben.",lb:"القلق الداخلي ما بينشال بالتفكير. بيهدى لما تعطيه وقت ثابت بالنهار بدل ما تدفشو عالليل.",en:"Inner restlessness cannot be thought away. It calms once you give it a fixed place during the day instead of pushing it into the night."}},
{t:{de:"Ernährung und Gewohnheiten",lb:"الأكل والعادات",en:"Eating and habits"},l:{de:"Gewohnheiten ändern sich nicht durch Härte gegen dich selbst, sondern durch kleine Wiederholungen, die du auch an schlechten Tagen schaffst.",lb:"العادات ما بتتغيّر بالقسوة على نفسك، بتتغيّر بتكرار صغير تقدر تعملو حتى بالنهار الوحش.",en:"Habits do not change through harshness toward yourself, but through small repetitions you can manage even on bad days."}},
{t:{de:"Kraft nach einer schweren Zeit",lb:"القوة بعد فترة صعبة",en:"Strength after a hard time"},l:{de:"Nach einer schweren Zeit ist nicht der alte Zustand das Ziel. Das Ziel ist, dass du wieder Vertrauen in deinen eigenen Rhythmus findest.",lb:"بعد فترة صعبة الهدف مش ترجع متل قبل. الهدف إنك ترجع تثق بإيقاعك أنت.",en:"After a hard time, returning to how you were is not the goal. The goal is trusting your own rhythm again."}}
]}
};

const EXTRA_INTRO={
money:{
de:[
"Wenn es um Geld geht, geht es selten nur um Geld. Es geht um Ruhe, um Selbstachtung und um die Frage, ob du dir dein eigenes Leben noch leisten kannst.",
"Ein klarer Blick auf die eigenen Zahlen ist unangenehm, aber er ist der einzige Moment, in dem aus Druck wieder eine Aufgabe wird, die man lösen kann.",
"Wer in finanziellen Fragen nur auf Hoffnung setzt, macht sein Leben von Zufällen abhängig. Wer rechnet, behält die Richtung in der Hand.",
"Geld ist kein Maß für deinen Wert. Es ist ein Werkzeug, und Werkzeuge gehorchen dem, der sie bewusst benutzt, nicht dem, der sie fürchtet.",
"Die meisten finanziellen Wendepunkte entstehen nicht durch einen großen Gewinn, sondern durch das Ende einer kleinen, stillen Verschwendung."
],
lb:[
"لما يكون الحكي عن المصاري، نادراً بيضل الحكي عن مصاري بس. الحكي عن راحة، وعن كرامة، وعن إذا بعدك تقدر تتحمّل مصاريف حياتك.",
"النظرة الصافية عالأرقام بتوجع، بس هي اللحظة الوحيدة اللي بيرجع فيها الضغط شغلة فيك تحلّها.",
"اللي بيعتمد بالمصاري على الأمل بس، بيعرّض حياتو للصدفة. اللي بيحسب، بيضل ماسك الاتجاه.",
"المصاري مش مقياس لقيمتك. هنّي أداة، والأداة بتطيع اللي بيستعملها بوعي، مش اللي بيخاف منها.",
"أغلب التحوّلات المالية ما بتجي من ربح كبير، بتجي من نهاية تبذير صغير وصامت."
],
en:[
"When it comes to money, it is rarely about money alone. It is about calm, about self-respect, and about whether you can still afford your own life.",
"A clear look at your own numbers is unpleasant, but it is the only moment when pressure turns back into a task you can solve.",
"Anyone who relies only on hope in financial matters makes their life depend on coincidence. Anyone who calculates keeps the direction in their own hands.",
"Money is no measure of your worth. It is a tool, and tools obey the one who uses them consciously, not the one who fears them.",
"Most financial turning points do not come from one big gain, but from the end of a small, quiet waste."
]},
health:{
de:[
"Gesundheit zeigt sich nicht nur in Werten und Befunden. Sie zeigt sich darin, wie du morgens aufstehst und wie viel von dir am Abend noch übrig ist.",
"Der Körper ist kein Gegner, den man besiegen muss. Er ist der einzige Verbündete, der nie kündigt, auch wenn du ihn lange nicht gefragt hast.",
"Energie entsteht nicht nur aus Schlaf. Sie entsteht daraus, dass du aufhörst, gegen deinen eigenen Rhythmus zu arbeiten.",
"Viele Beschwerden sind kein Zeichen von Schwäche, sondern ein Zeichen dafür, dass du zu lange über deine Grenzen gegangen bist, ohne es zuzugeben.",
"Wer auf seinen Körper hört, während es ihm noch gut geht, muss später weniger reparieren."
],
lb:[
"الصحة ما بتظهر بالأرقام والتحاليل بس. بتظهر كيف بتقوم الصبح وكيف بتضل فيك طاقة بآخر النهار.",
"الجسم مش عدو لازم تغلبو. هو الرفيق الوحيد اللي ما بيستقيل، حتى لو صرلك كتير ما سألتو.",
"الطاقة ما بتجي من النوم بس. بتجي لما تبطّل تمشي عكس إيقاعك.",
"كتير من الأوجاع مش علامة ضعف، هي علامة إنك عدّيت حدودك فترة طويلة بلا ما تعترف.",
"اللي بيسمع جسمه وهو بعدو منيح، بيحتاج يصلّح أقل بعدين."
],
en:[
"Health does not show only in values and test results. It shows in how you get up in the morning and how much of you is left in the evening.",
"The body is not an opponent to be defeated. It is the only ally that never resigns, even if you have not asked it anything for a long time.",
"Energy does not come from sleep alone. It comes from you no longer working against your own rhythm.",
"Many complaints are not a sign of weakness but a sign that you crossed your limits for too long without admitting it.",
"Anyone who listens to their body while it is still well has less to repair later."
]}};

const EXTRA_TIPS={
money:{
de:["Schreibe alle festen Ausgaben einmal auf, bevor du eine Entscheidung triffst.","Trenne Wünsche von Verpflichtungen, bevor du Geld verteilst.","Baue einen kleinen Puffer auf, auch wenn er am Anfang winzig wirkt.","Sprich über Geld mit jemandem, der ruhig rechnet, nicht mit jemandem, der nur beruhigt.","Prüfe jede große Ausgabe eine Nacht lang, bevor du sie machst."],
lb:["اكتب كل المصاريف الثابتة مرة قبل ما تتخذ قرار.","فرّق بين الرغبات والالتزامات قبل ما توزّع المصاري.","كوّن احتياطي صغير حتى لو بأول شي بيبان ضئيل.","احكي بالمصاري مع حدا بيحسب بهدوء، مش مع حدا بس بيطمّنك.","خلّي كل شراء كبير يمرّ ليلة قبل ما تعملو."],
en:["Write down all fixed expenses once before making a decision.","Separate wishes from obligations before you distribute money.","Build a small buffer, even if it looks tiny at the start.","Talk about money with someone who calculates calmly, not someone who only reassures.","Let every big expense pass one night before you make it."]},
health:{
de:["Beobachte eine Woche lang, wann deine Energie sinkt, statt es zu bewerten.","Geh früher ins Bett, bevor du es musst, nicht erst wenn nichts mehr geht.","Bewege dich täglich kurz, auch wenn es nur ein Spaziergang ohne Ziel ist.","Sag einen Termin ab, wenn dein Körper schon zweimal deutlich Nein gesagt hat.","Trink Wasser, bevor der Kaffee zur Lösung wird."],
lb:["راقب أسبوع كامل وقتاش تنزل طاقتك، بلا ما تحكم على حالك.","نام أبكر قبل ما تضطر، مش بس لما يوقف كل شي.","تحرّك شوي كل يوم، حتى لو مشية بلا هدف.","ألغي موعد لما جسمك يقول لا مرتين بصراحة.","اشرب مي قبل ما يصير القهوة هي الحل."],
en:["Observe for one week when your energy drops instead of judging it.","Go to bed earlier before you have to, not only when nothing works anymore.","Move a little every day, even if it is only a walk without a destination.","Cancel an appointment when your body has clearly said no twice.","Drink water before coffee becomes the solution."]}
};

Object.assign(ASKS,EXTRA_ASKS);
Object.assign(topics,{
  money:{de:"Geld und Sicherheit",lb:"المصاري والأمان",intro:EXTRA_INTRO.money.de,introLb:EXTRA_INTRO.money.lb},
  health:{de:"Gesundheit und Energie",lb:"الصحة والطاقة",intro:EXTRA_INTRO.health.de,introLb:EXTRA_INTRO.health.lb}
});
Object.assign(EN_TOPICS,{money:EXTRA_INTRO.money.en,health:EXTRA_INTRO.health.en});
Object.assign(tipsForTopic,EXTRA_TIPS);
Object.assign(EN_TIPS,{money:EXTRA_TIPS.money.en,health:EXTRA_TIPS.health.en});
