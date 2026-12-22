
let currentLanguage = "de";
let selectedType = "";
let selectedTopic = "";
let tipIndex = 0;

function enterSite(language){
  document.getElementById("languageScreen").style.display="none";
  setLanguage(language);
}
function toggleLanguage(){
  setLanguage(currentLanguage==="de"?"lb":"de");
}
function setLanguage(language){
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

/* Fenster der Prognosebereiche öffnen und schliessen */
function toggleForecast(button){
  const content=button.nextElementSibling;
  const isOpen=!content.hidden;
  content.hidden=isOpen;
  button.querySelector(".plus").textContent=isOpen?"+":"−";
}

/* ================= Briefe für 2027 ================= */
const L = {
de:{
open:[
"Vielleicht hast du diese Seite nicht zufällig geöffnet. Manchmal sucht ein Mensch genau in dem Moment eine Antwort, in dem er aufhört, gegen seine eigene Ruhe zu kämpfen.",
"Ich schreibe dir diesen Brief ohne Eile. Lies ihn langsam, denn diese Worte sind nicht für den Lärm gedacht, sondern für den stillen Teil in dir.",
"Es gibt Tage, an denen alles zu viel wirkt. Für solche Tage habe ich diesen Brief geschrieben, damit du etwas in der Hand hast, das nicht schreit.",
"Was du gerade im Kopf herumträgst, kennst nur du. Ich kenne nur die Richtung, in die solche Gedanken meistens führen, und ich möchte dir etwas mitgeben.",
"Ich habe lange über die Menschen nachgedacht, die nachts wach liegen und niemandem sagen, was sie bedrückt. Vielleicht gehörst du heute zu ihnen.",
"Dieser Brief ist kein Urteil und keine Prophezeiung. Er ist ein Gespräch, wie ich es mit jemandem führen würde, der mir gegenübersitzt.",
"Manche Fragen werden leiser, wenn man sie aufschreibt. Dieser Brief ist ein Versuch, dir beim Aufschreiben zu helfen, ohne dass du etwas leisten musst.",
"Ich möchte ehrlich mit dir sein: Das kommende Jahr wird nicht alles lösen. Aber es kann dir zeigen, was in dir stärker ist, als du denkst.",
"Wenn du in letzter Zeit oft müde bist, dann hat das meistens einen Grund, der nicht im Kalender steht. Ich möchte, dass du diesen Grund ernst nimmst.",
"Es gibt einen Moment am Tag, in dem du nichts mehr erklären musst. Ich hoffe, du findest ihn in diesem Jahr öfter.",
"Zwischen dem, was du willst, und dem, was du tust, liegt oft nur ein Gespräch mit dir selbst. Ich lade dich zu diesem Gespräch ein.",
"Ich habe Menschen erlebt, die alles hatten und innerlich leer waren, und andere, die wenig hatten und ruhig schliefen. Der Unterschied lag nie im Besitz.",
"Für dich, der du das hier liest, habe ich keine großen Versprechen. Nur einen klaren Gedanken, der dich weiterbringt, wenn du ihn zulässt.",
"Manchmal ist der wichtigste Schritt nicht nach vorne, sondern zur Seite, damit du siehst, was du hinter dir lässt.",
"Du musst nicht alles glauben, was ich schreibe. Nimm nur das, was in dir ein leises Ja auslöst, und lass den Rest ruhig liegen.",
"Ich schreibe diese Zeilen in der Überzeugung, dass ein Mensch nicht verloren ist, solange er noch ehrlich mit sich sprechen kann."
],
reflect:[
"Die letzten Monate haben vielen gezeigt, wie schnell sich Rahmen verändern können: Preise, Arbeit, Pläne mit Menschen, die man sicher glaubte. Wer in dieser Zeit nicht ständig gegen alles ankämpft, sondern unterscheidet, was er wirklich beeinflussen kann, wird ruhiger durch das Jahr kommen.",
"Es fällt auf, wie viele Menschen ihre Kraft in Erklärungen stecken. Sie erklären, warum es schwer ist, warum andere schuld sind, warum es nicht geht. Diese Erklärungen sind nicht falsch, aber sie bewegen nichts, und irgendwann wird daraus ein Muster.",
"Ein Mensch kann sehr beschäftigt sein und trotzdem an derselben Stelle stehen. Beschäftigung ist nicht dasselbe wie Richtung, und das ist eine der unbequemsten Erkenntnisse, die man haben kann.",
"Was du in diesem Jahr brauchst, ist kein perfekter Plan, sondern ein klarer erster Schritt. Die meisten Menschen scheitern nicht an Schwierigkeiten, sondern daran, dass sie zu lange auf den richtigen Moment warten.",
"Es gibt in jedem Leben ein Thema, das immer wieder zurückkommt, egal wie oft man es wegschiebt. Meistens ist es kein Zufall, sondern eine Aufgabe, die noch nicht zu Ende gedacht wurde.",
"Ich sehe oft, dass Menschen von anderen erwarten, was sie sich selbst nicht geben: Geduld, Nachsicht, ein ehrliches Wort. Diese Erwartung ist nachvollziehbar, aber sie macht abhängig von Dingen, die man nicht steuern kann.",
"Angst hat eine eigene Sprache. Sie spricht in kurzen Sätzen: nie, immer, unmöglich, zu spät. Wenn du bemerkst, dass deine Gedanken so klingen, lohnt es sich, einen Schritt zurückzutreten und langsamer zu denken.",
"Die Zeit arbeitet nicht gegen dich, auch wenn es sich so anfühlt. Vieles, was jetzt verschlossen wirkt, wird sich öffnen, sobald du aufhörst, mit Gewalt an die Tür zu schlagen.",
"Viele Menschen warten auf ein Zeichen von außen, dabei gibt es in ihrem Leben längst eines: ein Gedanke, der nicht mehr verschwindet. Wiederholung ist oft die Art, wie das Innere spricht.",
"Vertrauen ist keine Entscheidung, die man einmal trifft. Es wird jeden Tag neu geprüft, in kleinen Momenten, in denen jemand pünktlich ist, zuhört oder auch dann ehrlich bleibt, wenn es unbequem wird.",
"Ein Teil deiner Müdigkeit kommt nicht von zu wenig Schlaf, sondern von zu vielen offenen Entscheidungen. Der Kopf rechnet dauernd, weil etwas Wichtiges noch keinen Platz bekommen hat.",
"Es ist erstaunlich, wie stark die Umgebung einen Menschen prägt. Wer immer nur Menschen um sich hat, die zweifeln, wird irgendwann müde vom eigenen Mut. Das ist keine Schwäche, sondern eine Gesetzmäßigkeit.",
"In schwierigen Jahren zeigt sich, wer bleiben will und wer nur da war, solange es leicht war. Das ist schmerzhaft, aber es macht eine Ordnung sichtbar, die man sonst nie erkannt hätte.",
"Manche Menschen sind nicht kalt, sondern beschäftigt mit einem eigenen Kampf, den sie niemandem zeigen. Das entschuldigt nicht alles, aber es erklärt manches, was dich verletzt hat.",
"Was dir fehlt, ist oft nicht mehr Anstrengung, sondern mehr Ordnung im Kopf. Ein aufgeräumter Tag beginnt selten am Morgen, sondern am Abend davor, mit einer klaren Entscheidung.",
"Es gibt eine Form von Hoffnung, die niemand sieht: weiterzugehen, ohne zu wissen wohin. Sie ist still, aber sie ist stärker als jede große Erzählung über die Zukunft.",
"Ich habe bemerkt, dass Menschen, die offen über ihre Grenzen sprechen, selten einsam sind. Wer sich nicht ständig überfordert, bleibt länger ansprechbar, für sich und für andere.",
"Wenn du zurückblickst und nur die Fehler siehst, dann liegt das oft daran, dass du in dieser Zeit sehr aufmerksam warst. Aufmerksamkeit schmerzt manchmal mehr als Gleichgültigkeit.",
"Ein Mensch kann gleichzeitig dankbar und unzufrieden sein. Das klingt wie ein Widerspruch, ist aber der ehrlichste Zustand, den ich kenne, und er bewegt viel mehr als reine Zufriedenheit.",
"Es gibt in deinem Leben etwas, das dir immer wieder Kraft gibt, ohne dass du es geplant hast. Finde heraus, was das ist, und gib ihm bewusst Raum.",
"Echtes Unglück entsteht selten aus einem großen Ereignis. Meistens sind es kleine Verzichte, die jahrelang nicht ausgesprochen wurden.",
"Manchmal ist der wichtigste Satz nicht Ja, sondern Nein. Es ist der Satz, der dir das Jahr über die meisten Menschen vom Hals hält, die keine Verantwortung übernehmen wollen.",
"Was du in anderen bewunderst, ist meistens etwas, das du selbst noch nicht erlaubst. Bewunderung ist oft nur der Blick auf eine eigene ungelebte Möglichkeit.",
"Du bist in diesem Jahr nicht dazu da, für jemandes Erwartungen erwachsen zu werden. Erwachsen ist, wer seine eigenen Grenzen kennt und sie friedlich verteidigt."
],
guide:[
"Nimm dir diese Woche zehn Minuten, in denen dein Telefon in einem anderen Zimmer liegt. Fragen werden leiser, wenn der Lärm aufhört, und in dieser Stille sortiert sich mehr als du denkst.",
"Schreibe die drei wichtigsten offenen Entscheidungen auf ein Blatt. Nicht aufschreiben, was du denkst, sondern was du fühlst, wenn du sie liest. Der Rest wird klarer.",
"Wenn dich ein konkretes Verhalten verletzt, sprich es einmal an, ohne dich zu entschuldigen und ohne Vorwürfe. Danach hast du eine Antwort, auch wenn du sie nicht hören wolltest.",
"Bezahle in diesem Jahr nichts mit Wut, was du mit Ruhe billiger bekommst. Wut ist teuer, auch wenn sie im Moment richtig wirkt.",
"Prüfe, wem du deine Zeit gibst, und ob diese Menschen merken, dass du da bist. Wer deine Ruhe erreichen kann, sollte sie verdienen.",
"Baue einen kleinen festen Rhythmus in deine Woche ein: eine Stunde, die nur dir gehört. Halte ihn, als wäre er Pflicht, und du wirst in diesem Jahr mehr leisten.",
"Hör auf, auf einen besseren Moment zu warten. Der bessere Moment entsteht meistens erst, wenn du eine kleinere Version des Plans begonnen hast.",
"Wenn du in einer Sache feststeckst, frage nicht nur, wie du sie lösen kannst, sondern ob sie gelöst werden will. Manche Dinge wollen einfach verstanden werden.",
"Vergiss die Worte anderer nicht so schnell, aber prüfe sie an ihren Taten. Wer dir zuverlässig begegnet, hat mehr Wert als jemand, der dich gut beschreibt.",
"Rede über Geld, in deiner Familie, mit deinem Partner, mit dir selbst. Zahlen, die niemand ausspricht, werden meistens zu Streit, den niemand meinte.",
"Wenn du einen Entschluss fasst, setze nicht drei Ziele, sondern eines. Ein erfülltes Ziel verändert den Blick auf alle anderen.",
"Suche dir ein Gespräch mit einem Menschen, der dir ehrlich widersprechen darf. Wer nur Zustimmung gibt, hilft dir nicht, Freundlichkeit und Wahrheit unterscheiden sich.",
"Halte eine Woche lang fest, was du jeden Tag getan hast, und lies es am Sonntag. Du wirst erkennen, was dir Kraft gibt und was nur Zeit nimmt.",
"Wenn dir jemand gut tut, sage es ihm, und sei es nur in einem kurzen Satz. Menschen merken Erklärung mehr als Stille.",
"Bitte einmal in diesem Jahr um Hilfe, bevor du völlig erschöpft bist. Der richtige Moment dafür kommt früher, als man denkt.",
"Lege eine Sache beiseite, die du seit Monaten mit dir trägst und die nichts bewegt. Nicht um sie zu vergessen, sondern damit du wieder Platz hast.",
"Wenn eine Nachricht dich ärgert, warte bis zum nächsten Tag. Die meisten Antworten sind am Morgen besser, und manche sind dann überflüssig.",
"Verbringe einen Abend ohne Bildschirm und mit einem Menschen. Es klingt einfach, und genau darin liegt der Widerstand.",
"Schau dir deine Ausgaben an, nicht mit Angst, sondern mit Neugier. Wer weiß, wohin sein Geld geht, entscheidet deutlich ruhiger.",
"Wenn du jahrelang dasselbe getan hast und sich nichts verändert hat, versuche etwas Kleines anders zu machen, jeden Tag. Wiederholung bricht nicht durch Willen, sondern durch neue Details.",
"Frage dich bei jeder Beschwerde, die du laut aussprichst: Will ich das ändern, oder will ich nur gehört werden? Beides ist erlaubt, aber nur eines verändert dein Leben.",
"Lass dich auf einen Menschen ein, der dir gut tut, und erzähle es niemandem zur Sicherheit. Manchmal zerstört zu viel Öffentlichkeit, was still hätte wachsen können.",
"Wenn du müde bist, ruhe dich aus, statt dich zu beschäftigen. Erholung, die als Strafe erlebt wird, heilt nichts.",
"Setze dir für dieses Jahr eine Grenze, die du nicht verhandelst. Eine einzige genügt, und sie wird mehr Ordnung bringen als zehn Vorsätze.",
"Prüfe, was du beruflich tust, ob es dich näher an dein Leben bringt oder nur an Geld. Beides darf wichtig sein, aber nur eines hat Bestand."
],
close:[
"Ich wünsche dir ein Jahr, in dem du nicht immer stärker werden musst, um ruhig zu sein.",
"Vielleicht trifft die Eingebung nicht sofort. Bleib da, sie kommt meistens einen Tag später, wenn man nicht mehr wartet.",
"Nimm diesen Brief mit, aber vergiss nicht, dass du selbst lesen lernst, was dir gut tut.",
"Und wenn etwas schwer wird, erinnere dich: Auch ein harter Tag hat einen Rand, an dem er endet.",
"Ich würde dir gerne versprechen, dass alles leicht wird. Wahr ist: Es wird klarer, und Klarheit hat auch einen Wert.",
"Halte fest, was dir gut tut, und gib es nicht für Beifall her.",
"Es liegt in diesem Jahr kein Urteil über dich, nur eine Aufgabe, und Aufgaben kann man lösen.",
"Wenn du diesen Brief irgendwann wieder liest, wirst du merken, dass du einen Satz jetzt anders verstehst.",
"Ich glaube, du weißt längst, was zu tun ist. Ich wollte nur, dass du es einmal ruhig liest.",
"Die Tür, die du suchst, ist oft nicht verschlossen, sondern ungeöffnet, weil du sie woanders vermutest.",
"Sei nicht zu streng mit dir. Auch langsam gehen bringt dich an Orte, an denen du noch nie warst.",
"Das Jahr gehört dir nicht allein, aber dein Umgang mit ihm gehört ganz dir.",
"Wenn du heute nichts änderst und trotzdem diesen Brief gelesen hast, hast du schon etwas bewegt.",
"Ich hoffe, du hörst in diesem Jahr öfter dein eigenes Ja, und es klingt nicht mehr wie ein Vielleicht.",
"Bleib, auch wenn es unbequem wird, denn die unbequemen Tage sind die, an denen man erwachsen wird.",
"Ich lass dich mit diesem Gedanken allein, aber nicht ohne ihn zu wiederholen: Es liegt nicht alles in deiner Hand, aber genug."
]
},
lb:{
open:[
"يا ريت ما تكون فتحت هالصفحة بالصدفة. أحياناً الواحد بيلاقي الجواب باللحظة اللي بيبطّل فيها يقاوم راحته.",
"عم اكتبلك هالرسالة بلا استعجال. اقراها برواق، لأن هالكلام مش للضجّة، هو للجزء الهادي فيك.",
"في أيام بيصير فيها كل شي تقيل. لهالأيام كتبت هالرسالة، لحتى يكون معك شي ما بيصرخ.",
"اللي عم تحملو براسك هلق، ما حدا بيعرفو غيرك. أنا بعرف بس الطريق اللي بتمشي فيه هالأفكار، وبدي عطيك شي من عندي.",
"كتير فكرت بالناس اللي بتسهر وما بتخبّر حدا شو عم يقلقها. يمكن إنت اليوم واحد منهم.",
"هالرسالة مش حكم ولا تنبؤ. هي حكي، متل الحكي اللي بعملو مع حدا قاعد قدّامي.",
"في أسئلة بتخفّ لما تكتبها. هالرسالة محاولة ساعدك بكتابتها، بلا ما تكون مضطر تعمل شي.",
"بدي كون صريح معك: السنة الجايّة ما رح تحلّ كل شي. بس رح تفرجيك شو فيك أقوى مما بتظن.",
"إذا إنت كتير تعبان هالفترة، في سبب لك تعبك مش مكتوب بالتقويم. بدي إياك تاخد هالسبب بجدّية.",
"في وقت بالنهار ما بتحتاج تشرح فيه شي لحدا. يا ريت تلاقيه هالسنة كتير.",
"بين اللي بدك ياه واللي عم تعملو، في كتير مرات بس حكي مع حالك. أنا بدعوك لهالحكي.",
"شفت ناس عندها كل شي وقلبها فاضي، وناس عندها قليل وبتنام مرتاحة. الفرق ما كان أبداً بالمصاري.",
"إلك إنت، اللي عم تقرا هالكلام، ما عندي وعود كبيرة. عندي فكرة واضحة بتقدّمك إذا سمحتلها.",
"أوقات أهم خطوة ما بتكون لقدّام، بتكون عالجنب، لحتى تشوف شو عم تخلّي وراك.",
"مش لازم تصدّق كل شي عم اكتبو. خد اللي بيعمل فيك موافقة هادية، وخلّي الباقي على جنب.",
"عم اكتب هالأسطر وأنا متأكد إنو الواحد مش تايه طول ما عندو القدرة يحكي مع حالو بصدق."
],
reflect:[
"الشهور اللي فاتو فرجت كتير ناس قديش الإطار بيقدر يتغيّر بسرعة: الأسعار، الشغل، الخطط مع ناس كنت متأكد منهم. اللي بيوقف يقاوم كل شي وبيقدر يفرّق بين اللي بيقدر يغيّرو واللي ما بيقدر، بيمشي هالسنة أهدى.",
"كتير ملحوظ قديش الناس عم تحطّ طاقتها بالشرح. بتشرح ليش صعب، ليش غيرك غلطان، ليش ما بيصير. هالشرح مش غلط، بس ما بيحرّك شي، وبعد فترة بيصير عادة.",
"الواحد فيك يكون مشغول كتير وبنفس الوقت واقف بمحلو. الانشغال مش نفس الاتجاه، وهاد من أصعب الأشياء اللي بيلاحظها الواحد.",
"اللي بتحتاجو هالسنة مش خطة كاملة، بتحتاج خطوة أولى واضحة. أكتر الناس ما بتفشل بالصعوبات، بتفشل لأنها بتضل تستنى اللحظة المناسبة.",
"في بكل حياة موضوع بيرجع كل مرة، مهما بعدتو. غالباً هالشي مش صدفة، هو شغل لسا ما فكرت فيه لآخرو.",
"كتير بشوف ناس بتستنى من غيرها اللي ما بتعطي حالها إياه: صبر، تسامح، كلمة صادقة. هالتوقّع مفهوم، بس بيخلّيك معلّق بشي مش بإيدك.",
"الخوف إلو لغة لحالو. بيحكي بجمل قصيرة: أبداً، دايماً، مستحيل، صار متأخر. إذا حسّيت أفكارك عم تحكي هيك، بيرجّح ترجع خطوة لورا وتفكر أبطأ.",
"الوقت مش عم يحاربك، حتى لو حاسس هيك. كتير أشياء مسكّرة هلق بتتفتح لما تبطّل تخبط عالباب بالقوة.",
"كتير ناس ناطرين إشارة من برّا، وبنفس الوقت في بقلبهن إشارة من زمان: فكرة ما عم تروح. التكرار كتير مرات هو طريقة الحكي الداخلي.",
"الثقة مش قرار بتاخدو مرة وحدة. بتتفحّص كل يوم، بلحظات صغيرة، لما حدا يوصل بوقتو، أو يسمعك، أو يضل صادق حتى لو صعب.",
"جزء من تعبك مش من قلة النوم، هو من كتر قرارات معلّقة. الراس عم يحسب على طول لأن شي مهم لسا ما أخد محلو.",
"غريب قديش المحيط بيأثّر بالواحد. اللي دايماً حواليه ناس بتشكّ، بيرجع يتعب من شجاعتو. هاد مش ضعف، هاد قانون.",
"بالسنين الصعبة بيبيّن مين بدو يضل ومين كان موجود بس وقت السهل. هالشي بيوجع، بس بيفرجيك ترتيب ما كنت بتشوفو.",
"في ناس مش قاسية، هي مشغولة بمعركة عندها وما بتفرجيها لحدا. هالشي ما بيعذر كل شي، بس بيشرح كتير أشياء جرحتك.",
"اللي ناقصك كتير مرات مش جهد أكتر، هو ترتيب أكتر بالراس. النهار المرتّب ما بيبلّش الصبح، بيبلّش بالليل اللي قبلو بقرار واضح.",
"في نوع أمل ما حدا بيشوفو: إنك تكمّل بلا ما تعرف وين رايح. هاد هادي، بس أقوى من كل حكي كبير عن المستقبل.",
"لاحظت إنو الناس اللي بتحكي بصراحة عن حدودها، قليل بتبقى لحالها. اللي ما بيحمّل حالو أكتر من طاقتو، بيضل متاح، إلو ولغيره.",
"إذا رجعت لورا وشفت بس الأخطاء، غالباً هالشي لأنك كنت كتير منتبه بهالفترة. الانتباه بيوجع أكتر من البرود.",
"الواحد فيك يكون شاكر ومش راضي بنفس الوقت. بتسمع متل التناقض، بس هي أصدق حالة بعرفها، وبتحرّك أكتر من الرضا الصافي.",
"في شي بحياتك دايماً بيعطيك قوة بلا ما تخطّط لو. لاقي شو هو، وأعطيه مساحة بوعي.",
"التعاسة الحقيقية قليل بتيجي من حدث كبير. غالباً هي تنازلات صغيرة ما انحكت لسنين.",
"أوقات أهم جملة مش «إيه»، هي «لأ». هي الجملة اللي بتحميك هالسنة من ناس ما بدها تاخد مسؤولية.",
"اللي بتعجب فيه عند غيرك، غالباً شي إنت لسا ما سامح حالك تعملو. الإعجاب كتير مرات نظر لفرصة عندك ما عشتها.",
"إنت هالسنة مش موجود لحتى تكبر على قد توقّعات حدا. الكبير هو اللي بيعرف حدودو وبيحميها بهدوء."
],
guide:[
"خد هالأسبوع عشر دقايق وتلفونك بغرفة تانية. الأسئلة بتخفّ لما يوقف الضجيج، وبهالسكوت بيترتّب أكتر مما بتظن.",
"اكتب عالورقة أهم تلات قرارات معلّقة عندك. ما تكتب شو بتفكر، اكتب شو بتحس وقت تقراهن. الباقي بيوضح.",
"إذا تصرّف حدا معك بطريقة وجعتك، احكيها مرة وحدة، بلا ما تعتذر وبلا لوم. بعدها بيكون عندك جواب، حتى لو ما كان اللي بدك تسمعو.",
"ما تدفع هالسنة شي بالغضب، وإنت فيك تاخدو بالرواق أرخص. الغضب غالي، حتى لو حسّيتو صح بهاللحظة.",
"شوف لمين عم تعطي وقتك، وإذا هالناس حاسّين إنك موجود. اللي بيقدر يوصل لرواقك، لازم يكون مستاهل.",
"حطّ إيقاع صغير ثابت بأسبوعك: ساعة إلك إنت بس. اعتبرها واجب، وبتعمل هالسنة أكتر.",
"بطّل تستنى اللحظة الأحسن. اللحظة الأحسن بتطلع غالباً لما تكون بلّشت نسخة أصغر من الخطة.",
"إذا علقت بشي، ما تسأل بس كيف تحلّو، اسأل إذا هو بدو ينحلّ. في أشياء بدها بس حد يفهمها.",
"ما تنسى كلام الناس بسرعة، بس فحصو بأفعالهن. اللي بيقابلك بثبات إلو قيمة أكبر من اللي بيوصفك منيح.",
"احكي عن المصاري، بعيلتك، مع شريكك، مع حالك. الأرقام اللي ما حدا بيحكيها بتصير غالباً خلاف ما حدا قصدو.",
"إذا خدت قرار، ما تحطّ تلات أهداف، حطّ هدف واحد. الهدف اللي بينتحق بيغيّر نظرتك لكل الباقي.",
"دوّر على حكي مع شخص مسموح يخالفك بصدق. اللي بيوافقك دايماً ما بيساعدك، اللطف والحقيقة مش نفس الشي.",
"سجّل أسبوع كامل شو عملت كل يوم، واقراه يوم الأحد. رح تعرف شو بيعطيك قوة وشو بس بياخد وقتك.",
"إذا حدا عمل معك منيح، قلو، حتى لو بجملة قصيرة. الناس بتحسّ بالشرح أكتر من السكوت.",
"اطلب مساعدة مرة هالسنة قبل ما تكون خلصت طاقتك. الوقت الصح لهالشي بيجي أبكر مما بتظن.",
"شيل من قدامك شي عم تحملو من شهور وما عم يحرّك شي. مش لحتى تنساه، بس لحتى يرجع يكون عندك محل.",
"إذا رسالة عصّبتك، استنى لبكرا. أكتر الأجوبة بتكون أحسن الصبح، وفي منها بيصير زايد.",
"اقضي ليلة بلا شاشة ومع إنسان. بتسمع بسيطة، وهون بالضبط بيكون الصعب.",
"شوف مصاريفك، مش بخوف، بفضول. اللي بيعرف وين عم يروحو مصاريو بيقرّر أهدى بكتير.",
"إذا عملت نفس الشي لسنين وما تغيّر شي، جرّب شي صغير غير كل يوم. التكرار ما بينكسر بالإرادة، بينكسر بتفاصيل جديدة.",
"اسأل حالك بكل شكوى بتقولها بصوت عالي: بدي غيّرها، ولا بدي بس حدا يسمعني؟ التنين مسموحين، بس واحد بس بيغيّر حياتك.",
"اسمح لحالك تقرّب من إنسان بيعمل معك منيح، وما تخبّر حدا مشان تطمن. أوقات كتر الحكي بيخرب شي كان فيو يكبر بهدوء.",
"إذا إنت تعبان، ارتاح، ما تنشغل. الراحة اللي بتعيشها متل عقاب ما بتشفي شي.",
"حطّ حالك هالسنة حدّ واحد ما بتفاوض عليه. واحد بكفي، وبيعمل ترتيب أكتر من عشر قرارات.",
"شوف شغلك، إذا عم يقرّبك من حياتك ولا من المصاري بس. التنين ممكن يكونو مهمين، بس واحد بس بيضل."
],
close:[
"بتمنالك سنة ما تحتاج فيها تكون أقوى دايماً لحتى تكون هادي.",
"يمكن الإلهام ما بيجي فوراً. ضلّ موجود، غالباً بيجي بعد يوم، لما تبطّل تستنى.",
"خد هالرسالة معك، بس ما تنسى إنك إنت اللي عم تتعلم تقرا شو بينفعك.",
"وإذا صار شي تقيل، تذكّر: حتى النهار الصعب إلو حرف بينتهي عندو.",
"بودي وعدك إنو كل شي بيصير سهل. الحقيقة إنو بيصير أوضح، والوضوح إلو قيمتو كمان.",
"مسّك باللي بيعمل معك منيح، وما تعطيه مقابل تصفيق.",
"ما في هالسنة حكم عليك، في شغل، والشغل بينحلّ.",
"إذا رجعت قرأت هالرسالة بعد فترة، رح تلاحظ إنك عم تفهم جملة بشكل تاني.",
"أنا حاسس إنك من زمان بتعرف شو لازم تعمل. أنا بس بدي إياك تقراها بهدوء مرة.",
"الباب اللي عم تدوّر عليه غالباً مش مسكّر، هو بس ما انفتح لأنك عم تدوّرو بمحل تاني.",
"ما تكون قاسي عحالك. حتى المشي البطيء بيوصلك لمحل ما زرتو قبل.",
"السنة مش إلك لحالك، بس طريقة تعاملك معها إلك إنت بالكامل.",
"إذا ما غيّرت شي اليوم وقرأت هالرسالة، إنت عملت شي.",
"بتمنى تسمع هالسنة «إيه» تاعتك أكتر، وما تعود تطلع متل «يمكن».",
"ضلّ، حتى لو صار الوضع مش مريح، لأن الأيام اللي مش مريحة هي اللي بتكبّرك.",
"بتركك مع هالفكرة، بس ما بتركك بلا ما عيدها: مش كل شي بإيدك، بس اللي بإيدك بكفي."
]
},
en:{
open:[
"Perhaps you did not open this page by accident. Sometimes a person finds the answer at the exact moment they stop fighting their own calm.",
"I am writing this letter to you without hurry. Read it slowly, because these words are not meant for the noise, but for the quiet part of you.",
"There are days when everything feels too heavy. I wrote this letter for those days, so that you have something in your hand that does not shout.",
"What you are carrying in your head right now, only you know. I only know the direction such thoughts usually take, and I want to give you something.",
"I have thought a lot about the people who lie awake at night and tell no one what weighs on them. Perhaps today you are one of them.",
"This letter is not a judgement and not a prophecy. It is a conversation, the kind I would have with someone sitting in front of me.",
"Some questions become quieter when you write them down. This letter is an attempt to help you write, without asking you to perform anything.",
"I want to be honest with you: the coming year will not solve everything. But it can show you what in you is stronger than you think.",
"If you have been very tired lately, there is usually a reason that is not written in your calendar. I want you to take that reason seriously.",
"There is a moment in the day when you no longer have to explain anything. I hope you find it more often this year.",
"Between what you want and what you do, there is often only one conversation with yourself. I invite you to that conversation.",
"I have seen people who had everything and were empty inside, and others who had little and slept peacefully. The difference was never in possession.",
"For you, reading this, I have no great promises. Only one clear thought that will move you forward if you let it.",
"Sometimes the most important step is not forward but to the side, so that you can see what you are leaving behind.",
"You do not have to believe everything I write. Take only what awakens a quiet yes in you, and let the rest rest.",
"I write these lines convinced that a person is not lost as long as they can still speak honestly with themselves."
],
reflect:[
"The last months have shown many people how quickly frameworks can change: prices, work, plans with people they were sure of. Whoever does not constantly fight everything in such a time, but distinguishes what they can really influence, will move through the year more calmly.",
"It is striking how much energy many people put into explanations. They explain why it is hard, why others are to blame, why it cannot work. These explanations are not wrong, but they move nothing, and eventually they become a pattern.",
"A person can be very busy and still stand in the same place. Being busy is not the same as having direction, and that is one of the most uncomfortable things one can notice.",
"What you need this year is not a perfect plan, but a clear first step. Most people do not fail because of difficulties, but because they wait too long for the right moment.",
"In every life there is a theme that keeps coming back, no matter how often it is pushed away. Usually it is not a coincidence, but a task that has not been thought through to the end.",
"I often see people expecting from others what they do not give themselves: patience, leniency, an honest word. That expectation is understandable, but it makes you dependent on things you cannot control.",
"Fear has its own language. It speaks in short sentences: never, always, impossible, too late. If you notice your thoughts sounding like this, it is worth stepping back and thinking more slowly.",
"Time is not working against you, even when it feels that way. Much that seems closed now will open once you stop hitting the door with force.",
"Many people wait for a sign from outside, while there has long been one inside them: a thought that will not go away. Repetition is often the way the inner voice speaks.",
"Trust is not a decision you make once. It is tested every day, in small moments when someone arrives on time, listens, or stays honest even when it is uncomfortable.",
"Part of your tiredness does not come from too little sleep, but from too many open decisions. The head keeps calculating because something important has not yet found its place.",
"It is astonishing how strongly surroundings shape a person. Whoever is always around people who doubt will eventually grow tired of their own courage. That is not weakness, it is a law.",
"In difficult years it becomes visible who wants to stay and who was only there while it was easy. That is painful, but it makes an order visible that you would never have recognised otherwise.",
"Some people are not cold, but busy with their own fight that they show to no one. That does not excuse everything, but it explains much of what hurt you.",
"What you are missing is often not more effort, but more order in your head. An orderly day rarely begins in the morning, but the evening before, with a clear decision.",
"There is a kind of hope that nobody sees: to keep walking without knowing where. It is quiet, but stronger than any great story about the future.",
"I have noticed that people who speak openly about their limits are rarely lonely. Whoever does not constantly overload themselves stays available, for themselves and for others.",
"If you look back and see only mistakes, it is often because you were very attentive in that time. Attentiveness sometimes hurts more than indifference.",
"A person can be grateful and dissatisfied at the same time. It sounds like a contradiction, but it is the most honest state I know, and it moves far more than pure contentment.",
"There is something in your life that always gives you strength without you having planned it. Find out what it is, and give it space consciously.",
"Real unhappiness rarely comes from one big event. Usually it is small renunciations that were never spoken for years.",
"Sometimes the most important sentence is not yes, but no. It is the sentence that will keep more people away from you this year than anything else, those who do not want to take responsibility.",
"What you admire in others is usually something you do not yet allow yourself. Admiration is often just the view of your own unlived possibility.",
"You are not here this year to grow up according to someone's expectations. Grown up is the one who knows their own limits and defends them peacefully."
],
guide:[
"Take ten minutes this week with your phone in another room. Questions become quieter when the noise stops, and in that silence more gets sorted than you think.",
"Write the three most important open decisions on a sheet of paper. Do not write what you think, write what you feel when you read them. The rest becomes clearer.",
"If a specific behaviour hurts you, address it once, without apologising and without accusations. Afterwards you have an answer, even if it was not the one you wanted.",
"Do not pay this year with anger for what you can get more cheaply with calm. Anger is expensive, even when it feels right in the moment.",
"Look at whom you give your time to, and whether those people notice that you are there. Whoever can reach your calm should deserve it.",
"Build a small fixed rhythm into your week: one hour that belongs only to you. Treat it as an obligation, and you will achieve more this year.",
"Stop waiting for a better moment. The better moment usually appears once you have started a smaller version of the plan.",
"If you are stuck on something, do not only ask how you can solve it, ask whether it wants to be solved. Some things simply want to be understood.",
"Do not forget people's words too quickly, but check them against their actions. Whoever meets you reliably is worth more than someone who describes you well.",
"Talk about money, in your family, with your partner, with yourself. Numbers nobody speaks about usually become arguments nobody intended.",
"If you make a decision, do not set three goals, set one. A fulfilled goal changes the view of all the others.",
"Look for a conversation with a person who is allowed to disagree with you honestly. Whoever only agrees does not help you, kindness and truth are different things.",
"For one week, note down what you did each day, and read it on Sunday. You will recognise what gives you strength and what only takes time.",
"If someone does you good, tell them, even in one short sentence. People notice explanation more than silence.",
"Ask for help once this year before you are completely exhausted. The right moment for that comes earlier than one thinks.",
"Put aside one thing you have been carrying for months that moves nothing. Not to forget it, but so that you have space again.",
"If a message annoys you, wait until the next day. Most answers are better in the morning, and some then become unnecessary.",
"Spend an evening without a screen and with a person. It sounds simple, and that is exactly where the resistance lies.",
"Look at your expenses, not with fear, but with curiosity. Whoever knows where their money goes decides much more calmly.",
"If you have done the same thing for years and nothing has changed, try changing something small each day. Repetition is not broken by will, but by new details.",
"Ask yourself with every complaint you say out loud: do I want to change this, or do I only want to be heard? Both are allowed, but only one changes your life.",
"Allow yourself to get close to a person who does you good, and do not tell anyone just to be safe. Sometimes too much publicity destroys what could have grown quietly.",
"If you are tired, rest instead of keeping busy. Recovery experienced as punishment heals nothing.",
"Set one boundary for yourself this year that you do not negotiate. One is enough, and it will bring more order than ten resolutions.",
"Look at what you do professionally, whether it brings you closer to your life or only to money. Both may matter, but only one lasts."
],
close:[
"I wish you a year in which you do not always have to become stronger in order to be calm.",
"Perhaps inspiration does not arrive right away. Stay, it usually comes a day later, when you are no longer waiting.",
"Take this letter with you, but do not forget that you are learning to read for yourself what does you good.",
"And when something becomes heavy, remember: even a hard day has an edge where it ends.",
"I would like to promise you that everything will become easy. The truth is it becomes clearer, and clarity has its value too.",
"Hold on to what does you good, and do not give it away for applause.",
"There is no verdict over you this year, only a task, and tasks can be solved.",
"If you read this letter again sometime, you will notice that you understand one sentence differently now.",
"I believe you have known for a long time what to do. I only wanted you to read it calmly once.",
"The door you are looking for is often not locked, but unopened, because you suspect it somewhere else.",
"Do not be too strict with yourself. Even walking slowly brings you to places you have never been.",
"The year does not belong to you alone, but the way you handle it belongs entirely to you.",
"If you change nothing today and still have read this letter, you have already moved something.",
"I hope you hear your own yes more often this year, and that it no longer sounds like a maybe.",
"Stay, even when it becomes uncomfortable, because the uncomfortable days are the ones where one grows up.",
"I leave you with this thought, but not without repeating it: not everything is in your hands, but enough is."
]
}
};

/* ===== Briefe 2027: Erzählte Bögen (Vergangenheit · Gegenwart · Zukunft) ===== */
const L2={
de:{
past:[
"Ich fange dort an, wo die meisten Briefe schweigen: bei deiner Kindheit. Du hast früh gelernt, mitzudenken, mitzutragen und nicht aufzufallen. Niemand hat dir das beigebracht, es ist einfach passiert, weil es nötig war.",
"In deinem Zuhause war Wärme, aber auch Anspannung. Du hast gelernt, Stimmungen zu lesen, bevor jemand ein Wort gesagt hat, und bis heute merkst du eine Veränderung im Raum schneller als andere.",
"Du warst das Kind, das wenig gesagt und viel gesehen hat. Während andere laut waren, hast du beobachtet, und du hast schon damals gewusst, wer wirklich zuhört und wer nur wartet, bis er reden darf.",
"Es gab in deiner frühen Zeit eine Abwesenheit: ein Mensch, der fehlte, oder ein Gefühl, das niemand benannt hat. Du hast gelernt, diese Lücke nicht zu zeigen, und das hat dich stiller gemacht, als du sein müsstest.",
"Du hast als Kind einen Ort verlassen oder einen Wechsel erlebt, der nicht deine Entscheidung war. Seitdem trägst du zwei Heimaten in dir, und keine davon kann dich allein ganz beruhigen."
],
carry:[
"Von dieser Zeit ist etwas bei dir geblieben: die Überzeugung, dass du dich kümmern musst. Du merkst es daran, dass du dich schuldig fühlst, wenn du einmal nichts für jemanden tust.",
"Du hast früh gelernt, niemandem zur Last zu fallen. Heute nennst du das Selbstständigkeit, aber manchmal ist es einfach die Angst, dass jemand seufzt, wenn du um etwas bittest.",
"Ein Teil von dir arbeitet noch immer für Beifall. Du willst nicht bewundert werden, du willst nur nicht übersehen werden, und dieser Unterschied erklärt viele deiner Entscheidungen.",
"Du hast gelernt, Ärger zu schlucken, bis er nicht mehr zu hören war. Was du dabei verloren hast, ist nicht die Wut, sondern die Fähigkeit, rechtzeitig zu sagen, dass eine Grenze erreicht ist.",
"Treue ist bei dir keine Tugend, sondern ein Reflex. Du bleibst länger, als gut tut, und du nennst es Charakter, obwohl es manchmal nur die Angst ist, jemanden zu enttäuschen."
],
now:[
"Heute trägst du mehr, als du zugibst. Du funktionierst, du erledigst, du antwortest allen, und abends bleibt eine Müdigkeit, die kein Schlaf wegnimmt.",
"Es gibt eine Entscheidung, die du seit Monaten verschiebst. Du kennst sie genau, du hast sie schon dreimal vertagt, und der einzige Grund ist, dass jede Möglichkeit etwas kostet.",
"Eine Beziehung in deinem Leben steht an einer Schwelle. Es ist nicht laut, es ist nicht gestorben, aber es ist nicht mehr so, wie du es dir einmal vorgestellt hast.",
"Geld und Arbeit nehmen in deinem Kopf mehr Platz ein, als du anderen erzählst. Du rechnest im Stillen, während du nach außen ruhig wirkst.",
"Du bist von Menschen umgeben und fühlst dich trotzdem allein mit dem, was dich beschäftigt. Das ist keine Undankbarkeit, es ist der Unterschied zwischen Anwesenheit und Nähe."
],
truth:[
"Wenn du sagst, es geht schon, meinst du meistens, dass du nicht darüber reden willst. Ich höre beides, und ich verurteile keins von beiden.",
"Du hast Angst, jemanden zu enttäuschen, der sich auf dich verlässt. Diese Angst ist älter als die Person, um die es gerade geht.",
"Du bist höflich, wenn du verletzt bist, und du nennst es Vernunft. In Wahrheit hat dir niemand beigebracht, Zorn zu zeigen, ohne etwas zu zerstören.",
"Du vergleichst dich mit Menschen, die einen anderen Start hatten, und du nennst es Ehrgeiz. Manchmal ist es einfach Härte gegen dich selbst, die du nicht verdient hast.",
"Du willst gesehen werden, ohne es sagen zu müssen. Das ist kein Widerspruch, es ist die vorsichtigste Form von Hoffnung, die ein Mensch haben kann."
],
future:[
"Für das kommende Jahr sehe ich keine große Explosion, sondern eine Tür, die durch ein Gespräch aufgeht. Ein Satz, den du lange vermieden hast, wird mehr bewegen als jeder Plan.",
"Was kommt, kommt langsam: eine Verbesserung, die du zuerst nicht ernst nimmst, weil sie zu ruhig ist. Genau darin liegt ihre Verlässlichkeit.",
"Ein Mensch wird in deinem Jahr eine Rolle spielen, den du entweder neu kennenlernst oder wieder ernster nimmst. Es geht nicht um Dramatik, es geht um Verlässlichkeit.",
"Ort und Arbeit bewegen sich in diesem Jahr, vielleicht nicht so, wie du es geplant hast. Der Wechsel wird kleiner aussehen als er ist, und später wirst du merken, wie viel er verschoben hat.",
"Klarheit kommt nicht durch mehr Nachdenken, sondern durch ein Loslassen. Sobald du etwas nicht mehr retten willst, wird sichtbar, was wirklich bleibt."
],
path:[
"Nimm dir eine Sache und bring sie zu Ende, bevor du die nächste anfängst. Dein Kopf ist nicht müde vom Arbeiten, sondern vom Anfangen.",
"Sag früher, was du denkst, nicht lauter. Die Menschen in deinem Leben ertragen ein ehrliches Wort besser, als du glaubst.",
"Behandle Ruhe wie einen Termin, den du nicht verschiebst. Erholung, die du dir verbietest, rächt sich später als Unruhe, die niemand erklären kann.",
"Setze Grenzen, ohne dich zu rechtfertigen. Ein Nein, das du ruhig sagst, respektieren Menschen mehr als ein Ja, das du bereust.",
"Ordne jeden Tag eine kleine Sache. Nicht dein Leben auf einmal, nur einen Tisch, eine Rechnung, einen Anruf. Ordnung außen beruhigt mehr, als du denkst."
]},
lb:{
past:[
"بلّش من المكان اللي بتسكت عنو أغلب الرسائل: طفولتك. تعلّمت بكير تشارك بالتفكير وتشيل مع الناس وما تلفت النظر. ما حدا علّمك هالشي، صار لحالو لأنو كان لازم يصير.",
"بيتك كان فيه حنان، بس كان فيه كمان شدّ. تعلّمت تقرا المزاج قبل ما يحكي حدا، ولهلق بتلاحظ التغيير بالغرفة أسرع من غيرك.",
"كنت الولد اللي بيحكي قليل وبيشوف كتير. غيرك كانو يعيطو، وإنت كنت تراقب، ومن وقتها بتعرف مين فعلاً عم يسمع ومين عم يستنى دورو ليحكي.",
"كان في بشطك الأول غياب: إنسان ناقص، أو إحساس ما حدا سمّاه. تعلّمت ما تبيّن هالفراغ، وهالشي خلّاك أهدى من ما لازم تكون.",
"وأنت صغير تركت مكان أو عشت تبديل ما كان قرارك. من وقتها وإنت شايل وطنين جوّاتك، وما في واحد فيهن بيقدر يهدّيك لحالو."
],
carry:[
"من هديك الفترة ضل معك شي: إنك لازم تهتم. بتعرف هالشي لأنك بتحسّ ذنب لما ما تعمل شي لحدا مرة.",
"تعلّمت بكير ما تكون تقيل على حدا. اليوم بتسمّي هالشي استقلالية، بس مرات هو بس خوف إنو حدا يتنفّس ويقول آه لما تطلب شي.",
"في جزء منك بعدو عم يشتغل ليرضى الناس. إنت ما بدك حدا يعجب فيك، بدك بس ما حدا يتجاهلك، وهالفرق بيفسّر كتير من قراراتك.",
"تعلّمت تبلع الغضب لحتى ما بقى ينسمع. اللي خسرتو بهالشي مش العصبية، هي القدرة إنك تقول بوقتها إنك وصلت حدّك.",
"الوفا عندك مش فضيلة، هو رد فعل. بتضل أكتر من ما بينفع، وبتسمّيه طبع، وهو مرات بس خوف إنك تخيّب حدا."
],
now:[
"اليوم شايل أكتر من ما بتعترف. عم تشتغل، عم خلّص، عم جاوب عالكل، وبالليل بيضل في تعب ما بينشال بالنوم.",
"في قرار عم تأجّلو من شهور. بتعرفو منيح، وأجّلتو تلات مرات، والسبب الوحيد إنو كل احتمال إلو ثمن.",
"في علاقة بحياتك واقفة عتبة. مش عالية، وما ماتت، بس ما بقت متل ما كنت متخيّلها.",
"المصاري والشغل واخدين براسك مكان أكبر من اللي بتحكيه للناس. عم تحسب بالسكات وإنت من برّا هادي.",
"حواليك ناس وبرضك حاسس حالك لحالك باللي شاغلك. هيدا مش نكران، هيدا الفرق بين الحضور والقرب."
],
truth:[
"لما تقول إنو ماشي الحال، أكتر مرات بتقصد إنك ما بدك تحكي بالموضوع. أنا سامع التنين، وما بحكم علا واحد فيهن.",
"خايف تخيّب حدا معتمد عليك. هالخوف أقدم من الشخص اللي عم تحكي عنو هلق.",
"بتكون مهذّب وقت تكون مجروح، وبتسمّي هالشي عقل. بالحقيقة ما حدا علّمك تبيّن عصبيتك بلا ما تكسّر شي.",
"بتقارن حالك بناس بدّو غيرك، وبتسمّي هالشي طموح. مرات هو بس قسوة على نفسك ما بتستاهلها.",
"بدك حدا يشوفك بلا ما تطلب. هالشي مش تناقض، هو أهدى شكل من أشكال الأمل."
],
future:[
"للسنة الجايّة ما شايف انفجار كبير، شايف باب بيفتح بحديث. جملة كنت عم تتجنّبها رح تحرّك أكتر من أي خطة.",
"اللي جاي بيجي بهدوء: تحسّن ما رح تاخدو عالجدي أول شي لأنو هادي كتير. وهون بالضبط قوّتو.",
"في إنسان رح يكون إلو دور بسنتك، يا بتعرفو جديد يا بترجع تاخدو عالجدي. الحكي مش عن الدراما، الحكي عن الوفا.",
"المكان والشغل رح يتحركو هالسنة، يمكن مش متل ما خطّطت. التبديل رح يبان أصغر من حجمو، وبعدين بتكتشف قدّيش حرّك.",
"الصفا ما بيجي من كتر التفكير، بيجي من تركيبة: لما تبطّل تحاول تنقذ شي، بيبان شو فعلاً ضل."
],
path:[
"خد شغلة وحدة وخلّصها قبل ما تبلّش بالتانية. راسك مش تعبان من الشغل، تعبان من البدايات.",
"قول أبكر شو عم تفكّر، مش أعلى. الناس بحياتك بيتحمّلوا كلمة صادقة أكتر من ما بتتوقّع.",
"عامِل الراحة متل موعد ما بتأجّلو. الراحة اللي بتمنعها عن حالك بترجع بعدين كقلق ما حدا بيعرف يفسّرو.",
"حطّ حدود بلا ما تبرّر. لا بتقولها بهدوء بيحترمها الناس أكتر من إيه بتندم عليها.",
"رتّب كل يوم شغلة صغيرة. مش حياتك كلها مرة وحدة، بس طاولة، فاتورة، اتصال. الترتيب من برّا بيهدّي أكتر من ما بتتوقّع."
]},
en:{
past:[
"I will start where most letters stay silent: your childhood. You learned early to think along, to carry with others and not to stand out. Nobody taught you that; it simply happened because it was needed.",
"There was warmth in your home, but also tension. You learned to read a mood before anyone spoke, and to this day you notice a change in a room faster than others do.",
"You were the child who said little and saw much. While others were loud, you watched, and even then you knew who truly listens and who is only waiting for their turn to speak.",
"There was an absence in your early years: a person who was missing, or a feeling nobody named. You learned not to show that gap, and it made you quieter than you need to be.",
"As a child you left a place or lived through a change that was not your decision. Since then you carry two homelands inside you, and neither one can calm you on its own."
],
carry:[
"Something from that time stayed with you: the belief that you have to take care. You notice it whenever you feel guilty for once doing nothing for someone.",
"You learned early not to be a burden. Today you call it independence, but sometimes it is only the fear that someone will sigh when you ask for something.",
"A part of you still works for approval. You do not want to be admired, you only want not to be overlooked, and that difference explains many of your decisions.",
"You learned to swallow anger until it could no longer be heard. What you lost in that was not the anger but the ability to say in time that a limit has been reached.",
"Loyalty is not a virtue for you, it is a reflex. You stay longer than is good for you and call it character, though sometimes it is only the fear of disappointing someone."
],
now:[
"Today you carry more than you admit. You function, you finish things, you answer everyone, and in the evening a tiredness remains that no sleep takes away.",
"There is a decision you have been postponing for months. You know it exactly, you have delayed it three times, and the only reason is that every option costs something.",
"A relationship in your life stands at a threshold. It is not loud, it has not died, but it is no longer what you once imagined it to be.",
"Money and work take up more space in your head than you tell people. You calculate in silence while you look calm from the outside.",
"You are surrounded by people and still feel alone with what occupies you. That is not ingratitude, it is the difference between presence and closeness."
],
truth:[
"When you say you are fine, you usually mean that you do not want to talk about it. I hear both, and I judge neither.",
"You are afraid of disappointing someone who relies on you. That fear is older than the person it is about right now.",
"You are polite when you are hurt, and you call it reason. In truth nobody taught you to show anger without breaking something.",
"You compare yourself to people who had a different start, and you call it ambition. Sometimes it is simply harshness toward yourself that you did not deserve.",
"You want to be seen without having to ask. That is not a contradiction, it is the most careful form of hope a person can have."
],
future:[
"For the coming year I do not see a great explosion, I see a door opening through a conversation. One sentence you have long avoided will move more than any plan.",
"What comes will come slowly: an improvement you will not take seriously at first because it is too quiet. That is exactly where its reliability lies.",
"A person will play a role in your year, either someone you meet anew or someone you start taking seriously again. It is not about drama, it is about reliability.",
"Place and work will move this year, perhaps not as you planned. The change will look smaller than it is, and later you will notice how much it shifted.",
"Clarity does not come from more thinking but from letting go. Once you stop trying to save something, what truly remains becomes visible."
],
path:[
"Take one thing and finish it before you begin the next. Your head is not tired from working, it is tired from starting.",
"Say what you think earlier, not louder. The people in your life can bear an honest word better than you believe.",
"Treat rest like an appointment you do not postpone. Recovery you forbid yourself returns later as restlessness nobody can explain.",
"Set boundaries without justifying them. A no said calmly is respected more than a yes you regret.",
"Put one small thing in order every day. Not your whole life at once, just a table, a bill, a phone call. Order outside calms more than you think."
]}};

/* deterministischer Zufall aus einem Seed */
function seedPick(arr,seed,salt){
  let x=(seed*2654435761+salt*40503)>>>0;
  x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;
  return arr[x%arr.length];
}
function distinctPick(arr,seed,salt,avoid){
  let v=seedPick(arr,seed,salt);
  let n=0;
  while(avoid.indexOf(v)!==-1&&n<12){n++;v=seedPick(arr,seed,salt+n*13);}
  return v;
}
function buildLetter(seed,lang){
  const p=L[lang]||L.de;
  const q=L2[lang]||L2.de;
  const parts=[seedPick(p.open,seed,11)];
  const past1=distinctPick(q.past,seed,23,[]);
  const past2=distinctPick(q.past,seed,41,[past1]);
  parts.push(past1,past2);
  parts.push(distinctPick(q.carry,seed,37,[past1,past2]));
  const now1=distinctPick(q.now,seed,53,[]);
  const now2=distinctPick(q.now,seed,67,[now1]);
  parts.push(now1,now2);
  parts.push(distinctPick(q.truth,seed,71,[now1,now2]));
  const fut1=distinctPick(q.future,seed,89,[]);
  const fut2=distinctPick(q.future,seed,103,[fut1]);
  parts.push(fut1,fut2);
  parts.push(distinctPick(q.path,seed,101,[fut1,fut2]));
  parts.push(seedPick(p.close,seed,97));
  return parts;
}
let letterSeed=null;
function openDeck(){
  const deck=document.getElementById("envDeck");
  if(!deck||deck.dataset.busy==="1")return;
  deck.dataset.busy="1";
  const envs=[...deck.querySelectorAll(".env")];
  deck.classList.add("shuffling");
  envs.forEach((e,i)=>{
    const dx=(Math.random()*140-70).toFixed(1);
    const dy=(Math.random()*60-40).toFixed(1);
    const rz=(Math.random()*26-13).toFixed(1);
    const ry=(Math.random()*40-20).toFixed(1);
    setTimeout(()=>{e.style.transform=`translate(${dx}px,${dy}px) rotate(${rz}deg) rotateY(${ry}deg)`},i*60);
  });
  const chosen=Math.floor(Math.random()*envs.length);
  setTimeout(()=>{
    envs.forEach((e,i)=>{if(i!==chosen)e.style.opacity="0";});
    const pickEnv=envs[chosen];
    pickEnv.style.transform="translate(0,0) rotate(0deg) rotateY(0deg) scale(1.06)";
    setTimeout(()=>{
      pickEnv.classList.add("opened");
      letterSeed=Math.floor(Math.random()*1000000)+1;
      showLetter();
      setTimeout(()=>{
        deck.classList.remove("shuffling");
        deck.dataset.busy="0";
        envs.forEach((e,i)=>{
          if(i!==chosen){e.style.opacity="";e.style.transform="";}
        });
        setTimeout(()=>{
          pickEnv.classList.remove("opened");
          pickEnv.style.transform="";
        },1400);
      },900);
    },560);
  },760);
}
let writeRAF=null, writeWords=[], writeDone=false;
function showLetter(){
  const view=document.getElementById("letterView");
  const body=document.getElementById("letterBody");
  if(!view||!body||letterSeed===null)return;
  const lang=L[currentLanguage]?currentLanguage:"de";
  const parts=buildLetter(letterSeed,lang);
  body.innerHTML=parts.map(function(t){
    return "<p>"+t.split(/\s+/).map(function(w){return '<span class="w">'+w+"</span>";}).join(" ")+"</p>";
  }).join("");
  view.hidden=false;
  const paper=view.querySelector(".letter-paper");
  if(paper)paper.scrollTop=0;
  requestAnimationFrame(function(){view.classList.add("visible");});
  startWriting(body);
}
function offsetInBody(el,body){
  let x=0,y=0,n=el;
  while(n&&n!==body){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;}
  return {x:x,y:y};
}
function startWriting(body){
  if(writeRAF){cancelAnimationFrame(writeRAF);writeRAF=null;}
  writeWords=[].slice.call(body.querySelectorAll(".w"));
  writeDone=false;
  const paper=document.querySelector("#letterView .letter-paper");
  const quill=document.getElementById("quill");
  if(paper)paper.classList.add("writing");
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){finishWriting();return;}
  const total=writeWords.length;
  const dur=Math.min(22000,Math.max(10000,total*26));
  const t0=performance.now();
  let shown=0;
  function frame(t){
    const pr=Math.min(1,(t-t0)/dur);
    const target=Math.floor(pr*total);
    while(shown<target){writeWords[shown].classList.add("on");shown++;}
    if(quill&&shown>0&&paper){
      const w=writeWords[shown-1];
      const wr=w.getBoundingClientRect(), pr=paper.getBoundingClientRect();
      const cs=getComputedStyle(paper);
      const bx=parseFloat(cs.borderLeftWidth)||0, by=parseFloat(cs.borderTopWidth)||0;
      const wx=wr.left-pr.left-bx, wy=wr.top-pr.top-by;
      const rtl=document.documentElement.dir==="rtl";
      quill.style.left=(rtl?wx-2:wx+wr.width+2)+"px";
      quill.style.top=(wy+wr.height*0.55)+"px";
      if(wy>paper.scrollTop+paper.clientHeight-130){
        paper.scrollTop=wy-paper.clientHeight+170;
      }
    }
    if(pr<1){writeRAF=requestAnimationFrame(frame);}else{finishWriting();}
  }
  writeRAF=requestAnimationFrame(frame);
}
function finishWriting(){
  if(writeDone)return;
  writeDone=true;
  if(writeRAF){cancelAnimationFrame(writeRAF);writeRAF=null;}
  writeWords.forEach(function(w){w.classList.add("on");});
  const paper=document.querySelector("#letterView .letter-paper");
  const quill=document.getElementById("quill");
  if(paper)paper.classList.remove("writing");
  if(quill)quill.classList.add("done");
}
function closeLetter(){
  const view=document.getElementById("letterView");
  if(!view)return;
  if(writeRAF){cancelAnimationFrame(writeRAF);writeRAF=null;}
  const q=document.getElementById("quill");
  if(q)q.classList.remove("done");
  const pp=view.querySelector(".letter-paper");
  if(pp)pp.classList.remove("writing");
  view.classList.remove("visible");
  setTimeout(()=>{view.hidden=true;},420);
}

