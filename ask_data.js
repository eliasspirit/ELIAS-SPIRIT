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