/* Themen für die vorbereiteten Antworten */
const topics={
love:{
de:"Liebe und Beziehung",lb:"الحب والعلاقات",
intro:[
"Wenn es um Liebe geht, ist es wichtig, nicht nur auf schöne Worte zu achten. Eine Beziehung zeigt ihren Wert vor allem durch Respekt, Ehrlichkeit und Verlässlichkeit. Du darfst dir Nähe wünschen, ohne dich selbst dabei zu verlieren.",
"Manchmal ist das Herz schneller als der Verstand. Nimm dir deshalb Zeit, um zu erkennen, ob eine Verbindung dir wirklich guttut. Liebe sollte nicht ständig Angst, Unsicherheit oder das Gefühl auslösen, nicht genug zu sein.",
"Eine schwierige Phase bedeutet nicht automatisch das Ende einer Beziehung. Entscheidend ist, ob beide Seiten bereit sind, zuzuhören, Verantwortung zu übernehmen und gemeinsam an einer Lösung zu arbeiten.",
"Du musst niemanden überreden, deinen Wert zu erkennen. Menschen, die dich respektieren, zeigen das nicht nur in besonderen Momenten, sondern auch im Alltag.",
"Wenn du gerade auf eine Antwort wartest, versuche, dein ganzes Leben nicht von einer einzigen Nachricht abhängig zu machen. Deine Ruhe und dein Selbstwert bleiben wichtig."
],
introLb:[
"بالحب، مش المهم تسمع كلام حلو وبس. العلاقة بتبين قيمتها بالاحترام والصدق والاهتمام. فيك تتمنّى القرب والحب، بس من دون ما تخسر حالك.",
"أوقات القلب بيسبق العقل. كرمال هيك، خُد وقتك لتعرف إذا هالعلاقة عنجد مريحة إلك. الحب ما لازم يخلّيك عايش بخوف أو شكّ أو إحساس إنك مش كفاية.",
"الفترة الصعبة مش معناها إن العلاقة خلصت. المهم إذا الطرفين مستعدّين يسمعوا بعض ويتحمّلوا مسؤوليتهم ويحاولوا يلاقوا حل.",
"مش مطلوب منك تقنع حدا بقيمتك. الشخص اللي بيحترمك بيبيّن هالشي بتصرّفاته كل يوم، مش بس بالكلام.",
"إذا عم تستنّى جواب من شخص، ما تربط كل حياتك برسالة وحدة. راحتك وقيمتك أهم."
]},
family:{
de:"Familie und Freundschaft",lb:"العيلة والصداقة",
intro:[
"العلاقات القريبة تحتاج إلى اهتمام، لكنها تحتاج أيضاً إلى حدود واضحة. ليس عليك أن تحمل كل مسؤولية وحدك أو أن توافق على كل شيء حتى تحافظ على المحبة.",
"Manchmal entstehen Missverständnisse gerade zwischen Menschen, die einander wichtig sind. Ein ruhiges Gespräch kann mehr verändern als lange Vorwürfe. Wähle einen Moment, in dem beide Seiten zuhören können.",
"Nicht jeder Mensch kann dir in jeder Lebensphase das geben, was du brauchst. Das bedeutet nicht, dass du wertlos bist. Es bedeutet, dass du erkennen darfst, welche Beziehung dir Kraft gibt und welche dich dauerhaft erschöpft.",
"Familie und Freundschaft zeigen ihren Wert besonders in schwierigen Zeiten. Achte auf Menschen, die nicht nur dann da sind, wenn alles leicht und angenehm ist.",
"Du darfst jemanden lieben und trotzdem Abstand brauchen. Nähe und persönliche Grenzen können gleichzeitig bestehen."
],
introLb:[
"العلاقات القريبة بدها اهتمام، بس كمان بدها حدود واضحة. مش لازم تشيل كل المسؤولية لحالك أو توافق على كل شي كرمال تحافظ على المحبة.",
"أوقات سوء التفاهم بيصير بين أقرب الناس. حكي هادي ممكن يغيّر أكتر من عتاب طويل. اختار وقت يكون فيه الطرفين مستعدّين يسمعوا بعض.",
"مش كل شخص بيقدر يعطيك اللي بتحتاجه بكل مرحلة من حياتك. هالشي ما بينقص من قيمتك. بس بيعني إنك لازم تعرف أي علاقة بتقوّيك وأي علاقة بتتعبك.",
"قيمة العيلة والصداقة بتبين خصوصاً بالأوقات الصعبة. انتبه لمين بيوقف حدّك مش بس وقت تكون الأمور سهلة.",
"فيك تحب شخص وبنفس الوقت تحتاج شوية مسافة. المحبة والحدود الشخصية فيهن يكونوا موجودين سوا."
]},
work:{
de:"Arbeit und Geld",lb:"الشغل والمصاري",
intro:[
"Bei Arbeit und Geld hilft es, die Lage nüchtern zu betrachten. Überlege, welche Schritte du selbst beeinflussen kannst und welche Informationen dir noch fehlen. Eine gute Entscheidung braucht nicht immer Eile.",
"Wenn du beruflich unzufrieden bist, nimm dieses Gefühl ernst, aber handle nicht nur aus einem schlechten Tag heraus. Prüfe Möglichkeiten, Fähigkeiten und deine tatsächlichen Bedürfnisse.",
"Finanzielle Sicherheit entsteht oft durch viele kleine Entscheidungen. Ein Überblick über Einnahmen und Ausgaben kann dir helfen, mehr Kontrolle zu gewinnen und unnötigen Druck zu reduzieren.",
"Ein neuer beruflicher Weg kann aufregend und gleichzeitig unsicher sein. Du musst nicht alles auf einmal verändern. Ein realistischer Plan kann aus einer großen Sorge mehrere machbare Schritte machen.",
"Vergleiche deinen Erfolg nicht ständig mit dem anderer. Menschen starten unter unterschiedlichen Bedingungen und haben unterschiedliche Wege."
],
introLb:[
"بالشغل والمصاري، حاول تشوف الوضع بوضوح. فكّر شو الخطوات اللي بإيدك وشو المعلومات اللي بعدك بحاجة إلها. القرار الصح مش دايماً بدّه استعجال.",
"إذا مش مرتاح بشغلك، ما تتجاهل هالإحساس، بس كمان ما تاخد قرار كبير بسبب نهار سيّئ. شوف الفرص ومهاراتك وشو عنجد بتحتاج.",
"الأمان المادي بيجي كتير مرات من قرارات صغيرة. لما تعرف دخلك ومصاريفك، بتصير قادر تنظّم أمورك وتخفّف الضغط.",
"الطريق المهني الجديد ممكن يكون حلو ومخيف بنفس الوقت. مش لازم تغيّر كل شي دفعة وحدة. خطّة واقعية بتقسّم القلق لخطوات ممكنة.",
"ما تقارن نجاحك دايماً بغيرك. كل شخص بلّش من ظروف مختلفة وعنده طريقه الخاص."
]},
future:{
de:"Zukunft und Entscheidungen",lb:"المستقبل والقرارات",
intro:[
"Wenn du vor einer wichtigen Entscheidung stehst, versuche zuerst zu unterscheiden: Was weißt du wirklich, was vermutest du und wovor hast du Angst? Diese Unterscheidung kann Gedanken ordnen und den nächsten Schritt klarer machen.",
"Die Zukunft lässt sich nicht vollständig kontrollieren. Du kannst aber beeinflussen, wie du dich vorbereitest, welche Menschen du an deiner Seite hast und welche Werte deine Entscheidungen leiten.",
"Ein neuer Weg muss nicht sofort vollkommen klar sein. Manchmal entsteht Orientierung erst, wenn du einen kleinen, gut überlegten Schritt machst und daraus lernst.",
"Wenn zwei Möglichkeiten vor dir liegen, frage dich nicht nur, welche leichter erscheint. Frage auch, welche langfristig zu deinen Werten und deiner Lebenssituation passt.",
"Du darfst deine Meinung ändern, wenn du neue Informationen bekommst. Das ist nicht automatisch Schwäche, sondern kann ein Zeichen von Reife sein."
],
introLb:[
"إذا قدّامك قرار مهم، جرّب تفرّق بين شو بتعرف أكيد، وشو عم تتوقّع، وشو عم تخاف منه. هالتمييز بيساعدك ترتّب أفكارك وتشوف الخطوة الجاية أوضح.",
"ما فيك تتحكّم بكل المستقبل. بس فيك تتحكّم كيف بتحضّر حالك، ومين بتختار يكون حدّك، وشو القيم اللي بتوجّه قراراتك.",
"مش ضروري الطريق الجديد يكون واضح من أوّل يوم. أوقات الوضوح بيجي بعد خطوة صغيرة ومدروسة، ومن الأشياء اللي بتتعلّمها منها.",
"إذا قدّامك خيارين، ما تسأل بس أي واحد أسهل. اسأل كمان أي واحد بناسب قيمك وحياتك على المدى الطويل.",
"فيك تغيّر رأيك لما تعرف معلومات جديدة. هيدا مش ضعف، ممكن يكون دليل نضج."
]},
worry:{
de:"Sorgen und schwierige Situationen",lb:"الهموم والظروف الصعبة",
intro:[
"Wenn gerade vieles auf einmal auf dich einwirkt, musst du nicht alle Probleme heute lösen. Versuche, das Dringende vom weniger Dringenden zu trennen und dir einen überschaubaren nächsten Schritt vorzunehmen.",
"Schwierige Gefühle verdienen Aufmerksamkeit. Du musst nicht so tun, als wäre alles in Ordnung. Sprich mit einem Menschen, dem du vertraust, wenn dir etwas zu schwer wird.",
"Angst kann dazu führen, dass wir uns viele mögliche negative Ausgänge vorstellen. Prüfe, welche davon tatsächlich eingetreten sind und was du im Moment konkret tun kannst.",
"Eine belastende Situation definiert nicht dein ganzes Leben. Auch wenn du gerade wenig Kraft hast, darfst du langsam vorangehen und Unterstützung annehmen.",
"Du musst nicht jede Herausforderung allein tragen. Hilfe anzunehmen ist kein Versagen, sondern kann ein wichtiger Schritt sein."
],
introLb:[
"إذا كتير أمور عم تضغط عليك بنفس الوقت، مش لازم تحلّ كل المشاكل اليوم. فرّق بين الشي المستعجل والشي اللي فيك تأجّله، وخد خطوة صغيرة واضحة.",
"المشاعر الصعبة لازم نعطيها اهتمام. مش مضطر تتظاهر إن كل شي تمام. إحكي مع شخص بتوثق فيه إذا الحمل صار تقيل عليك.",
"الخوف أوقات بيخلّينا نتخيّل أسوأ الاحتمالات. جرّب تشوف شو صار فعلياً وشو فيك تعمل هلّق بهاللحظة.",
"الظرف الصعب ما بيختصر حياتك كلّها. حتى لو طاقتك قليلة، فيك تمشي شوي شوي وتقبل المساعدة.",
"مش لازم تشيل كل التحديات لحالك. طلب المساعدة مش فشل، بالعكس ممكن يكون خطوة مهمّة."
]},
strength:{
de:"Stärke und Selbstvertrauen",lb:"القوة والثقة بالنفس",
intro:[
"Deine Stärke zeigt sich nicht nur darin, wie viel du aushältst. Sie zeigt sich auch darin, wann du eine Pause machst, Grenzen setzt und dir Unterstützung erlaubst.",
"Du musst nicht jedem beweisen, dass du stark bist. Es reicht, wenn du ehrlich erkennst, was du brauchst, und deinen nächsten Schritt bewusst wählst.",
"Selbstvertrauen wächst durch kleine Erfahrungen. Halte fest, was du bereits geschafft hast, auch wenn es für andere unscheinbar wirken mag.",
"Ein Rückschlag nimmt dir nicht deine Fähigkeiten. Er kann dir zeigen, wo du etwas verändern, lernen oder anders angehen möchtest.",
"Behandle dich selbst mit derselben Geduld, die du einem Menschen entgegenbringen würdest, der dir wichtig ist."
],
introLb:[
"قوتك مش بس قديش فيك تتحمّل. قوتك كمان بتبين لما تعرف إمتى ترتاح، وتحطّ حدود، وتسمح لحدا يساعدك.",
"مش لازم تثبت لكل الناس إنك قوي. المهم تعرف شو بتحتاج وتختار خطوتك الجاية بوعي.",
"الثقة بالنفس بتكبر من تجارب صغيرة. تذكّر الأشياء اللي قدرت تعملها، حتى لو غيرك ما انتبه إلها.",
"التعثّر ما بيمحي قدراتك. ممكن يفرجيك وين لازم تتعلّم أو تغيّر طريقتك.",
"عامل حالك بنفس الصبر اللي بتعامل فيه شخص غالي عليك."
]},
change:{
de:"Veränderung und Neuanfang",lb:"التغيير والبدايات الجديدة",
intro:[
"Veränderung kann zuerst Unsicherheit auslösen, selbst wenn sie langfristig gut für dich sein könnte. Gib dir Zeit, dich an neue Umstände zu gewöhnen, statt sofort alles perfekt machen zu wollen.",
"Ein Neuanfang bedeutet nicht, dass deine Vergangenheit wertlos war. Du nimmst Erfahrungen mit und kannst trotzdem einen anderen Weg wählen.",
"Wenn sich etwas verändert, prüfe, was du bewahren möchtest und was du loslassen kannst. Nicht alles Alte ist schlecht und nicht alles Neue ist automatisch richtig.",
"Du musst nicht auf den perfekten Zeitpunkt warten, um einen kleinen sinnvollen Schritt zu machen. Beginne dort, wo du gerade stehst.",
"Manche Veränderungen brauchen Mut, andere Geduld. Erlaube dir, beides in deinem eigenen Tempo zu entwickeln."
],
introLb:[
"التغيير ممكن يسبّب قلق بالبداية، حتى لو ممكن يكون مفيد إلك لقدّام. أعطي حالك وقت تتأقلم، وما تطلب من حالك كل شي يكون كامل فوراً.",
"البداية الجديدة ما بتعني إن الماضي ما كان إلو قيمة. بتاخد معك الخبرة، وبنفس الوقت فيك تختار طريق مختلف.",
"لما يتغيّر شي، فكّر شو بدك تحافظ عليه وشو فيك تتركه. مش كل قديم سيّئ، ومش كل جديد مناسب.",
"مش لازم تستنّى الوقت المثالي لتعمل خطوة صغيرة ومفيدة. بلّش من المكان اللي إنت فيه هلّق.",
"في تغييرات بدها شجاعة، وفي تغييرات بدها صبر. أعطي حالك مجال تطوّر التنين على راحتك."
]},
trust:{
de:"Vertrauen und Menschen",lb:"الثقة والناس",
intro:[
"Vertrauen entsteht durch wiederholte Erfahrungen, nicht nur durch schöne Versprechen. Beobachte, ob Worte und Handlungen zusammenpassen.",
"Du darfst freundlich sein und trotzdem aufmerksam bleiben. Offenheit bedeutet nicht, dass du jedem sofort alles erzählen musst.",
"Wenn jemand deine Grenzen wiederholt missachtet, nimm dieses Verhalten ernst. Respekt sollte nicht nur dann vorhanden sein, wenn alles nach dem Wunsch der anderen Person läuft.",
"Nicht jede Enttäuschung muss zu Misstrauen gegenüber allen Menschen führen. Lerne aus einer Erfahrung, ohne dein Herz vollständig zu verschließen.",
"Die richtigen Menschen geben dir Raum, du selbst zu sein. Du musst dich nicht ständig verstellen, um akzeptiert zu werden."
],
introLb:[
"الثقة بتنبنى من المواقف المتكرّرة، مش من الوعود الحلوة وبس. شوف إذا الأفعال بتشبه الكلام.",
"فيك تكون طيّب وبنفس الوقت منتبه. الانفتاح ما بيعني إنك تحكي كل أسرارك لأي حدا.",
"إذا شخص عم يتخطّى حدودك كل مرة، خُد هالتصرّف بجدّية. الاحترام لازم يكون موجود حتى وقت الاختلاف.",
"مش كل خيبة لازم تخلّيك تشكّ بكل الناس. تعلّم من التجربة، بس ما تسكّر قلبك بالكامل.",
"الناس المناسبة بيعطوك مساحة تكون على طبيعتك. مش لازم تغيّر حالك كل الوقت كرمال تنقبل."
]},
peace:{
de:"Innere Ruhe",lb:"راحة البال",
intro:[
"Ruhe entsteht nicht immer dadurch, dass alle Probleme verschwinden. Manchmal beginnt sie damit, dass du deine Aufmerksamkeit auf das richtest, was du heute beeinflussen kannst.",
"Du darfst eine Pause von Nachrichten, Diskussionen und Erwartungen machen. Nicht alles braucht sofort deine Reaktion.",
"Wenn deine Gedanken kreisen, kann es helfen, sie aufzuschreiben und einen Punkt nach dem anderen zu betrachten. Kleine Routinen geben dem Alltag oft mehr Halt.",
"Vergib dir, wenn du nicht alles geschafft hast. Ein schwieriger Tag ist kein Beweis dafür, dass du auf dem falschen Weg bist.",
"Schütze deine Zeit und deine Energie. Du musst nicht überall dabei sein und nicht jede Meinung beantworten."
],
introLb:[
"راحة البال مش دايماً بتجي لما تختفي كل المشاكل. أوقات بتبلّش لما تركّز على الشي اللي فيك تتحكّم فيه اليوم.",
"فيك تاخد استراحة من الأخبار والنقاشات وتوقّعات الناس. مش كل شي بدّه ردّ فوري منك.",
"إذا أفكارك عم تلفّ براسك، جرّب تكتبها وتشوف كل موضوع لحاله. العادات الصغيرة ممكن تعطي يومك ثبات أكتر.",
"سامح حالك إذا ما قدرت تعمل كل شي. النهار الصعب مش دليل إنك ماشي بالطريق الغلط.",
"حافظ على وقتك وطاقتك. مش لازم تكون موجود بكل مكان وتردّ على كل رأي."
]},
general:{
de:"Allgemeines Leben",lb:"الحياة بشكل عام",
intro:[
"Das Leben besteht aus Phasen, die nicht alle gleich leicht sind. Versuche, gute Momente bewusst wahrzunehmen und aus schwierigen Zeiten das mitzunehmen, was dich wachsen lässt.",
"Du musst nicht jeden Tag eine große Veränderung erreichen. Ein ehrlicher Schritt, eine gute Entscheidung oder ein freundliches Wort können bereits Bedeutung haben.",
"Bleib neugierig auf Menschen und Möglichkeiten, aber verliere dabei deine eigenen Werte nicht aus den Augen.",
"Manchmal ist es sinnvoller, langsamer zu werden und genauer hinzusehen, statt aus Gewohnheit immer weiterzumachen.",
"Dein Wert hängt nicht davon ab, wie viel du besitzt, wie erfolgreich du wirkst oder wie viele Menschen dich bestätigen."
],
introLb:[
"الحياة فيها مراحل، ومش كل المراحل سهلة. حاول تنتبه للحظات الحلوة، وتاخد من الأوقات الصعبة الشي اللي بيساعدك تكبر وتتعلّم.",
"مش لازم تعمل تغيير كبير كل يوم. خطوة صادقة أو قرار منيح أو كلمة طيّبة ممكن يكون إلها معنى كبير.",
"ضلّ فضولي ومنفتح على الناس والفرص، بس ما تنسى قيمك ومبادئك.",
"أوقات الأفضل تهدّى وتنتبه للتفاصيل بدل ما تكمّل بسرعة متل العادة.",
"قيمتك مش مرتبطة قديش معك مصاري، أو قديش ناجح بنظر الناس، أو قديش في ناس عم تمدحك."
]}
};

const endings={
de:[
"Versuche, die Situation nicht nur aus einem einzigen Blickwinkel zu betrachten. Wenn du dir Zeit gibst, erkennst du vielleicht Möglichkeiten, die im ersten Moment verborgen waren.",
"Du musst nicht heute die endgültige Antwort finden. Achte auf das, was sich wiederholt, prüfe deine Gefühle und entscheide dann mit klarem Kopf.",
"Eine gute Entscheidung sollte nicht nur kurzfristig Erleichterung bringen, sondern auch zu deinen Werten und deiner langfristigen Lebenssituation passen.",
"Bleib offen für Unterstützung und sprich mit einer Person, die ehrlich und respektvoll mit dir umgeht. Manchmal hilft ein anderer Blickwinkel, die Dinge neu zu ordnen.",
"Erinnere dich daran, dass du Einfluss auf deinen Umgang mit der Situation hast, auch wenn du nicht alles kontrollieren kannst."
],
lb:[
"جرّب تشوف الموضوع من أكتر من جهة. لما تعطي حالك وقت، ممكن تلاحظ حلول ما كانت واضحة من الأوّل.",
"مش ضروري تلاقي الجواب النهائي اليوم. انتبه للأمور اللي عم تتكرّر، وافهم مشاعرك، وبعدين قرّر براحة بال.",
"القرار المنيح مش بس لازم يريّحك هلّق، لازم كمان يناسب قيمك وحياتك على المدى الطويل.",
"خليك منفتح على المساعدة، واحكي مع شخص صريح وبيحترمك. أوقات نظرة من شخص تاني بتساعدك ترتّب أفكارك.",
"تذكّر إنك بتقدر تختار كيف تتعامل مع الوضع، حتى لو مش كل شي بإيدك."
]
};
const tipsForTopic={
love:{de:["Achte auf gegenseitigen Respekt und darauf, ob Taten zu Worten passen.","Sprich offen über deine Bedürfnisse, ohne dich selbst kleinzumachen.","Gib dir Zeit. Eine gesunde Beziehung muss nicht durch Druck entstehen.","Vergiss deine Freunde, Interessen und eigenen Ziele nicht.","Setze Grenzen, wenn du dich dauerhaft verletzt oder nicht ernst genommen fühlst."],
lb:["انتبه للاحترام المتبادل، وشوف إذا الأفعال بتشبه الكلام.","احكي عن احتياجاتك بصراحة، من دون ما تقلّل من قيمة حالك.","خد وقتك. العلاقة الصحية ما لازم تنبنى بالضغط.","ما تنسى أصحابك واهتماماتك وأهدافك الخاصة.","حطّ حدود إذا عم تنجرح أو ما عم ياخدوا كلامك بجدّية."]},
family:{de:["Höre zu, aber vergiss deine eigenen Grenzen nicht.","Suche einen ruhigen Moment für ein ehrliches Gespräch.","Wertschätze Menschen, die dich auch in schwierigen Zeiten unterstützen.","Du darfst Abstand nehmen, wenn du ihn brauchst.","Zeige Dankbarkeit, wenn jemand ehrlich für dich da ist."],
lb:["اسمع للناس، بس ما تنسى حدودك.","اختار وقت هادي لتحكي بصراحة.","قدّر الناس اللي بتوقف حدّك بالأوقات الصعبة.","فيك تبعد شوي إذا كنت بحاجة لهالشي.","عبّر عن امتنانك للي بيوقف حدّك من قلبه."]},
work:{de:["Schreibe deine wichtigsten Ausgaben auf und verschaffe dir einen Überblick.","Prüfe Angebote und Versprechen sorgfältig, bevor du dich entscheidest.","Investiere Zeit in Fähigkeiten, die dir beruflich weiterhelfen.","Teile große Ziele in kleine, machbare Schritte.","Vergleiche deine Entwicklung mit deinem eigenen Fortschritt, nicht mit anderen."],
lb:["اكتب مصاريفك الأساسية وخد فكرة واضحة عن وضعك.","افحص العروض والوعود منيح قبل ما تقرّر.","خصّص وقت لتطوير مهارات بتفيدك بالشغل.","قسّم أهدافك الكبيرة لخطوات صغيرة وممكنة.","قارن تطوّرك بحالك، مش بالناس التانيين."]},
future:{de:["Schreibe die Vor- und Nachteile deiner Möglichkeiten auf.","Unterscheide zwischen Fakten, Vermutungen und Ängsten.","Entscheide nicht nur aus Zeitdruck oder aus Angst vor anderen.","Hole dir Rat, aber behalte die Verantwortung für deine Wahl.","Beginne mit einem kleinen Schritt, den du tatsächlich umsetzen kannst."],
lb:["اكتب إيجابيات وسلبيات كل خيار قدّامك.","فرّق بين الحقائق والتوقّعات والمخاوف.","ما تقرّر بس بسبب ضغط الوقت أو خوفك من الناس.","اسمع النصيحة، بس خليك مسؤول عن اختيارك.","بلّش بخطوة صغيرة فيك تنفّذها عنجد."]},
worry:{de:["Konzentriere dich zuerst auf den nächsten machbaren Schritt.","Sprich mit einer vertrauten Person, wenn dir alles zu viel wird.","Gönne dir Pausen von belastenden Nachrichten und Diskussionen.","Bitte um Unterstützung, wenn du sie brauchst.","Behandle dich selbst geduldig und nicht mit zusätzlichen Vorwürfen."],
lb:["ركّز أوّل شي على الخطوة الجاية اللي فيك تعملها.","احكي مع شخص بتوثق فيه إذا حسّيت إن الحمل صار تقيل.","خد استراحة من الأخبار والنقاشات اللي بتتعبك.","اطلب المساعدة إذا كنت بحاجة إلها.","عامل حالك بصبر، وما تزيد اللوم على حالك."]},
strength:{de:["Erkenne an, was du bereits geschafft hast.","Setze eine klare Grenze, wenn etwas zu viel wird.","Erlaube dir, Hilfe anzunehmen und Pausen zu machen.","Lerne aus Rückschlägen, ohne dich abzuwerten.","Sprich innerlich so mit dir, wie du mit einem guten Freund sprechen würdest."],
lb:["قدّر الأشياء اللي قدرت تعملها لحدّ هلّق.","حطّ حدّ واضح لما تحسّ إن الأمور صارت فوق طاقتك.","اسمح لحالك تطلب مساعدة وترتاح.","تعلّم من العثرات من دون ما تقلّل من قيمة حالك.","احكي مع حالك بنفس اللطف اللي بتحكي فيه مع صاحبك."]},
change:{de:["Verändere nicht alles auf einmal. Beginne mit einem überschaubaren Schritt.","Behalte aus der Vergangenheit, was dir wirklich geholfen hat.","Gib dir Zeit, dich an neue Situationen zu gewöhnen.","Informiere dich, bevor du eine große Veränderung angehst.","Feiere kleine Fortschritte, auch wenn das große Ziel noch entfernt ist."],
lb:["ما تغيّر كل شي دفعة وحدة. بلّش بخطوة واضحة وصغيرة.","خد معك من الماضي الأشياء اللي عنجد فادتك.","أعطي حالك وقت تتعوّد على الظروف الجديدة.","اجمع معلومات قبل أي تغيير كبير.","فرح بالتقدّم الصغير حتى لو الهدف الكبير بعده بعيد."]},
trust:{de:["Achte darauf, ob jemand zuverlässig handelt und nicht nur gut spricht.","Teile persönliche Dinge in deinem eigenen Tempo.","Nimm wiederholte Respektlosigkeit ernst.","Lerne aus Enttäuschungen, ohne allen Menschen zu misstrauen.","Umgib dich mit Menschen, bei denen du dich sicher und respektiert fühlst."],
lb:["شوف إذا الشخص أفعاله موثوقة، مش بس حكيه حلو.","شارك أمورك الشخصية على راحتك وبوقتك.","خد قلة الاحترام المتكرّرة بجدّية.","تعلّم من الخيبات، بس ما تشكّ بكل الناس.","قرّب من الناس اللي بتحسّ معهم بالأمان والاحترام."]},
peace:{de:["Gönne dir täglich einen Moment ohne Handy und Ablenkung.","Konzentriere dich auf Dinge, die du heute beeinflussen kannst.","Lass nicht jede fremde Meinung zu deiner eigenen Sorge werden.","Plane Pausen genauso bewusst wie deine Aufgaben.","Erinnere dich daran, dass du nicht alles gleichzeitig lösen musst."],
lb:["خصّص كل يوم وقت من دون تلفون ولا تشتيت.","ركّز على الأشياء اللي فيك تتحكّم فيها اليوم.","ما تحوّل كل رأي من الناس لهمّ عندك.","خطّط للراحة متل ما بتخطّط لشغلك.","تذكّر إنك مش مضطر تحلّ كل شي بنفس الوقت."]},
general:{de:["Sei aufmerksam für kleine gute Momente im Alltag.","Lerne etwas Neues, das dich interessiert.","Behandle andere respektvoll, ohne dich selbst zu vergessen.","Prüfe wichtige Informationen, bevor du danach handelst.","Gib dir die Möglichkeit, jeden Tag etwas dazuzulernen."],
lb:["انتبه للحظات الحلوة الصغيرة بنهارك.","تعلّم شي جديد بيهمّك.","عامل الناس باحترام، بس ما تنسى حالك.","تأكّد من المعلومات المهمّة قبل ما تتصرّف على أساسها.","أعطي حالك فرصة تتعلّم شي جديد كل يوم."]}
};

/* ================= Frag ELIAS: Bereiche und Unterthemen ================= */
const ASKS={
love:{name:{de:"Liebe & Beziehung",lb:"الحب والعلاقات",en:"Love & relationship"},subs:[
{t:{de:"Eine neue Liebe finden",lb:"تلاقي حب جديد",en:"Finding a new love"},l:{de:"Du wartest nicht auf irgendeinen Menschen, sondern auf einen, bei dem du dich nicht verstellen musst.",lb:"إنت مش ناطر أي حدا، إنت ناطر إنسان ما تحتاج تتظاهر قدّامو.",en:"You are not waiting for just anyone, but for a person in front of whom you do not have to pretend."}},
{t:{de:"Eine schwierige Beziehung",lb:"علاقة متعثّرة",en:"A difficult relationship"},l:{de:"Eine Beziehung, die dich müde macht, braucht Klarheit mehr als Geduld.",lb:"العلاقة اللي بتتعبك بتحتاج وضوح أكتر من صبر.",en:"A relationship that tires you needs clarity more than patience."}},
{t:{de:"Jemand ist nicht klar mit dir",lb:"شخص ما واضح معك",en:"Someone is not being clear with you"},l:{de:"Wenn jemand dir keine klare Antwort gibt, ist die Unklarheit selbst schon eine Antwort.",lb:"لما حدا ما بيعطيك جواب واضح، الغموض نفسو جواب.",en:"When someone gives you no clear answer, the vagueness is already an answer."}},
{t:{de:"Eifersucht und Vertrauen",lb:"الغيرة والثقة",en:"Jealousy and trust"},l:{de:"Eifersucht zeigt selten, was der andere tut, und fast immer, was in dir verletzt wurde.",lb:"الغيرة قليل بتحكي عن اللي بيعملو غيرك، ودايماً تقريباً بتحكي عن جرح عندك.",en:"Jealousy rarely speaks about what the other person does, and almost always about a wound in you."}},
{t:{de:"Bleiben oder gehen",lb:"قرار البقاء أو الرحيل",en:"Staying or leaving"},l:{de:"Die Entscheidung zu bleiben oder zu gehen wird leichter, wenn du nicht mehr hoffst, dass sich ein Mensch grundlegend ändert.",lb:"قرار البقاء أو الرحيل بيصير أسهل لما تبطّل تستنى إنو إنسان يتغيّر من جذورو.",en:"The decision to stay or leave becomes easier once you stop hoping that a person will change fundamentally."}}
]},
family:{name:{de:"Familie & Freundschaft",lb:"العيلة والصداقة",en:"Family & friendship"},subs:[
{t:{de:"Das Verhältnis zu den Eltern",lb:"العلاقة بالأهل",en:"The relationship with your parents"},l:{de:"Du kannst deine Eltern verstehen, ohne alles gutheißen zu müssen, was sie getan haben.",lb:"فيك تفهم أهلك بلا ما تكون مضطر توافق على كل شي عملوه.",en:"You can understand your parents without having to approve of everything they did."}},
{t:{de:"Ein Bruch mit Geschwistern",lb:"خلاف مع أخ أو أخت",en:"A rift with a sibling"},l:{de:"Zwischen Geschwistern bleiben oft alte Rollen länger bestehen als die Menschen, die sie tragen.",lb:"بين الأخوات كتير مرات بتضل الأدوار القديمة أطول من الأشخاص نفسهن.",en:"Between siblings, old roles often last longer than the people who carry them."}},
{t:{de:"Kinder und Erziehung",lb:"تربية الأطفال",en:"Children and upbringing"},l:{de:"Kinder lernen weniger aus deinen Worten als aus der Art, wie du mit dir selbst umgehst.",lb:"الأولاد بيتعلموا من طريقة تعاملك مع حالك أكتر من كلامك.",en:"Children learn less from your words than from the way you treat yourself."}},
{t:{de:"Ein alter Freund meldet sich",lb:"صديق قديم رجع",en:"An old friend returns"},l:{de:"Ein Mensch, der nach Jahren zurückkommt, bringt eine Frage mit, nicht nur eine Erinnerung.",lb:"الإنسان اللي بيرجع بعد سنين بيجيب معو سؤال، مش بس ذكرى.",en:"A person who returns after years brings a question, not only a memory."}},
{t:{de:"Streit in der Familie",lb:"خلاف عائلي",en:"A conflict in the family"},l:{de:"In Familienkonflikten geht es selten um das Thema, über das gestritten wird.",lb:"بالخلافات العائلية قليل بيكون الموضوع هو اللي عم يتخانقو عليه.",en:"In family conflicts it is rarely about the topic being argued over."}}
]},
work:{name:{de:"Arbeit & Geld",lb:"الشغل والمصاري",en:"Work & money"},subs:[
{t:{de:"Eine neue Arbeitsstelle",lb:"شغل جديد",en:"A new job"},l:{de:"Ein neuer Anfang im Beruf braucht Geduld mit dir selbst, nicht nur mit anderen.",lb:"البداية الجديدة بالشغل بتطلب صبر على حالك، مش بس على غيرك.",en:"A new beginning at work requires patience with yourself, not only with others."}},
{t:{de:"Ein schwieriger Vorgesetzter",lb:"مدير صعب",en:"A difficult manager"},l:{de:"Nicht jeder Konflikt mit Vorgesetzten ist dein Fehler, aber jeder braucht eine klare Grenze von dir.",lb:"مش كل خلاف مع المدير غلطتك، بس كل خلاف بدو حد واضح منك.",en:"Not every conflict with a manager is your fault, but every one needs a clear boundary from you."}},
{t:{de:"Gehalt und Anerkennung",lb:"الراتب والتقدير",en:"Salary and recognition"},l:{de:"Wer seinen Wert nicht kennt, verhandelt immer aus einer schwächeren Position.",lb:"اللي ما بيعرف قيمتو بيفاوض دايماً من موقع أضعف.",en:"Whoever does not know their own value always negotiates from a weaker position."}},
{t:{de:"Ein eigenes Projekt",lb:"مشروع خاص فيك",en:"A project of your own"},l:{de:"Ein eigenes Projekt braucht nicht den perfekten Moment, sondern den ersten kleinen Beweis.",lb:"المشروع الخاص ما بدو اللحظة الكاملة، بدو أول دليل صغير إنو بيمشي.",en:"A project of your own does not need the perfect moment, it needs the first small proof."}},
{t:{de:"Angst vor beruflichem Scheitern",lb:"خوف من الفشل بالشغل",en:"Fear of failing at work"},l:{de:"Die Angst vor dem Scheitern hält dich meistens länger auf als das Scheitern selbst.",lb:"الخوف من الفشل بيوقّفك وقت أطول من الفشل نفسو.",en:"The fear of failure usually holds you back longer than failure itself."}}
]},
future:{name:{de:"Zukunft & Entscheidungen",lb:"المستقبل والقرارات",en:"Future & decisions"},subs:[
{t:{de:"Eine große Entscheidung",lb:"قرار كبير",en:"A big decision"},l:{de:"Eine große Entscheidung wird selten leichter, aber sie wird klarer, wenn du sie in kleine Teile zerlegst.",lb:"القرار الكبير قليل بيصير أسهل، بس بيصير أوضح لما تقسّمو لأجزاء صغيرة.",en:"A big decision rarely becomes easier, but it becomes clearer when you break it into smaller parts."}},
{t:{de:"Studium oder neuer Weg",lb:"دراسة أو مسار جديد",en:"Study or a new path"},l:{de:"Es ist kein Verlust, einen Weg zu ändern, den du nur gewählt hast, weil er sicher wirkte.",lb:"مش خسارة إنك تغيّر طريق اخترتو بس لأنو كان يبان آمن.",en:"It is not a loss to change a path you only chose because it seemed safe."}},
{t:{de:"Umzug oder neuer Ort",lb:"الانتقال لمكان جديد",en:"Moving or a new place"},l:{de:"Ein neuer Ort verändert vieles, aber nicht das, was du bewusst mitnimmst.",lb:"المكان الجديد بيغيّر كتير أشياء، بس مش اللي بتاخدو معك بوعي.",en:"A new place changes a lot, but not what you consciously bring with you."}},
{t:{de:"Ein aufgeschobener Traum",lb:"حلم مؤجّل",en:"A postponed dream"},l:{de:"Ein Traum, den du jahrelang aufschiebst, hat meistens einen konkreten Angstpunkt, nicht nur einen Zeitmangel.",lb:"الحلم اللي عم تأجّلو من سنين عندو غالباً نقطة خوف واضحة، مش بس نقص وقت.",en:"A dream you postpone for years usually has a concrete point of fear, not only a lack of time."}},
{t:{de:"Die nächsten Jahre planen",lb:"تخطيط السنوات الجايّة",en:"Planning the coming years"},l:{de:"Pläne tragen dich weiter, wenn sie Raum für das lassen, was du noch nicht weißt.",lb:"الخطط بتوصلك لقدّام إذا خلّت مساحة لشي لسا ما بتعرفو.",en:"Plans carry you forward when they leave room for what you do not yet know."}}
]},
worry:{name:{de:"Sorgen & schwierige Situationen",lb:"الهموم والظروف الصعبة",en:"Worries & difficult situations"},subs:[
{t:{de:"Unruhe ohne klaren Grund",lb:"قلق بلا سبب واضح",en:"Restlessness without a clear reason"},l:{de:"Unruhe ohne sichtbaren Grund ist oft ein Zeichen, dass etwas Wichtiges noch nicht ausgesprochen wurde.",lb:"القلق بلا سبب واضح كتير مرات إشارة إنو في شي مهم لسا ما انحكى.",en:"Restlessness without a visible reason is often a sign that something important has not been spoken yet."}},
{t:{de:"Finanzieller Druck",lb:"ضغط المصاري",en:"Financial pressure"},l:{de:"Finanzieller Druck wird erträglicher, sobald du Zahlen aufschreibst, statt sie im Kopf zu tragen.",lb:"ضغط المصاري بيصير أخف لما تكتب الأرقام بدل ما تشيلها براسك.",en:"Financial pressure becomes more bearable once you write the numbers down instead of carrying them in your head."}},
{t:{de:"Angst um einen geliebten Menschen",lb:"خوف على حدا قريب",en:"Fear for someone you love"},l:{de:"Sorge um einen anderen Menschen darf dich tragen, aber nicht auffressen.",lb:"الخوف على إنسان لازم يخليك قريب منّو، مش ياكل طاقتك.",en:"Worry for another person may carry you, but it should not consume you."}},
{t:{de:"Gesundheit und Körper",lb:"الصحة والجسم",en:"Health and the body"},l:{de:"Dein Körper spricht oft früher als deine Gedanken, und er wiederholt sich, wenn niemand zuhört.",lb:"جسمك كتير مرات بيحكي قبل أفكارك، وبيعيد لما حدا ما بيسمعو.",en:"Your body often speaks earlier than your thoughts, and it repeats itself when no one listens."}},
{t:{de:"Nächte ohne Schlaf",lb:"أرق وتفكير زيادة",en:"Sleepless nights"},l:{de:"Gedanken, die nachts lauter werden, sind nicht wahrer als am Tag, sie sind nur unbeaufsichtigt.",lb:"الأفكار اللي بتعلى بالليل مش أكتر صدق من النهار، هي بس بلا رقيب.",en:"Thoughts that grow louder at night are not truer than in the day, they are only unguarded."}}
]},
strength:{name:{de:"Stärke & Selbstvertrauen",lb:"القوة والثقة بالنفس",en:"Strength & self-confidence"},subs:[
{t:{de:"Zweifel an dir selbst",lb:"ثقة مهزوزة",en:"Doubting yourself"},l:{de:"Selbstzweifel verschwinden nicht durch Beweise, sondern durch Handlungen, die du trotz ihnen machst.",lb:"الشك بحالك ما بيروح بالأدلة، بيروح بالأفعال اللي بتعملها رغم هالشك.",en:"Self-doubt does not disappear through proof, but through actions you take despite it."}},
{t:{de:"Die Meinung anderer",lb:"كلام الناس",en:"The opinion of others"},l:{de:"Die Meinung von Menschen, die dich nicht wirklich kennen, beschreibt dich nicht, sie beschreibt ihren Tag.",lb:"رأي الناس اللي ما بيعرفوك عنجد ما بيوصفك، بيوصف نهارهن.",en:"The opinion of people who do not really know you does not describe you, it describes their day."}},
{t:{de:"Nach einer Enttäuschung",lb:"بعد خيبة",en:"After a disappointment"},l:{de:"Nach einer Enttäuschung musst du nicht härter werden, nur klarer.",lb:"بعد الخيبة ما لازم تصير أقسى، لازم تصير أوضح.",en:"After a disappointment you do not have to become harder, only clearer."}},
{t:{de:"Einem stärkeren Gegenüber begegnen",lb:"مواجهة حدا أقوى",en:"Facing someone stronger"},l:{de:"Wer lauter wird, verliert oft die Argumente und gewinnt nur den Raum.",lb:"اللي بيرفع صوتو كتير مرات بيخسر الحجة وبيكسب بس الصوت.",en:"Whoever gets louder often loses the argument and only wins the room."}},
{t:{de:"Eigene Grenzen setzen",lb:"حدودك الشخصية",en:"Setting your own boundaries"},l:{de:"Grenzen setzt man nicht, weil man Menschen ablehnt, sondern weil man die Beziehung erhalten will.",lb:"الحدود ما بتحطها لأنك رافض الناس، بتحطها لأنك بدك تحافظ على العلاقة.",en:"You set boundaries not because you reject people, but because you want to keep the relationship."}}
]},
change:{name:{de:"Veränderung & Neuanfang",lb:"التغيير والبدايات الجديدة",en:"Change & new beginnings"},subs:[
{t:{de:"Ein Neuanfang",lb:"بداية جديدة",en:"A new beginning"},l:{de:"Ein Neuanfang beginnt nicht am ersten Tag, sondern in dem Moment, in dem du aufhörst, dich zu erklären.",lb:"البداية الجديدة ما بتبلّش بأول يوم، بتبلّش باللحظة اللي بتبطّل فيها تشرح حالك.",en:"A new beginning does not start on the first day, but in the moment you stop explaining yourself."}},
{t:{de:"Etwas hinter dir gelassen",lb:"تركت شي وراك",en:"You left something behind"},l:{de:"Was du hinter dir gelassen hast, war nicht umsonst, auch wenn du es heute nicht verteidigen würdest.",lb:"اللي خلّيتو وراك ما كان بلا فايدة، حتى لو اليوم ما بتدافع عنّو.",en:"What you left behind was not wasted, even if today you would not defend it."}},
{t:{de:"Sich an Neues gewöhnen",lb:"التعوّد على وضع جديد",en:"Getting used to something new"},l:{de:"Gewöhnung braucht Zeit, und sich Zeit zu nehmen ist keine Schwäche.",lb:"التعوّد بدو وقت، وإنك تاخد وقت مش ضعف.",en:"Getting used to something takes time, and taking that time is not weakness."}},
{t:{de:"Ein Verlust",lb:"خسارة",en:"A loss"},l:{de:"Ein Verlust wird nicht kleiner, aber du wächst um ihn herum.",lb:"الخسارة ما بتصغر، بس إنت بتكبر حواليها.",en:"A loss does not get smaller, but you grow around it."}},
{t:{de:"Veränderung ohne zu wissen wie",lb:"بدك تغيير وما بتعرف كيف",en:"Wanting change without knowing how"},l:{de:"Du musst nicht wissen, wie alles wird, du musst nur den ersten Schritt kennen.",lb:"مش لازم تعرف كيف رح يصير كل شي، لازم تعرف بس الخطوة الأولى.",en:"You do not need to know how everything will turn out, you only need to know the first step."}}
]},
trust:{name:{de:"Vertrauen & Menschen",lb:"الثقة والناس",en:"Trust & people"},subs:[
{t:{de:"Jemand hat dich enttäuscht",lb:"شخص خيّب ظنك",en:"Someone disappointed you"},l:{de:"Enttäuschung ist der Preis dafür, dass du vertraut hast, und dieser Preis war es meistens wert.",lb:"الخيبة هي تمن إنك وثقت، وهاد التمن كتير مرات كان مستاهل.",en:"Disappointment is the price of having trusted, and that price was usually worth it."}},
{t:{de:"Wieder vertrauen lernen",lb:"صعوبة الثقة من جديد",en:"Learning to trust again"},l:{de:"Vertrauen kommt nicht zurück durch Versprechen, sondern durch gleichbleibendes Verhalten über Zeit.",lb:"الثقة ما بترجع بالوعود، بترجع بالثبات مع الوقت.",en:"Trust does not return through promises, but through consistent behaviour over time."}},
{t:{de:"Interesse oder Freundlichkeit",lb:"مصلحة ومجاملة",en:"Interest or kindness"},l:{de:"Nicht jeder, der freundlich ist, meint es gut, und nicht jeder, der direkt ist, meint es schlecht.",lb:"مش كل حدا لطيف إلو نية منيحة، ومش كل حدا صريح إلو نية سيئة.",en:"Not everyone who is friendly means well, and not everyone who is direct means harm."}},
{t:{de:"Ein Geheimnis",lb:"سر",en:"A secret"},l:{de:"Ein Geheimnis, das du weitergibst, verändert nicht nur dein Verhältnis zu anderen, sondern auch zu dir.",lb:"السر اللي بتنقلو ما بيغيّر بس علاقتك بالناس، بيغيّر علاقتك بحالك كمان.",en:"A secret you pass on changes not only your relationship with others, but also with yourself."}},
{t:{de:"Eine neue Freundschaft",lb:"صداقة جديدة",en:"A new friendship"},l:{de:"Eine neue Freundschaft braucht keine Eile, sie braucht Wiederholung.",lb:"الصداقة الجديدة ما بدها استعجال، بدها تكرار.",en:"A new friendship does not need haste, it needs repetition."}}
]},
peace:{name:{de:"Innere Ruhe",lb:"راحة البال",en:"Inner peace"},subs:[
{t:{de:"Ruhe finden",lb:"راحة بال",en:"Finding calm"},l:{de:"Ruhe ist kein Zustand, der kommt, sondern eine Entscheidung, die du täglich triffst.",lb:"الرواق مش حالة بتجي، هو قرار بتاخدو كل يوم.",en:"Calm is not a state that arrives, it is a decision you make daily."}},
{t:{de:"Dauerhafte Anspannung",lb:"توتر دائم",en:"Constant tension"},l:{de:"Anspannung, die bleibt, zeigt meistens, dass du etwas kontrollieren willst, das nicht dir gehört.",lb:"التوتر اللي بيضل غالباً بيفرّجيك إنك عم تحاول تتحكّم بشي مش إلك.",en:"Tension that stays usually shows that you are trying to control something that is not yours."}},
{t:{de:"Zu viel Lärm um dich",lb:"ضجيج الحياة",en:"Too much noise around you"},l:{de:"Der Lärm der anderen wird leiser, wenn du aufhörst, ihm zu antworten.",lb:"ضجيج الناس بيخفّ لما تبطّل تردّ علي.",en:"The noise of others becomes quieter once you stop answering it."}},
{t:{de:"Vergeben",lb:"مسامحة",en:"Forgiving"},l:{de:"Vergeben heißt nicht, dass es in Ordnung war, sondern dass es dich nicht mehr regiert.",lb:"المسامحة ما معناها إنو اللي صار كان عادي، معناها إنو ما عاد يحكمك.",en:"Forgiving does not mean it was fine, it means it no longer rules you."}},
{t:{de:"Zeit für dich selbst",lb:"وقت لحالك",en:"Time for yourself"},l:{de:"Zeit mit dir selbst ist keine verlorene Zeit, sondern die einzige, in der du merkst, was du willst.",lb:"الوقت مع حالك مش وقت ضايع، هو الوقت الوحيد اللي بتعرف فيه شو بدك.",en:"Time with yourself is not lost time, it is the only time you notice what you want."}}
]},
general:{name:{de:"Allgemeines Leben",lb:"الحياة بشكل عام",en:"Life in general"},subs:[
{t:{de:"Der Sinn des Lebens",lb:"معنى الحياة",en:"The meaning of life"},l:{de:"Der Sinn zeigt sich selten in einer großen Antwort und fast immer in dem, was du freiwillig wiederholst.",lb:"المعنى قليل بيبيّن بجواب كبير، ودايماً تقريباً بيبيّن بالشي اللي بتعيدو بلا إجبار.",en:"Meaning rarely shows up in one big answer and almost always in what you repeat voluntarily."}},
{t:{de:"Ein unklares Ziel",lb:"هدف ما واضح",en:"An unclear goal"},l:{de:"Wenn dein Ziel unklar ist, beschreibe nicht das Ziel, sondern den Zustand, den du erreichen willst.",lb:"إذا هدفك مش واضح، ما توصف الهدف، وصفت الحالة اللي بدك توصلها.",en:"If your goal is unclear, do not describe the goal, describe the state you want to reach."}},
{t:{de:"Alltag und Routine",lb:"الروتين",en:"Daily routine"},l:{de:"Routine ist nicht das Gegenteil von Leben, sie ist das, worauf sich Veränderung stützen kann.",lb:"الروتين مش عكس الحياة، هو الشي اللي التغيير بيقدر يتسند عليه.",en:"Routine is not the opposite of life, it is what change can lean on."}},
{t:{de:"Glück und Zufall",lb:"الحظ",en:"Luck and chance"},l:{de:"Glück öffnet Türen, aber nur wer vorbereitet ist, geht hindurch.",lb:"الحظ بيفتح أبواب، بس اللي جاهز هو اللي بيعبر.",en:"Luck opens doors, but only those who are prepared walk through."}},
{t:{de:"Ein neues Jahr beginnt",lb:"سنة جديدة",en:"A new year begins"},l:{de:"Ein neues Jahr verändert nichts von selbst, aber es erlaubt dir, anders zu zählen.",lb:"السنة الجديدة ما بتغيّر شي لحالها، بس بتسمحلك تعدّ من جديد.",en:"A new year does not change anything by itself, but it allows you to count differently."}}
]}
};

/* Englische Textbausteine für die Antworten */
const EN_TOPICS={
love:[
"When it comes to love, it matters not to look only at beautiful words. A relationship proves its worth through respect, honesty and reliability. You are allowed to wish for closeness without losing yourself in it.",
"Sometimes the heart is faster than the mind. Take the time to recognise whether a connection really does you good. Love should not constantly create fear, insecurity or the feeling of not being enough.",
"A difficult phase does not automatically mean the end of a relationship. What matters is whether both sides are ready to listen, to take responsibility and to work on a solution together.",
"You do not have to convince anyone of your worth. People who respect you show it not only in special moments, but in everyday life.",
"If you are waiting for an answer right now, try not to make your whole life depend on a single message. Your calm and your self-worth remain important."
],
family:[
"Family is the place where our oldest patterns were formed, and that is why it can be both warm and difficult. You can love people and still keep a healthy distance from their behaviour.",
"Honesty in the family often fails because everyone fears losing the peace. Yet unspoken things do not disappear, they change shape and come back in another argument.",
"You do not owe anyone a role that was written for you before you could choose. Respect is possible without obedience.",
"A relationship with a friend or relative can be repaired, but only if both sides want to look at what really happened.",
"In difficult family situations it helps to separate three things: what happened, what it meant to you, and what you now want to do differently."
],
work:[
"Work takes a large part of your day, and it is legitimate to ask whether it takes you closer to your life or only to money. Both can matter, but only one lasts.",
"Not every professional difficulty is a sign that you are in the wrong place. Sometimes it is a sign that boundaries or expectations have never been clearly named.",
"Money decisions become calmer when they are based on facts rather than on hope or fear. Write the numbers down and look at them without drama.",
"Talent alone rarely carries a career. Reliability, clarity in communication and the willingness to learn usually weigh more over the years.",
"If you want something new professionally, start with something small you can actually do this month. A small proof is worth more than a big plan."
],
future:[
"The future is not fully written, and that is not a reason for fear but for responsibility. Decisions, encounters and new information can change a path.",
"Questions about direction become clearer when you stop asking what is expected and start asking what you would still choose if nobody were watching.",
"Not every change has to happen immediately. It helps to distinguish what must be decided now from what can wait a season.",
"People often wait for certainty before they move. In reality, certainty usually appears after the first step, not before it.",
"What matters most in big decisions is not speed but alignment: whether the choice fits your values and your real daily life."
],
worry:[
"Worry becomes heavy when it has no place to go. Writing it down, naming it and sharing it with one trustworthy person often changes its weight.",
"Fear speaks in absolutes: never, always, impossible. When you notice that language, slow down and look for the concrete next step instead.",
"You do not have to solve everything at once. Most difficult situations are carried one day, sometimes one hour, at a time.",
"Your body often speaks before your thoughts do. Tension, sleep and rest are information, not weakness.",
"Asking for help is not a failure of strength. It is the practical wisdom of someone who wants to keep going."
],
strength:[
"Self-confidence is not built by thinking better about yourself, but by keeping small promises to yourself.",
"People who speak loudly rarely have the strongest position. Calm is often the more powerful answer.",
"After a disappointment you do not have to become harder, only clearer about what you accept and what you do not.",
"You are allowed to be proud of things nobody applauded. Quiet progress is still progress.",
"Your value is not decided by the loudest voice in the room, and not by the fastest person around you."
],
change:[
"Change is uncomfortable before it is good. That is not a warning sign, it is the normal order of things.",
"A new beginning does not require you to forget the past. It requires you to take only what genuinely helps you.",
"You do not need to know how everything will turn out. You need to know the next step and to take it honestly.",
"It is not a loss to close a door that no longer leads anywhere, even if you once hoped it would.",
"Getting used to something new takes time. Being patient with yourself is part of the work, not a pause from it."
],
trust:[
"Trust is not a decision you make once, it is tested every day in small moments.",
"Not everyone who is friendly means well, and not everyone who is direct means harm. Time shows the difference.",
"A disappointment says something about what happened, not about your worth. You can learn without closing your heart.",
"Consistency is the language of trust. What repeats matters more than what is promised.",
"You are allowed to open up slowly. Real closeness does not need to be proven in one conversation."
],
peace:[
"Calm is not something that arrives when everything is solved. It is something you practise while things are still open.",
"You do not have to answer every voice that demands your attention. Silence is sometimes the most honest answer.",
"Forgiving does not mean that what happened was acceptable. It means it no longer rules your days.",
"Time alone is not lost time. It is where you notice what you actually want.",
"Peace often begins with one honest sentence you finally allow yourself to say."
],
general:[
"Life rarely becomes clear in one big insight. It becomes clearer through small decisions repeated with honesty.",
"You do not need to compare your path with anyone else's timing. Different roads have different speeds.",
"Meaning is often hidden in what you repeat voluntarily, not in what you achieve publicly.",
"Routine is not the enemy of a good life. It is the ground on which change can stand.",
"A new year does not change anything by itself, but it allows you to count differently and to begin again."
]
};
const EN_ENDINGS=[
"Try to look at the situation from more than one side. When you give yourself time, you may notice solutions that were not visible at first.",
"You do not have to find the final answer today. Notice what repeats, understand your feelings, and then decide with a calm mind.",
"A good decision should not only bring short-term relief, it should also fit your values and your long-term life.",
"Stay open to support and speak with someone who treats you honestly and respectfully. Sometimes another perspective helps to put things in order.",
"Remember that you can influence how you deal with the situation, even if you cannot control everything."
];
const EN_TIPS={
love:["Pay attention to mutual respect and whether actions match words.","Speak openly about your needs without making yourself smaller.","Give yourself time. A healthy relationship does not need to be forced.","Do not forget your friends, interests and own goals.","Set boundaries if you are repeatedly hurt or not taken seriously."],
family:["Listen, but do not forget your own limits.","Choose a calm moment for an honest conversation.","Value the people who support you in difficult times.","You are allowed to take distance if you need it.","Show gratitude when someone is honestly there for you."],
work:["Write down your main expenses and get a clear overview.","Check offers and promises carefully before deciding.","Invest time in skills that move you forward professionally.","Break big goals into small, doable steps.","Compare your progress with your own past, not with others."],
future:["Write down the advantages and disadvantages of each option.","Distinguish between facts, assumptions and fears.","Do not decide only from time pressure or fear of others.","Ask for advice, but keep responsibility for your choice.","Begin with one small step you can actually take."],
worry:["Focus first on the next doable step.","Speak with someone you trust when everything feels too heavy.","Take breaks from stressful news and discussions.","Ask for support when you need it.","Treat yourself with patience and without extra blame."],
strength:["Recognise what you have already managed.","Set a clear boundary when something becomes too much.","Allow yourself to accept help and to rest.","Learn from setbacks without devaluing yourself.","Speak to yourself the way you would speak to a good friend."],
change:["Do not change everything at once. Begin with one clear, small step.","Take from the past what genuinely helped you.","Give yourself time to get used to new circumstances.","Gather information before a big change.","Celebrate small progress even if the big goal is still far."],
trust:["Notice whether someone acts reliably and not only speaks well.","Share personal things at your own pace.","Take repeated disrespect seriously.","Learn from disappointments without distrusting everyone.","Stay close to people with whom you feel safe and respected."],
peace:["Give yourself a moment every day without phone or distraction.","Focus on what you can influence today.","Do not turn every opinion of others into your own worry.","Plan rest as consciously as you plan your tasks.","Remember that you do not have to solve everything at the same time."],
general:["Notice the small good moments in your day.","Learn something new that interests you.","Treat others with respect without forgetting yourself.","Check important information before acting on it.","Give yourself the chance to learn something every day."]
};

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
