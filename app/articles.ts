import type { SceneArt } from "./media";

export const siteOrigin = "https://thesheikhacademy.com";

export interface ArticleItem {
  slug: string;
  title: string;
  originalDate?: string;
  modifiedDate: string;
  legacyId?: number;
  category: string;
  art: Exclude<SceneArt, "hero">;
  excerpt: string;
  metaTitle: string;
  standfirst: string;
  keyTakeaways: readonly string[];
  body: string;
  faq: readonly { q: string; a: string }[];
  relatedSlugs: readonly string[];
  courseSlug: string;
  courseTitle: string;
  trackSlug: "quran" | "arabic" | "islam";
}

// Original permalinks and confirmed dates/IDs for six legacy posts are recorded in
// planning/legacy-articles.json. Original publication dates for the four other
// restored legacy URLs are not documented; omit those dates rather than invent them.
// The new content and restored legacy bodies follow the user-approved article pack.
export const articles: readonly ArticleItem[] = [
  {
    "slug": "the-quran-light-of-life-and-guide-for-humanity",
    "title": "The Quran: Light of Life and Guide for Humanity",
    "category": "Quran Studies",
    "art": "meaning",
    "excerpt": "What the Quran means when it calls itself guidance, the three things it says it does for a reader, and the practice that turns reading into change.",
    "metaTitle": "The Quran: Light of Life and Guide for Humanity",
    "standfirst": "What the Quran means when it calls itself guidance, the three things it says it does for a reader, and the practice that turns reading into change.",
    "keyTakeaways": [
      "The Quran describes itself as guidance for a person who is already disposed to take it seriously.",
      "The Quran explains itself across suras, and the classical tafsir works exist because context is not optional.",
      "A reader who finishes a page and changes nothing has been informed, not guided.",
      "One page is a better target than a sura, because it survives a bad week."
    ],
    "body": "Every book makes a claim about itself. The Quran's claim is unusually specific: it does not present itself as a text to be admired or a history to be learned, but as guidance, a direction for a person who is trying to live well and is not certain how. Understanding that claim, in the Quran's own words, changes how you read the book.\n\n## Guidance is the Quran's own word for itself\n\nThe second verse of the Quran states the claim directly: *\"This is the Book about which there is no doubt, a guidance for those conscious of Allah\"* (Qur'an 2:2).\n\nTwo things in that sentence are easy to read past. The first is that the guidance is offered to a particular kind of reader: *those conscious of Allah*, in the usual translation. The Arabic is *muttaqin*, from the same root as *taqwa*, which carries the sense of shielding oneself, of being on guard. The Quran describes itself as guidance for a person who is already disposed to take it seriously. It does not claim to compel the unwilling reader; it claims to guide the willing one.\n\nThe second is the word *huda*, guidance. In Arabic it covers a range: to point out a road, to lead along it, and to grant success in reaching the destination. The Quran uses it in all three senses. That is a larger claim than \"this book contains good advice\", and it is the claim the rest of the book rests on.\n\n## Three things the Quran says it does\n\n**It guides to what is most suitable.** *\"Indeed, this Qur'an guides to that which is most suitable and gives good tidings to the believers who do righteous deeds that they will have a great reward\"* (Qur'an 17:9). The phrase is not \"the most pleasant\" or \"the most familiar\"; it is what is most fitting, in the sense of the thing that actually holds. Guidance here is a claim about accuracy, not comfort.\n\n**It heals.** *\"And We send down of the Qur'an that which is healing and mercy for the believers, but it does not increase the wrongdoers except in loss\"* (Qur'an 17:82). Healing, in the classical explanations, covers both the illness of the heart, doubt, resentment, despair, and the illnesses of the body, for which recitation has always been used. The same verse is honest about the other outcome: the same text, met with hostility, increases the reader's loss. The Quran does not describe itself as automatically beneficial. It describes itself as effective.\n\n**It is a reminder of something the reader already half knows.** Much of the Quran's argument is not new information but recall: look at the sky, consider what you were made from, remember what happened to the peoples before you. The Quran addresses a reader who has forgotten rather than a reader who has never heard.\n\n## What guidance asks of the reader\n\nIf the claim is that the text guides, then the reader's job is to be in a position to be guided. Three conditions recur in the classical works on how to read:\n\n**Attention.** The Quran is not a text that yields to skimming. A page read while half-listening to something else is a page not read. The tradition's own instruction before recitation is to seek refuge: *\"So when you recite the Qur'an, [first] seek refuge in Allah from Satan, the expelled [from His mercy]\"* (Qur'an 16:98). That is a statement about the seriousness of the act.\n\n**Context.** A verse read alone can be made to say almost anything. The Quran explains itself across suras, and the classical tafsir works exist because context is not optional. This does not mean you need a library before you can read; it means that when a verse stops you, the answer is a tafsir, not a guess.\n\n**Action.** The Quran describes itself as guidance, and guidance that is not walked is not guidance. This is the point at which reading becomes a practice rather than a habit of consumption. A reader who finishes a page and changes nothing has been informed, not guided.\n\n## The claim of inimitability, in one paragraph\n\nThe Quran challenges its doubters directly: *\"And if you are in doubt about what We have sent down upon Our Servant [Muhammad], then produce a surah the like thereof and call upon your witnesses other than Allah, if you should be truthful\"* (Qur'an 2:23). The challenge is to produce a single sura, not a book. Fourteen centuries later the claim stands as it was made, and the discipline of *i'jaz*, the study of what makes the Quran inimitable, grew up around explaining why. Read [what the doctrine of i'jaz claims](/the-miraculous-nature-of-the-qurans-language/) for more detail. A reader does not need that discipline to be guided, but it is worth knowing that the book's claim about itself is not modest.\n\n## A practice that turns reading into guidance\n\nThe difference between a reader who is moved for an afternoon and one who is changed over a year is almost never intensity. It is structure. Four habits, in order of importance:\n\n1. **A fixed daily portion, smaller than you think.** One page. Not a sura, not a juz. The point is that it happens every day, not that it is impressive.\n2. **One question per sitting.** Write down one question the page raised. Do not answer it immediately. Keep a list.\n3. **One verse acted on per week.** Choose a verse that names something you can do, a way of speaking, a debt to settle, a person to call, and do it. This is the mechanism by which guidance becomes visible in a life.\n4. **A teacher, once a week.** Bring the list of questions. This is what the list was for.\n\n> **How this is taught here.** Quranic Tafsir works through passages rather than a list of verses: the teacher reads the Arabic, gives the translation, sets out how the classical works treated the passage, and answers the student's questions. Students bring their own list. One to one on Zoom, in English. [See the course](/courses/quranic-tafsir/) or [book a free trial](/book/).\n\n## What this does not promise\n\nIt does not promise that a reader will feel guided every day, or that difficult passages will become easy, or that reading will solve a problem. The Quran's claim is that it guides the person who takes it seriously over time. That is a slower and more durable claim than the ones usually made for books, and it is the one the text actually makes.",
    "faq": [
      {
        "q": "What does the Quran say about itself?",
        "a": "It calls itself guidance for those conscious of God (2:2), a healing and a mercy for believers (17:82), and a book that guides to what is most suitable (17:9). It also challenges doubters to produce a single sura like it (2:23)."
      },
      {
        "q": "Why is the Quran called a light?",
        "a": "Light is one of the Quran's images for itself and for revelation: it makes a path visible rather than carrying the reader along it. The image is used across the Islamic tradition for exactly that reason, and it explains why the book is described as guidance rather than as instruction alone."
      },
      {
        "q": "Do I have to read Arabic to be guided by the Quran?",
        "a": "No. Millions of readers have been guided by a translation. What a translation cannot give you is the sound and the density of the original, which is why learning to read Arabic is worth the effort for anyone who intends to keep reading for decades."
      },
      {
        "q": "How much should I read a day?",
        "a": "One page is a better target than a sura, because it survives a bad week. Consistency over years is what produces change; intensity over a month produces a memory of intensity."
      }
    ],
    "courseSlug": "quranic-tafsir",
    "courseTitle": "Quranic Tafsir",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2025-01-21",
    "legacyId": 1350,
    "relatedSlugs": [
      "tafsir-vs-translation",
      "what-is-tajweed",
      "the-miraculous-nature-of-the-qurans-language"
    ]
  },
  {
    "slug": "balancing-faith-and-modern-life-through-islamic-teachings",
    "title": "Balancing Faith and Modern Life Through Islamic Teachings",
    "category": "Islamic Studies",
    "art": "islam",
    "excerpt": "Why the problem is attention rather than time, the four things that hold a practice together, and what to do when the week collapses.",
    "metaTitle": "Balancing Faith and Modern Life Through Islamic Teachings",
    "standfirst": "Why the problem is attention rather than time, the four things that hold a practice together, and what to do when the week collapses.",
    "keyTakeaways": [
      "This is why the prayers are the first thing to protect and the last thing to negotiate.",
      "Five daily points hold the day; one weekly point holds the week.",
      "If a practice survives your worst week, it will grow in your best ones.",
      "One thing held through a collapse is what makes the restart possible."
    ],
    "body": "Almost everyone who says they are struggling to balance faith and modern life describes the problem as a shortage of time. It rarely is. The same people find ninety minutes for a screen most evenings. What is actually short is attention, and what is actually missing is a structure that survives a bad week.\n\nIslamic teaching addresses this directly, and not with a call to try harder. It gives a small number of fixed points, a principle that converts ordinary work into worship, a way of thinking about time, and a route back after failure. This article sets out the four, and then the part usually left out: what to do when the week collapses.\n\n## Fixed points, not a schedule\n\nThe five daily prayers are the structure, and their value in a busy life is not that they are five acts of worship but that they are five interruptions at fixed times. They break the day into segments and force a pause at each boundary. A person who prays on time has, by design, five moments a day in which they cannot be working.\n\nThis is why the prayers are the first thing to protect and the last thing to negotiate. Everything else in a religious practice can move: a study session can be rescheduled, charity can be given at any hour, a fast can be made up. The prayers are the frame the rest hangs on.\n\nThere is a second fixed point worth adding deliberately: a weekly one. A Friday prayer, a halaqa, a lesson with a teacher. Five daily points hold the day; one weekly point holds the week.\n\n## Intention, which changes what the hours are for\n\nThe classical answer to \"how do I balance work and worship\" is not to divide the day into a sacred half and a secular half. It is to change what the work is for.\n\n*\"The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended\"* (Sahih al-Bukhari 1). The narration continues with the example of a man who migrates for a worldly reason and a man who migrates for God and His messenger: the same outward act, two different acts entirely, because of what was intended.\n\nApplied to a working week, this is not a slogan. It means the hours spent earning for a family, caring for a parent, or doing a job honestly are not time taken from worship; they are worship, if that is what they are for. The practical exercise is small and it changes a week: before starting work, name what the work is for. Not once in your life, but on a Monday morning.\n\n## Time, taken seriously\n\nThe Quran's oath by time is short and unusually blunt: *\"By time, Indeed, mankind is in loss, Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience\"* (Qur'an 103:1–3). The sura names four things that save a person from loss, and three of them are actions rather than beliefs.\n\nThe practical consequence is that time is treated in the tradition as a trust rather than a resource, and waste is a fault rather than a preference. That does not mean every minute must be productive; rest is part of a working life, and the tradition is explicit that your body and your family have rights over you. It means that the hours are not neutral.\n\nA workable test, once a week: name the three things you did that you would defend, and the three that you would not. Adjust one of the second three. That is the whole method, and it is more effective than any timetable.\n\n## Moderation, which is a command rather than a compromise\n\n*\"And thus we have made you a just community that you will be witnesses over the people\"* (Qur'an 2:143). The word translated \"just\" here is *wasat*, middle: the community is described as a middle one. Moderation in the tradition is not lukewarmness; it is the position between two errors, and it is presented as a characteristic of the community rather than as advice for tired people.\n\nIn practice, moderation rules out two opposite failures. The first is squeezing worship into whatever is left of the week. The second is a burst of intensity that lasts three weeks and then collapses, leaving the person worse off than before. Both are common, and both come from the same mistake: designing a practice for your best week.\n\nDesign for your worst week. If a practice survives your worst week, it will grow in your best ones.\n\n## When the week collapses\n\nIt will collapse. A deadline, an illness, a child, a move. The question is what you do on the Thursday when three prayers are late and the study session is gone.\n\nThree rules:\n\n1. **Pray, even late, even short.** A prayer made up late is a different act from a prayer abandoned. The first keeps the frame; the second removes it.\n2. **Keep one thing.** Not the whole routine. One thing: the daily page, or the weekly lesson, or the Friday prayer. One thing held through a collapse is what makes the restart possible.\n3. **Restart without ceremony.** The tradition has no ritual for resuming after a lapse. You resume. The instinct to wait until a new week, a new month or Ramadan is the instinct that turns a bad week into a bad year.\n\n## Technology, used deliberately\n\nThe same devices that eat the evening can carry the practice. A prayer alarm at each time. A Quran app with a page a day and a reminder. A weekly lesson on a video call, which is how most working adults now study at all.\n\nThe rule is the same as with everything else here: put the practice in the calendar, not in the intention. An intention to read after dinner loses to whatever is on after dinner. A lesson at 8pm on Tuesday, in the calendar, with a teacher expecting you, does not.\n\n> **How this is taught here.** The academy teaches adults in one-to-one lessons on Zoom, in English, at times that fit around work: 30-minute sessions, from one class a week to four, billed monthly. If what you need is a weekly fixed point and a teacher who notices when you disappear, that is what a lesson is. [See the courses](/courses/) or [book a free trial](/book/).\n\n## What balance is not\n\nIt is not an equal division of hours between worship and work, and it is not a state you reach and then keep. The tradition describes a practice that is reviewed and repaired, week after week, by people whose weeks keep breaking. The ones who last are not the most disciplined. They are the ones who restart fastest.",
    "faq": [
      {
        "q": "How do I balance work and prayer when my job does not allow breaks?",
        "a": "Most jobs allow a short break that can be used for prayer, and many people negotiate one. Where the workplace genuinely does not, the schools differ on combining and delaying prayers in such circumstances, and that is a question for a teacher who knows your situation rather than a general rule."
      },
      {
        "q": "Is it permissible to reduce my religious study when work is busy?",
        "a": "Yes, in the sense that the amount can be reduced without the practice being abandoned. Reduce to one thing and keep it. Dropping everything is what turns a busy month into a lost year."
      },
      {
        "q": "How do I stop my practice collapsing after Ramadan?",
        "a": "By designing the post-Ramadan practice before Ramadan ends, and by making it smaller than the Ramadan one. Most collapses come from trying to sustain a Ramadan schedule in an ordinary month."
      },
      {
        "q": "What is the single most useful habit for balance?",
        "a": "A fixed weekly lesson or study circle with a teacher. It survives bad weeks better than any daily habit, because someone else is expecting you."
      }
    ],
    "courseSlug": "islamic-studies-program",
    "courseTitle": "Islamic Studies Program",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2025-01-15",
    "legacyId": 760,
    "relatedSlugs": [
      "islamic-studies-for-beginners",
      "how-to-pray-salah",
      "pillars-of-islam-and-iman"
    ]
  },
  {
    "slug": "the-role-of-arabic-in-understanding-islam",
    "title": "The Role of Arabic in Understanding Islam",
    "category": "Arabic Language",
    "art": "arabic",
    "excerpt": "What a translation cannot carry, shown with one word, and the shortest realistic path to reading the Quran in Arabic rather than relying on translation.",
    "metaTitle": "The Role of Arabic in Understanding Islam",
    "standfirst": "What a translation cannot carry, shown with one word, and the shortest realistic path to reading the Quran in Arabic rather than relying on translation.",
    "keyTakeaways": [
      "Arabic marks the role of each word in a sentence with endings that English has lost.",
      "A word's ending tells you whether it is the doer, the thing done to, or something else.",
      "Vocabulary met in a verse stays; vocabulary met in a list evaporates.",
      "Learning Arabic is a means to a deeper understanding, not a condition of faith."
    ],
    "body": "Every translation of the Quran is an interpretation. This is not a criticism of translators, who are usually scholars doing difficult work carefully; it is a description of what translation is. A translator must choose one sense of a word that has several, one reading of a sentence that permits two, and one register in a language that has no equivalent. Each choice is defensible. Each choice closes a door.\n\nThe Quran states the connection between the language and the understanding plainly: *\"Indeed, We have sent it down as an Arabic Qur'an that you might understand\"* (Qur'an 12:2). The verse does not say the Quran is in Arabic as a historical fact. It ties the understanding to the language. That is why [how the language is built](/the-beauty-of-the-arabic-language-why-learn-it/) matters.\n\n## One word, taken apart\n\nTake *taqwa*. Most English translations render it \"piety\", \"God-consciousness\", or \"fear of God\". All three are honest attempts, and none of them carries what the Arabic carries.\n\nThe root is *w-q-y*, and its core sense is to shield, to guard, to place something between yourself and harm. *Taqwa* is the practice of putting a barrier between yourself and what would damage you. In its Quranic usage it is not primarily an emotion. It is a way of moving through the world with a guard up, alert to consequences, careful about what you take in and what you put out.\n\nNow read 2:2 again with that in mind: the Quran is \"a guidance for those conscious of Allah\", or, more literally, for those who shield themselves. The verse is describing a reader who is on guard, and the translation \"God-consciousness\" gives you the mood while losing the mechanics. A reader who only has the translation receives a correct summary and loses the picture.\n\nThis is one word out of tens of thousands. It is not an argument that translation is useless; it is an argument that translation is a door and not the room.\n\n## What grammar carries\n\nArabic marks the role of each word in a sentence with endings that English has lost. A word's ending tells you whether it is the doer, the thing done to, or something else. This means Arabic can place words in an order chosen for emphasis rather than for grammar, because the grammar travels on the word itself.\n\nTwo consequences follow for a reader of translations. First, emphasis that the Arabic carries by word order is often invisible in English, because English word order is fixed by grammar and cannot be moved freely. Second, where a sentence is ambiguous in Arabic, the translator must resolve it, and the ambiguity, sometimes the point of the verse, disappears from the page.\n\nNone of this requires you to become a grammarian. It requires you to know that a translation has made choices on your behalf, and to reach for a tafsir when a verse seems flat.\n\n## Preservation, which is a different argument\n\n*\"Indeed, it is We who sent down the Qur'an and indeed, We will be its guardian\"* (Qur'an 15:9). The text has been transmitted in one language, letter for letter, for fourteen centuries, and the fact that it is one language is what makes that transmission checkable. Translations multiply; the Arabic does not. A reader who can check the Arabic is a reader who can check any claim made about the Quran in any language.\n\nThis is the practical value of Arabic for a non-specialist, and it is larger than it sounds. It is not that you will read the Quran like a scholar. It is that you will be able to tell when someone is quoting it wrongly.\n\n## The shortest honest route\n\nFour stages, in this order. The order matters more than the pace.\n\n**1. Read the script.** If you cannot yet read a fully vowelled page, that comes first, and it takes months rather than years. Everything else waits on it. [How to read the Quran in Arabic](/how-to-read-the-quran-in-arabic/) sets out the sequence.\n\n**2. Vocabulary, by frequency.** A relatively small set of high-frequency words carries a large share of the text. Learn words in the order they occur, not alphabetically. This is the stage with the highest return per hour, and most learners skip it.\n\n**3. The grammar you actually need.** The case endings, the verb's tense and person markers, and the patterns that build words from roots. Not the full science; enough to see why a word ends the way it does. [The root system is explained here](/arabic-verb-patterns/).\n\n**4. Read with a teacher, aloud, with translation.** Every session. Vocabulary met in a verse stays; vocabulary met in a list evaporates. This stage never ends, and it is where the other three are consolidated.\n\nA learner who does one hour a week plus fifteen minutes a day will, within about two years, read a page of the Quran with a translation and follow the grammar of most of it. That is a realistic and valuable destination, and it is not the same as being a scholar.\n\n## What Arabic does not do on its own\n\nIt does not make you a jurist, and it does not replace tafsir. A reader with excellent Arabic and no knowledge of the occasions of revelation, the abrogating and abrogated verses, and the classical explanations will misread the text confidently. The language is a tool. The sciences are how the tool is used.\n\nIt also does not make the Quran private. The tradition has always insisted that the Quran is for everyone, in every language, and that a believer who cannot read Arabic is not a lesser reader. The point of learning Arabic is not to join an elite. It is to stop depending on someone else's choices at the moments that matter most.\n\n> **How this is taught here.** Quranic Arabic teaches the vocabulary and grammar of the Quran through the surahs a student already recites, so every new word attaches to something heard daily in prayer. Arabic for Beginners covers the script for students who cannot yet read a page. Both are one to one on Zoom, in English. [See Quranic Arabic](/courses/quranic-arabic/), [Arabic for Beginners](/courses/arabic-for-beginners/), or [book a free trial](/book/).",
    "faq": [
      {
        "q": "Can I understand Islam without Arabic?",
        "a": "Yes, and most Muslims through history have. Translations, tafsir in translation, and teachers who explain in your language are all legitimate routes. What Arabic adds is direct access: the ability to check a claim, hear the sound of the text, and see what a translation had to leave out."
      },
      {
        "q": "How long does it take to learn enough Arabic to read the Quran?",
        "a": "Reading the script usually takes three to six months. Reading the Quran with a translation and following the grammar of most of it is typically a two-year project at an hour a week with daily practice. Fluent comprehension without a translation takes longer."
      },
      {
        "q": "Is classical Arabic different from the Arabic spoken today?",
        "a": "Yes, and it is the same language. Modern Standard Arabic is a descendant of the classical register and shares its core grammar; spoken dialects are further away. For reading the Quran, the classical register is what you need."
      },
      {
        "q": "Do I have to learn Arabic to be a good Muslim?",
        "a": "No. The obligation in the tradition is to understand what you are obliged to recite and to practise, and that can be done through translation and teaching. Learning Arabic is a means to a deeper understanding, not a condition of faith."
      }
    ],
    "courseSlug": "quranic-arabic",
    "courseTitle": "Quranic Arabic",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "originalDate": "2025-01-15",
    "legacyId": 757,
    "relatedSlugs": [
      "how-to-read-the-quran-in-arabic",
      "quranic-arabic-vs-modern-standard-arabic",
      "arabic-verb-patterns"
    ]
  },
  {
    "slug": "the-importance-of-teaching-islam-to-non-arabic-speakers",
    "title": "The Importance of Teaching Islam to Non-Arabic Speakers",
    "category": "Islamic Studies",
    "art": "kids",
    "excerpt": "What a non-Arabic speaker actually needs that a translation cannot give, the order a teacher should follow, and four failure modes that waste years.",
    "metaTitle": "Teaching Islam to Non-Arabic Speakers: The Real Problem",
    "standfirst": "What a non-Arabic speaker actually needs that a translation cannot give, the order a teacher should follow, and four failure modes that waste years.",
    "keyTakeaways": [
      "A student with the framework can place new information; a student without one collects fragments.",
      "Teach the script early, vocabulary alongside, and grammar when a verse raises a question.",
      "The right order is the one in which each step makes the next one possible.",
      "A teacher who only talks has taught a lecture, not a practice."
    ],
    "body": "Islam is not the property of Arabic speakers. The Quran addresses humanity, and the Prophet was described as a mercy to all of it: *\"And We have not sent you, [O Muhammad], except as a mercy to the worlds\"* (Qur'an 21:107). That much is stated, and it is not in dispute.\n\nThe interesting question is not whether teaching Islam to non-Arabic speakers matters. It is what that teaching actually has to do, because most of it fails for reasons that have nothing to do with sincerity. A teacher can be sincere, the student can be willing, and three years can pass with nothing usable gained. This article is about why, and what a teacher does instead.\n\n## The gap a translation leaves\n\nA good translation gives a non-Arabic speaker the argument of the Quran. That is a great deal, and it is not enough, for three reasons.\n\n**The words carry more than the gloss.** *Taqwa* is not fully \"piety\"; *rahma* is not exactly \"mercy\"; *birr* is not simply \"righteousness\". Each carries an image the English word has lost. A reader with only the translation gets a correct summary and misses the picture, and the picture is where the Quran does much of its work.\n\n**The grammar carries emphasis.** Arabic moves words for emphasis because its grammar travels on the word endings. English cannot do that, so a translator must choose a word order, and the emphasis the Arabic placed disappears into the sentence.\n\n**The sound carries something no translation has.** The Quran is recited, and its effect on a listener is part of how it has always been received. A reader who has never heard it recited has met the text with one sense switched off.\n\nNone of this means a non-Arabic speaker is a second-class reader. It means the teaching has a specific job: to supply what the translation could not carry.\n\n## What the teaching has to do\n\nFour things, and they are in order:\n\n**1. Make the practice valid.** Before theology, before history, the student needs to know how to purify themselves and how to pray. This is the floor, and a great deal of Islamic education for newcomers starts on the first floor.\n\n**2. Give the framework.** The five pillars and the articles of faith, what each one means, and how they relate. A student with the framework can place new information; a student without one collects fragments.\n\n**3. Teach the reading.** Not Arabic grammar first, but the skill of reading the Quran with a translation and knowing when to reach for a tafsir. This is teachable in months and it is what makes a student independent.\n\n**4. Add Arabic as a tool, not a gate.** Arabic is worth learning, and it should never be a precondition for studying anything. Teach the script early, vocabulary alongside, and grammar when a verse raises a question. A student who is told to learn Arabic first will often learn neither.\n\n## The order matters more than the content\n\nA curriculum is a sequence, and the common failure is a sequence in the wrong order. Three examples of the wrong order, all common:\n\n- **Law before practice.** Teaching the details of transactions to a student who cannot yet pray.\n- **Arabic before reading.** Years of grammar with no Quran reading, so the student can parse a sentence and has never finished a sura.\n- **Argument before understanding.** Polemics against other religions, or against other schools, taught to a student who does not yet know what a Muslim believes.\n\nThe right order is the one in which each step makes the next one possible. Practice makes belief concrete. Belief makes law intelligible. Reading makes Arabic worth the effort.\n\n## The teacher's role, specifically\n\nA teacher of non-Arabic speakers is doing something different from a lecturer. Four functions, none of which is \"delivering information\":\n\n**Translating a tradition into a frame the student has.** The student's own culture has categories: obligation, mercy, sin, community, authority. A good teacher finds the nearest category and corrects it, rather than assuming the Arabic one transferred.\n\n**Sequencing.** Deciding what the student is ready for, and refusing to answer a question that will make more sense in three months. This is judgement, and it is why a curriculum with a teacher beats a playlist.\n\n**Correcting practice.** Recitation, prayer, wudu. These are physical, and a student cannot see their own errors. A teacher who only talks has taught a lecture, not a practice.\n\n**Modelling.** A student learns how a Muslim handles a disagreement, a difficult question, or a mistake by watching one. This is the part that cannot be put in a curriculum and is the part students remember.\n\n## Four failure modes\n\n**Information without practice.** The student can define *tawakkul* and cannot pray. This is the most common failure in online Islamic education, and it comes from measuring lessons by content delivered.\n\n**Depth before breadth.** A student who has studied one subject in detail and cannot name the five pillars. Depth is right, but only after the map exists.\n\n**A teacher who cannot hear questions.** If a student's real question is \"why does God allow this\", and the lesson continues with the rules of fasting, the student leaves and does not come back. Questions are the curriculum.\n\n**No route to independence.** After two years, the student still cannot find a ruling, read a tafsir, or check a hadith. A teaching that produces dependence has not finished.\n\n## Why it matters beyond the individual\n\n*\"O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another\"* (Qur'an 49:13). The verse makes difference the point rather than the obstacle. A non-Arabic speaker who understands the religion is not a recipient of someone else's tradition; they are a participant in a community that was always meant to be plural, and the teachers who make that possible are doing work that compounds.\n\n> **How this is taught here.** Every course at the academy is taught in English, one to one, to students who do not speak Arabic. That constraint shapes the teaching: each step is explained in familiar words, the student's questions set the order of the later sessions, and practice is corrected on camera rather than described. [See the courses](/courses/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "Why is it important to teach Islam to non-Arabic speakers?",
        "a": "Because the majority of the world's Muslims do not speak Arabic, and the religion was not addressed to one language. Teaching in the student's language is what makes the practice valid and the understanding possible."
      },
      {
        "q": "Can Islam be taught without Arabic?",
        "a": "Yes, and it always has been. Translation, tafsir in translation, and teachers who explain in the student's language are all legitimate. Arabic adds direct access to the text, which is worth pursuing, but it is not a precondition."
      },
      {
        "q": "What should a new Muslim learn first?",
        "a": "How to purify themselves and how to pray, then the essentials of belief, then daily reading of the Quran in translation. Everything else can wait, and most of it will make more sense afterwards."
      },
      {
        "q": "What is the biggest mistake in teaching non-Arabic speakers?",
        "a": "Teaching content instead of practice. A student who has attended a hundred lessons and cannot pray has been informed, not taught."
      }
    ],
    "courseSlug": "islamic-studies-program",
    "courseTitle": "Islamic Studies Program",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2025-01-15",
    "legacyId": 754,
    "relatedSlugs": [
      "islamic-studies-for-beginners",
      "the-role-of-arabic-in-understanding-islam",
      "pillars-of-islam-and-iman"
    ]
  },
  {
    "slug": "the-benefits-of-memorizing-the-quran",
    "title": "The Benefits of Memorizing the Quran",
    "category": "Memorization",
    "art": "quran",
    "excerpt": "What memorising the Quran actually does for memory, discipline and prayer, what it does not do, and the revision method that makes it last.",
    "metaTitle": "The Benefits of Memorizing the Quran",
    "standfirst": "What memorising the Quran actually does for memory, discipline and prayer, what it does not do, and the revision method that makes it last.",
    "keyTakeaways": [
      "The memorised text is available instantly, in the exact words, at the moment it is needed.",
      "Hifz is not a status reached once; it is a practice kept.",
      "The method is the same for children and adults; only the portion size changes.",
      "Understanding is a second track that can run alongside, starting with vocabulary and the tafsir of what you memorise."
    ],
    "body": "Memorising the Quran, *hifz*, is one of the oldest continuous practices in the Muslim world: a book preserved not only in manuscripts but in the memory of each generation. The benefits usually listed for it are true, and they are usually listed in a way that makes the practice sound easier than it is and less interesting than it is.\n\nThis is a more careful account: what hifz does, what it does not do, and the method that decides whether the memorisation survives.\n\n## It makes the text available in a way nothing else does\n\nA person who has memorised a portion of the Quran carries it into places a book cannot go: a hospital corridor, a night shift, a difficult conversation, a prayer. This is the benefit that the tradition talks about most, and it is practical rather than sentimental. The memorised text is available instantly, in the exact words, at the moment it is needed.\n\nThe Quran describes itself as easy for remembrance: *\"And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?\"* (Qur'an 54:17). The verse is a question, and the practice is the answer to it.\n\n## It changes prayer\n\nThe most immediate change most people notice is in prayer. A person who has memorised a range of passages can vary what they recite, hear the words rather than follow them, and pray with attention instead of with the same three short surahs repeated for years.\n\nThis is not a small benefit. Attention in prayer is the thing most people say they want and cannot produce, and one of the reasons is that the material has become so familiar that the mind leaves. New material, held accurately, gives the mind somewhere to be.\n\n## It builds a specific kind of discipline\n\nHifz is not a talent and it is not a sprint. It is a daily practice with a fixed portion, a revision obligation that never ends, and a visible record of whether you kept it. That structure does something to a person's relationship with their own commitments, and it is the same structure that makes any long project possible.\n\nThere is a second narration worth knowing, for anyone who finds the work hard going: *\"One who is proficient in the Qur'an is associated with the noble, upright, recording angels; and he who falters in it, and finds it difficult for him, will have two rewards\"* (Sahih Muslim 798a). In that description the struggling memoriser is not the lesser one. The difficulty is counted.\n\nThe tradition's description of what awaits the one who memorises is usually quoted for encouragement, and it is worth quoting precisely: *\"It shall be said — meaning to the one who memorized the Qur'an — 'Recite, and rise up, recite (melodiously) as you would recite in the world. For indeed your rank shall be at the last Ayah you recited'\"* (Jami' at-Tirmidhi 2914, graded hasan). Notice what the narration describes: a continuation of reciting. Hifz is not a status reached once; it is a practice kept.\n\n## It is not a substitute for understanding\n\nThis is the honest part. A hafiz who does not know what the words mean has preserved a text he cannot explain. That gap is real and common, and the answer is not to delay memorisation until you understand Arabic. It is to run two tracks: memorise, and learn a few words of vocabulary a week plus the tafsir of the passage you are memorising.\n\nNor does hifz make anyone a scholar. It is a foundation for study, not a qualification. The scholars of the tradition were hafiz and also spent decades on the sciences; the memorisation was the floor they built on.\n\n## It does not survive neglect\n\nMemory of the Quran is described in the tradition as unusually fugitive, and every hafiz discovers this personally. A portion left for a month will need a week to restore; left for a year, it may need to be relearned. This is not a defect in the method or the person. It is a property of the practice, and it is why revision is not optional.\n\n## The method that makes it last\n\nThree daily portions, all three of them, every day:\n\n| Portion | What it is | What happens if you skip it |\n|---|---|---|\n| New lesson (sabaq) | Today's verses | You never advance |\n| Recent revision (sabqi) | The last week or two | New material erodes from behind |\n| Long-term revision (manzil) | Older material on a fixed rotation | Everything older slowly disappears |\n\nAnd four habits around them:\n\n1. **Take less than you think you can hold.** Three to five lines a day is a serious adult portion. Add a line when a week survives.\n2. **One mushaf, never changed.** The position on the page becomes part of the memory.\n3. **Recite to a teacher.** You cannot hear your own errors, and a memorised error is much harder to fix than a reading error.\n4. **Use it in prayer the same day.** Nothing fixes a passage like praying with it.\n\n## Two benefits that are usually overstated\n\n**Memory in general.** It is often said that hifz improves memory, concentration and problem-solving, sometimes with a reference to \"research\". The claim is plausible and the evidence is not as clean as the articles suggest: memorising a large text trains you at memorising that text. What is well established is that the practice builds the habits of attention and repetition that carry into other work. That is enough, and it does not need a study behind it.\n\n**Worldly advantage.** Hifz is not a route to employment, status or a certificate that opens doors on its own. It is an act of worship with an intellectual discipline attached. Anyone selling it as a career step is selling something else.\n\n> **How this is taught here.** Quran Memorization sets a portion you can actually hold, listens to it every lesson, and keeps the revision rotation honest. The teacher adjusts the daily amount to your week rather than to a target, and a passage is not allowed into memory until the recitation is correct. One to one on Zoom, in English. [See the course](/courses/quran-memorization/) or [book a free trial](/book/).\n\n## For parents\n\nA child who memorises with a teacher who listens, a portion that fits their week, and a parent who makes the ten minutes happen at the same time each day will keep what they memorise. A child pushed to a target will finish a juz and lose it. The method is the same for children and adults; only the portion size changes.",
    "faq": [
      {
        "q": "What are the benefits of memorizing the Quran?",
        "a": "The text becomes available to you anywhere, at any moment; prayer becomes varied and attentive; and the practice builds a durable discipline of daily commitment. The tradition also describes rewards for the one who memorises, including the narration in Jami' at-Tirmidhi 2914."
      },
      {
        "q": "Does memorizing the Quran improve memory?",
        "a": "It trains you at memorising the Quran, and the habits of attention and repetition carry into other work. Claims that it raises general intelligence or academic performance are not well supported and should be treated as encouragement rather than evidence."
      },
      {
        "q": "How much should I memorize a day?",
        "a": "Three to five lines for an adult beginner, which is a quarter to a third of a page. Increase only when a week's portion survives a week without looking."
      },
      {
        "q": "Can I memorize the Quran without understanding Arabic?",
        "a": "Yes. Millions have. Understanding is a second track that can run alongside, starting with vocabulary and the tafsir of what you memorise. What you should not do is memorise from a page you cannot read, because that makes you dependent on a recording."
      }
    ],
    "courseSlug": "quran-memorization",
    "courseTitle": "Quran Memorization",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2025-01-15",
    "legacyId": 751,
    "relatedSlugs": [
      "how-to-memorize-the-quran",
      "what-is-tajweed",
      "how-to-read-the-quran-in-arabic"
    ]
  },
  {
    "slug": "the-role-of-the-quran-in-transforming-lives",
    "title": "The Role of the Quran in Transforming Lives",
    "category": "Quran Studies",
    "art": "conversation",
    "excerpt": "How the Quran describes what it does to a reader, why reading alone changes nobody, and the four conditions under which change actually happens.",
    "metaTitle": "The Role of the Quran in Transforming Lives",
    "standfirst": "How the Quran describes what it does to a reader, why reading alone changes nobody, and the four conditions under which change actually happens.",
    "keyTakeaways": [
      "Change through a text is a function of exposure over years, not intensity over a month.",
      "The tafsir tradition exists because the Quran explains itself across suras, and the occasions of revelation matter.",
      "Choose a verse that names something you can do this week, and do it.",
      "It describes a practice of returning after failure, not a single decisive moment."
    ],
    "body": "The claim that the Quran transforms lives is made so often that it has stopped meaning anything. It is worth asking a sharper question: how does a text change a person, and under what conditions does it fail to?\n\nThe Quran itself describes the mechanism, and the description is more specific than the slogan. It is also more demanding, because every mechanism it names requires something of the reader.\n\n## What the Quran says it does\n\n**It guides.** *\"Indeed, this Qur'an guides to that which is most suitable\"* (Qur'an 17:9). Guidance, in the Quran's usage, is not information transfer. It is direction: the text tells you which way to go, and the going is yours.\n\n**It heals.** *\"And We send down of the Qur'an that which is healing and mercy for the believers, but it does not increase the wrongdoers except in loss\"* (Qur'an 17:82). The verse names two effects from the same text: healing for one reader and loss for another. What separates them is not the text but the reception.\n\n**It invites reflection.** *\"Then do they not reflect upon the Qur'an? If it had been from [any] other than Allah, they would have found within it much contradiction\"* (Qur'an 4:82). The verse addresses the reader as a thinker, and it makes a testable claim: read it closely and see whether it holds together.\n\n**It does not close the door on anyone.** *\"Say, 'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful'\"* (Qur'an 39:53). This is the verse most often quoted to a person at the bottom, and it is addressed to those who have transgressed, not to those who have not.\n\n## Why reading alone changes nobody\n\nA person can read the Quran for years and remain unchanged, and the reason is not the text. Three ordinary reasons:\n\n**The reading is passive.** Eyes move, meaning is registered, nothing is decided. This is how most people read most things, and it produces information, not change.\n\n**The reading is interrupted.** A page read in four sittings with a phone between each one does not produce the concentration the text assumes.\n\n**The reading is not acted on.** The Quran's instructions are mostly small and specific: speak fairly, honour a contract, feed someone, restrain anger. A reader who never does any of them has met the text as literature.\n\n## Four conditions under which change happens\n\n**1. A fixed, small portion.** Not a heroic amount in one sitting, but a page a day. Change through a text is a function of exposure over years, not intensity over a month.\n\n**2. Reading with context.** A verse taken alone can justify almost anything. The tafsir tradition exists because the Quran explains itself across suras, and the occasions of revelation matter. When a verse stops you, the answer is a tafsir, not an interpretation.\n\n**3. One act per verse that asks for one.** The mechanism of change in the tradition is not insight; it is obedience in small things. Choose a verse that names something you can do this week, and do it. This is unglamorous and it is what works.\n\n**4. A community, and a teacher.** Change happens in company. A weekly lesson, a Friday prayer, a study circle: something with a person in it who notices whether you came. This is the condition most often missing in an age of solitary reading on a screen.\n\n## What the tradition says about the pace\n\nThe Quran was revealed over roughly twenty-three years, in portions, in response to events. *\"And those who disbelieve say, 'Why was the Qur'an not revealed to him all at once?' Thus [it is] that We may strengthen thereby your heart. And We have spaced it distinctly\"* (Qur'an 25:32).\n\nThat is a description of how the text was meant to be received: gradually, in pieces, applied as they came. A reader who tries to absorb the whole book in a month is working against the pattern the book itself describes. A page a day, for years, is the pace the revelation set.\n\n## What change looks like, honestly\n\nIt rarely looks like a transformation. It looks like a person who stops losing their temper in one specific situation, who starts praying on time, who tells the truth in a small business matter, who stops saying something cruel about a relative. Over years, those accumulate into a different life.\n\nThe tradition is unsentimental about this. It describes a practice of returning after failure, not a single decisive moment. The people who change through the Quran are the people who keep coming back to it after the weeks when it did nothing.\n\n> **How this is taught here.** Quranic Tafsir works through passages with a teacher who can set a verse in its context and answer the questions it raises. Students read a portion between lessons and bring their list. One to one on Zoom, in English. [See the course](/courses/quranic-tafsir/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "How does the Quran change a person?",
        "a": "Through repeated exposure to a text that gives direction, combined with acting on what it asks. The Quran describes itself as guidance and healing, and both require a reader who is paying attention and a life in which the reading shows up."
      },
      {
        "q": "Why do some people read the Quran and not change?",
        "a": "Usually because the reading is passive, interrupted, or never acted on. The text names the conditions; the common failure is a reading habit with no practice attached and no community around it."
      },
      {
        "q": "How long does it take to feel a change?",
        "a": "The visible changes are usually small and specific, and they show up within months if the reading is daily and something is being acted on. The larger change the tradition describes is a matter of years, and it is measured in habits rather than in feelings."
      },
      {
        "q": "Do I need a teacher to be affected by the Quran?",
        "a": "No, and a teacher makes a large difference. The questions that block a reader are usually about context and about how a verse has been understood, and a teacher answers both in a way that no amount of re-reading does."
      }
    ],
    "courseSlug": "quranic-tafsir",
    "courseTitle": "Quranic Tafsir",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2025-01-15",
    "legacyId": 748,
    "relatedSlugs": [
      "the-quran-light-of-life-and-guide-for-humanity",
      "tafsir-vs-translation",
      "the-miraculous-nature-of-the-qurans-language"
    ]
  },
  {
    "slug": "how-to-read-the-quran-in-arabic",
    "title": "How to Read the Quran in Arabic: A Step-by-Step Path for Adults",
    "category": "Quran Studies",
    "art": "qaida",
    "excerpt": "The four skills behind reading the Quran in Arabic, the order to learn them in, and the checkpoints that show when each stage is finished.",
    "metaTitle": "How to Read the Quran in Arabic: A Step-by-Step Path for Adults",
    "standfirst": "The four skills behind reading the Quran in Arabic, the order to learn them in, and the checkpoints that show when each stage is finished.",
    "keyTakeaways": [
      "Reading the Quran in Arabic is four separate skills learned in order: letter shapes, joined forms, vowel marks, then recitation rules.",
      "An adult starting from zero usually needs three to six months of two or three short lessons a week, with ten minutes of practice on the days between.",
      "Learning through transliteration instead of the Arabic script feels faster for a month and then blocks you for a year.",
      "You can read correctly long before you understand the meaning. Understanding is a second track, and it starts with vocabulary."
    ],
    "body": "Reading the Quran in Arabic is a decoding skill, not a talent, and it has an order. Adults who struggle with it almost always struggle because they started in the middle: they were given a page of the Quran and asked to copy a reciter, before anyone had shown them what the letters do when they join. This is the order that works, what each stage feels like from the inside, and how you know when a stage is finished.\n\nThe first revealed words were a command to read: *\"Recite in the name of your Lord who created — Created man from a clinging substance. Recite, and your Lord is the most Generous — Who taught by the pen — Taught man that which he knew not\"* (Qur'an 96:1–5). The command is to read, and the tool it names is the pen. That is the whole programme in five verses: learn the instrument, then use it.\n\n## Why \"reading the Quran\" is four skills, not one\n\nWhen someone says they want to read the Quran in Arabic, they usually mean one of four different things, and each has its own practice:\n\n1. **Recognising the letters** in their isolated shapes.\n2. **Reading joined script**, where the same letter changes shape depending on where it sits in a word.\n3. **Reading with vowel marks**, so that you produce the right short vowels, the right doubling and the right pauses.\n4. **Reciting with tajweed**, so that each letter comes from the correct place in the mouth and gets its due length.\n\nTrying to do all four at once is why adult beginners stall. A teacher who sequences them will move you faster, not slower, because each stage removes one source of confusion from the next.\n\n## Stage 1: the letters\n\nThe Arabic alphabet has 28 letters, written right to left, with no capital forms. Several letters are produced from parts of the mouth English does not use, and four of them are emphatic: the sound is altered by a quality in the throat and back of the tongue, not by a different letter. A teacher will spend the first sessions on recognition and on the sound of each letter in isolation.\n\nWhat this stage feels like: slow, slightly childish, and repetitive. It is finished when you can look at any of the 28 letters and name it and sound it without counting through the alphabet to find it.\n\n## Stage 2: joined forms\n\nArabic is written in a connected hand. Most letters take a different shape at the start of a word, in the middle, at the end, and standing alone, the same letter, four bodies. Six letters never connect to the letter after them, which is why some words look broken in the middle to a beginner.\n\nThis is the stage where most self-taught learners quietly give up, because the gap between \"I know the letters\" and \"I can read a word\" is wide and nothing in an app closes it. It closes with a teacher reading words aloud while you follow, then you reading the same words back.\n\n## Stage 3: vowel marks\n\nWritten Arabic for adults normally omits short vowels. The Quran never does: it is fully marked, with short vowels above and below the letters, doubling marks, and pause signs. That is good news. The Quran is the most consistently marked Arabic text in existence, which makes it the easiest place to practise reading accurately.\n\nAt this stage you read words, then lines, then a page, slowly, aloud. Speed is not the goal and should not be encouraged. *\"And recite the Qur'an with measured recitation\"* (Qur'an 73:4) is an instruction about pace, not only about beauty.\n\n## Stage 4: tajweed\n\nTajweed is the set of rules for giving each letter its correct articulation and its correct length. It is not decoration added after reading works; it is the difference between reading the word correctly and reading a different word. A teacher introduces it gradually, rule by rule, and corrects it in your own recitation rather than in theory.\n\n## What ten minutes a day looks like\n\nThe students who progress are not the ones with the longest sessions. They are the ones who open the page every day. A workable daily ten minutes:\n\n- Two minutes reading yesterday's lines aloud from memory of the shapes, not from the translation.\n- Five minutes on today's new lines, aloud, slowly, three times.\n- Two minutes on one letter or rule your teacher corrected last session.\n- One minute writing two or three words by hand, because writing fixes the joined forms.\n\n## The checkpoints\n\nYou are ready to leave a stage when you can do this without help:\n\n| Stage | Checkpoint |\n|---|---|\n| Letters | Name and sound any of the 28 letters on sight, in any order |\n| Joined forms | Read a line of unvowelled Arabic text slowly, with the teacher's help on unfamiliar words |\n| Vowel marks | Read a full page of the mushaf aloud at a slow, steady pace, with the teacher correcting fewer than a handful of words |\n| Tajweed | Recite a short surah with correct letter articulation and lengths, unaided |\n\nThe third checkpoint is the one most people mean when they say they can read the Quran, and it is usually reached in three to six months of two or three lessons a week. Children often take longer; adults who already read another script often take less, because they already know how to study.\n\n> **How this is taught here.** Noorani Qaida for Adults is built around exactly this sequence: letters, joined forms, vowel marks, then a first page of the mushaf. Lessons are one to one on Zoom, in English, thirty to sixty minutes, and the teacher reads aloud with you rather than lecturing. You can [see how the course is structured](/courses/noorani-qaida-for-adults/) or [book a free trial class](/book/) and be placed at the right stage.",
    "faq": [
      {
        "q": "Can I learn to read the Quran in Arabic without a teacher?",
        "a": "You can learn the alphabet alone, and apps are good at that. Joined forms and vowel marks are where self-study usually fails, because there is no one to hear you and tell you that you have produced a different letter. Most adults need a teacher for stages two and three, and only briefly: a few months of weekly correction is enough to make the rest self-sustaining."
      },
      {
        "q": "How long does it take?",
        "a": "Three to six months of two or three lessons a week is a realistic range for an adult starting from zero to reading a page of the mushaf slowly with help. Anyone promising a fixed number of weeks is guessing about you. The variable that matters most is daily contact with the page, not lesson length."
      },
      {
        "q": "Do I have to understand Arabic to read the Quran?",
        "a": "No, and it is important not to wait for understanding before you start reading. Reading and comprehension are separate tracks. Reading is a mechanical skill you can acquire in months; comprehension grows over years and starts with vocabulary. The two reinforce each other, but neither blocks the other."
      },
      {
        "q": "Should I learn the letters through transliteration first?",
        "a": "No. Transliteration feels like a shortcut and becomes a ceiling: it cannot represent the emphatic letters, the long vowels or the pause marks, so every word you learned that way has to be relearned. Start with the script."
      }
    ],
    "courseSlug": "noorani-qaida-for-adults",
    "courseTitle": "Noorani Qaida for Adults",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "what-is-tajweed",
      "arabic-alphabet",
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  {
    "slug": "what-is-tajweed",
    "title": "What Is Tajweed? The Rules, the Levels and How It Is Actually Taught",
    "category": "Quran Studies",
    "art": "meaning",
    "excerpt": "What tajweed means, the rules that change how a word sounds, the three speeds of recitation, and how the rules are learned in practice.",
    "metaTitle": "What Is Tajweed? Rules, Levels and How It Is Taught",
    "standfirst": "What tajweed means, the rules that change how a word sounds, the three speeds of recitation, and how the rules are learned in practice.",
    "keyTakeaways": [
      "Tajweed is the set of rules for pronouncing each Arabic letter from its correct articulation point, with its correct qualities and lengths.",
      "It is not elocution or a style of singing: a tajweed error can change one word into another and change a meaning.",
      "The rules are learned in small groups, applied to your own recitation, not memorised as a list before you can read.",
      "The three recognised speeds of recitation are tahqiq (slowest), tadweer (measured) and hadr (fastest); beginners should stay at the slow end."
    ],
    "body": "Tajweed is the science of reciting the Quran correctly: giving every letter its articulation point, its qualities and its due length, and observing the rules that govern how letters behave when they meet. The word itself comes from an Arabic root meaning to make good, to improve, to do a thing well. In practice it is a set of rules with names, and it is learned the way a language is learned: a few rules at a time, applied to your own voice, corrected by someone who can hear you.\n\nIt is worth separating tajweed from two things it is often confused with. It is not a melody. Beautifying the voice is encouraged, but a reciter can have a beautiful voice and make tajweed errors all the way through. And it is not a decoration on top of reading: the rules exist because Arabic words are built from letters that are close together in the mouth, and moving one letter changes the word.\n\n## Why the rules exist at all\n\nArabic has letters that English speakers hear as near-neighbours. ح and ه are both breathy; س and ص differ by a quality rather than by a different sound; ت and ط, ذ and ظ, د and ض are pairs where the second member is emphatic. In a language with this many close pairs, and with vowel length carrying meaning, precision is not pedantry. Lengthen a short vowel or shorten a long one and you have said a different word.\n\nThis is why tajweed teaching starts with the mouth rather than with the page. Before a student learns the rule for how a noon behaves before certain letters, they need to be able to produce a noon.\n\n## The five families of rules\n\nClassical works organise tajweed under a handful of headings. These are the ones a student meets first:\n\n**Articulation points (makharij al-huruf).** Where in the mouth, throat or lips each letter is produced. There are seventeen specific points across five general areas. This is the foundation; everything else assumes it.\n\n**Letter qualities (sifaat al-huruf).** The attributes each letter carries: whether it is voiced or whispered, whether the breath is trapped or flows, whether it is emphatic or light. Qualities are what let you tell two letters apart that share an articulation point.\n\n**Rules of noon and meem.** What happens when a noon with no vowel, or a meem with no vowel, meets another letter: whether the sound is clearly pronounced, merged, converted, or hidden with nasalisation. Nasalisation itself (ghunnah) has a fixed length.\n\n**Rules of elongation (madd).** How long a long vowel is held, counted in units of time, and when it lengthens further because of a following hamza or a pause. Length is the rule most beginners break without noticing.\n\n**Rules of stopping and starting (waqf and ibtida').** Where a reciter may stop, must stop, or should not stop, and how the final word is sounded when you do. This is where meaning is most at risk: stopping in the wrong place can reverse the sense of a verse.\n\n## The three speeds\n\nRecitation is measured in three recognised speeds, and the rules do not change between them, only the tempo:\n\n| Speed | Description | Who it is for |\n|---|---|---|\n| Tahqiq | Slowest, every rule given its full measure | Beginners, and teaching |\n| Tadweer | Measured, moderate pace | Most competent reciters |\n| Hadr | Faster, within the rules | Experienced reciters, long passages |\n\nA beginner should stay at tahqiq for as long as it takes. Speed is the last thing to arrive and the first thing students chase.\n\n## Is learning tajweed obligatory?\n\nThis question is usually answered in two parts. Correct pronunciation of what is required in prayer, beginning with the opening surah, is required of every Muslim who prays, because a change in a letter can change the words being recited. Beyond that, the classical manuals generally describe the science of tajweed as a communal obligation: not every individual must master every rule, but the community must contain people who have.\n\nThe practical consequence for a learner is simple. You do not need to know the names of all the rules to recite correctly. You need to recite correctly, and to know the names of the rules you are already applying, in that order. A teacher who drills terminology before sound has the sequence backwards.\n\n> **How this is taught here.** In Quran Recitation, a student reads aloud to the teacher for most of the lesson and the teacher corrects in the moment: a letter, a length, a place to breathe. Rules are introduced when the student's own recitation raises them, which is why the correction sticks. Lessons are one to one on Zoom, in English. [See how the course works](/courses/quran-recitation/) or [book a free trial](/book/).\n\n## How the rules are actually learned\n\nA workable sequence for an adult, over roughly a year of weekly lessons:\n\n1. **Articulation points and letter qualities**, learned by ear, with the teacher modelling and the student repeating.\n2. **Ghunnah and the noon and meem rules**, once the letters are reliable.\n3. **Madd**, because length is the rule that most changes meaning when it slips.\n4. **Waqf**, learned on short surahs the student already recites, so the rule attaches to a real verse.\n5. **Application**, on longer passages, with the teacher listening for regressions rather than new material.\n\nTwo habits accelerate all of it. Read aloud every day, even for five minutes, because the mouth learns by repetition and not by reading about rules. And record yourself once a week and listen back: most students can hear their own errors before they can correct them, and hearing them is the first half of the work.",
    "faq": [
      {
        "q": "What does tajweed mean in English?",
        "a": "It means \"to make good\" or \"to improve\". As a technical term it is the science of reciting the Quran correctly: pronouncing each letter from its articulation point, with its qualities, its lengths and the rules that apply when letters meet."
      },
      {
        "q": "Can I learn tajweed on my own from videos?",
        "a": "Videos are excellent for hearing the rules and for learning to recognise correct recitation. They cannot hear you. Since tajweed is a skill of the mouth, the correction loop needs a teacher at least until your articulation is stable. Most students then continue self-directed between weekly lessons."
      },
      {
        "q": "Is tajweed the same as a beautiful voice?",
        "a": "No. A beautiful voice is a gift and a virtue in recitation, but it is separate. Tajweed is accuracy. A reciter with a plain voice and accurate tajweed is reciting correctly; a reciter with a beautiful voice and inaccurate letters is not."
      },
      {
        "q": "How long does it take to learn tajweed?",
        "a": "The foundations, meaning reliable articulation and the main rules applied to short surahs, usually take six to twelve months of weekly lessons with daily short practice. Mastery of the full science is a lifetime's study, and the classical scholars of recitation treated it that way."
      }
    ],
    "courseSlug": "quran-recitation",
    "courseTitle": "Quran Recitation",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "makharij-al-huruf",
      "how-to-read-the-quran-in-arabic",
      "how-to-memorize-the-quran"
    ]
  },
  {
    "slug": "makharij-al-huruf",
    "title": "Makharij al-Huruf: The Articulation Points of the Arabic Letters",
    "category": "Quran Studies",
    "art": "meaning",
    "excerpt": "The seventeen articulation points of the Arabic letters, grouped by throat, tongue, lips and nose, with the errors English speakers make most often.",
    "metaTitle": "Makharij al-Huruf: Where Each Arabic Letter Is Pronounced",
    "standfirst": "The seventeen articulation points of the Arabic letters, grouped by throat, tongue, lips and nose, with the errors English speakers make most often.",
    "keyTakeaways": [
      "Makharij al-huruf are the places in the mouth, throat, lips and nose where each Arabic letter is produced.",
      "The classical system groups them into five general areas containing seventeen specific points.",
      "The tongue carries ten of the seventeen, which is why most correction in a lesson concerns the tongue.",
      "English speakers most often collapse pairs of letters that Arabic keeps distinct: ه and ح, ت and ط, س and ص, ذ and ظ."
    ],
    "body": "*Makharij al-huruf* means the articulation points of the letters: the places in the mouth, throat, lips and nasal passage where each Arabic letter is produced. It is the first subject in tajweed, and the one that decides whether everything built on top of it is correct. You cannot apply a rule about how a letter behaves if you are producing the wrong letter in the first place.\n\nThe classical system most students learn divides the articulations into five general areas containing seventeen specific points. This article sets out the seventeen, names the letters at each, and then lists the errors that English speakers make most often, because that is the part a learner can act on today.\n\n## The five general areas\n\n| Area | Arabic | Letters | Points |\n|---|---|---|---|\n| The empty space of the mouth and throat | al-jawf | ا و ي (the long vowels) | 1 |\n| The throat | al-halq | ء ه ع ح غ خ | 3 |\n| The tongue | al-lisan | 18 letters | 10 |\n| The lips | ash-shafatan | ف ب م و | 2 |\n| The nasal passage | al-khayshum | the ghunnah | 1 |\n\nSeventeen points in total. The tongue holds ten of them, which is why a recitation lesson spends most of its corrections there.\n\n## The throat: three points\n\nThe throat is divided from the chest outward:\n\n- **Deepest throat (aqsa al-halq):** ء (hamza) and ه.\n- **Middle of the throat (wasat al-halq):** ع and ح.\n- **Closest to the mouth (adna al-halq):** غ and خ.\n\nThe pair that matters most for English speakers is ه and ح. English *h* is close to ه, produced from the same region but with the throat open. ح is produced lower and with a tightening that English does not use in any word. If your ح sounds like a heavy *h*, you are producing ه.\n\n## The tongue: ten points\n\nRead from the back of the tongue forward:\n\n1. **Deepest tongue with the soft palate:** ق.\n2. **Slightly forward of that, with the hard palate:** ك.\n3. **Middle of the tongue with the middle of the palate:** ج, ش, ي.\n4. **Side of the tongue against the upper molars:** ض, the widest and, for most learners, the hardest letter.\n5. **Tip of the tongue against the gum above the front teeth:** ل.\n6. **Tip of the tongue slightly further in:** ن.\n7. **Tip of the tongue, with a light trill, near the same area:** ر.\n8. **Tip of the tongue against the roots of the upper front teeth:** ت, د, ط.\n9. **Tip of the tongue against the edges of the upper front teeth:** ظ, ذ, ث.\n10. **Tip of the tongue against the ends of the upper front teeth:** ص, س, ز.\n\nPoints 8, 9 and 10 are three different positions a few millimetres apart, each carrying a group of three letters. This is the part of the mouth where beginners lose accuracy, because English *t*, *d*, *th*, *s* and *z* all sit in roughly the same region and are not distinguished by position the way Arabic distinguishes them.\n\n## The lips: two points\n\n- **ف:** the inside of the lower lip against the edges of the upper front teeth.\n- **ب, م, و:** both lips together. م carries nasalisation when it is doubled or has no vowel.\n\n## The nasal passage: one point\n\nThe ghunnah, the nasal resonance held on a doubled ن or م and in the noon and meem rules, is produced through the nose. It has a fixed length: two counts, roughly the time of one short vowel doubled. Learners routinely shorten it, which is a length error rather than a letter error, and just as audible.\n\n## The five errors English speakers make most\n\n| Error | What happens | The fix |\n|---|---|---|\n| ه and ح collapsed | ح sounds like a heavy *h* | Practise ح after a vowel, from the middle of the throat, with the mouth open |\n| ت and ط, د and ض, س and ص, ذ and ظ collapsed | The emphatic letter loses its heaviness | Learn the quality first: the tongue rises at the back even when the letter is a front one |\n| ض produced as a heavy *d* | The side of the tongue is not used | Start from a wide, flat tongue against the molars, not from the tip |\n| ع produced as a glottal stop | ع becomes ء | Start from a narrow, voiced constriction in the middle of the throat |\n| Long vowels cut short | ا و ي held for one count instead of two | Count aloud with the teacher; length is a rule, not a preference |\n\nNone of these is fixed by reading about them. They are fixed by hearing the teacher produce the letter, producing it back, and being told which one you actually said.\n\n> **How this is taught here.** Quran Recitation begins with the mouth: the teacher models each articulation point, listens to you repeat it, and names the correction. Students work through the seventeen points in the order above, then apply them to short surahs they already know. One to one on Zoom, in English, with the lesson built around your voice rather than a lecture. [See the course](/courses/quran-recitation/) or [book a free trial](/book/).\n\n## How to practise at home\n\nFive minutes a day, on one letter at a time, beats an hour on all twenty-eight once a week.\n\n1. Pick the letter you were corrected on last lesson. Only that one.\n2. Say it in isolation ten times, slowly, listening for the quality rather than the sound.\n3. Say it inside a word you know, then inside a verse you know.\n4. Record ten seconds on your phone and listen back.\n5. Bring the recording to the next lesson. A teacher who can hear last week's attempt can fix the specific habit rather than the general area.",
    "faq": [
      {
        "q": "What does makharij al-huruf mean?",
        "a": "It means \"the articulation points of the letters\": the specific places in the throat, tongue, lips and nasal passage where each Arabic letter is produced. It is the first subject in the science of tajweed."
      },
      {
        "q": "How many articulation points are there?",
        "a": "The most widely taught system, following the classical scholars of recitation, gives seventeen specific points across five general areas: one in the empty space of the mouth, three in the throat, ten on the tongue, two at the lips and one in the nasal passage."
      },
      {
        "q": "Why is ض so difficult?",
        "a": "Because it is produced from the side of the tongue against the upper molars, a movement no European language uses for any consonant, and it is emphatic. Learners usually substitute a heavy *d*, which uses the tip of the tongue. The correction is a change of contact point, not more force."
      },
      {
        "q": "Do I need to learn all seventeen before reciting?",
        "a": "No. You need to produce the letters correctly, and the points are the map that gets you there. Most students learn the points as they meet them in words they are already reciting, which is faster and more durable than memorising the list first."
      }
    ],
    "courseSlug": "quran-recitation",
    "courseTitle": "Quran Recitation",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "what-is-tajweed",
      "arabic-alphabet",
      "how-to-read-the-quran-in-arabic"
    ]
  },
  {
    "slug": "how-to-memorize-the-quran",
    "title": "How to Memorize the Quran: A Hifz Plan That Holds",
    "category": "Memorization",
    "art": "quran",
    "excerpt": "The three-part cycle that makes hifz work, how much to take each day, how to revise so it stays, and the mistakes that make people start over.",
    "metaTitle": "How to Memorize the Quran: A Hifz Plan That Holds",
    "standfirst": "The three-part cycle that makes hifz work, how much to take each day, how to revise so it stays, and the mistakes that make people start over.",
    "keyTakeaways": [
      "Memorisation is three daily tasks, not one: new verses, recent verses, and old verses on rotation.",
      "Take less than you think you can. A small portion that survives a month is worth more than a page that is gone in a week.",
      "Memorise from one copy of the mushaf and by page, so the page itself becomes part of the memory.",
      "Never memorise what you cannot yet recite correctly: you will be drilling an error into a habit."
    ],
    "body": "Memorising the Quran, *hifz*, is a skill with a method, and the method is older than any app. It has three parts, done daily: a new portion, a recent portion, and a rotating portion of everything older. Students who fail at hifz almost always fail at one of those three, and usually it is the third, because revision feels like it can wait until tomorrow.\n\nThe Quran describes itself as easy to remember: *\"And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?\"* (Qur'an 54:17). That ease is real, and it is conditional on method. The same verse is a question, and the answer is a decision about how you spend the next twenty minutes.\n\n## The three-part daily cycle\n\nClassical Quran schools divide the daily work into three named portions. The names are worth learning because they keep the three tasks distinct:\n\n| Portion | Arabic | What it is | Typical share of the session |\n|---|---|---|---|\n| New lesson | sabaq | Today's new verses | 40% |\n| Recent revision | sabqi | Everything memorised in the last week or two | 30% |\n| Long-term revision | manzil | Older material, rotated on a fixed schedule | 30% |\n\nThe proportions are a starting point, not a law. What matters is that all three happen. A student who only does *sabaq* will finish a juz and lose it. A student who only revises will never advance.\n\n## How much to take\n\nTake less than you think you can. The reliable measure is not how much you can hold on the first day, but how much is still there after a week without looking.\n\nA workable starting point for an adult beginner is three to five lines a day, which is a quarter to a third of a page of the standard Madinah mushaf. If that survives a week, add a line. If it does not, cut it. Most people who burn out took a page on day one because it felt achievable, and then spent three weeks repairing it.\n\nThe arithmetic is worth seeing plainly: at one page a day, six hundred and four pages is under two years of study, and that assumes no missed days and no revision debt. At three lines a day it is far longer. Both are legitimate. What is not legitimate is a plan that depends on never having a bad week.\n\n## The loop that actually puts a page in memory\n\nFor each new portion, the same five steps, in this order:\n\n1. **Listen.** Have the teacher, or a reciter you trust, read the passage while you follow with your finger. Twice.\n2. **Read it aloud from the page**, slowly, until you can do it without stumbling. This is reading practice, not memorisation, and skipping it is the most common mistake.\n3. **Look, cover, recite.** Read a line, cover it, say it. Then two lines together. Then the whole passage.\n4. **Recite it to the teacher.** Not to yourself. The teacher hears the letter you flattened and the word you invented.\n5. **Recite it in prayer that day.** Nothing fixes a passage like using it. If you lead no one, pray your sunnah with it.\n\nThen the passage moves into *sabqi*, and the following week into the rotation.\n\n## One mushaf, one page, one route\n\nMemorise from a single copy of the mushaf and never change it. The position of the verse on the page, the line above it, the page turn: all of that becomes part of the memory, and it is lost if you switch editions. This is not superstition. It is how visual and spatial memory supports verbal memory.\n\nMemorise by page rather than by counting verses. A page is a unit you can hold in your hand and see in your mind. \"I have memorised forty pages\" is a fact you can check; \"I have memorised two hundred verses\" is not.\n\n## Revision: the part that decides everything\n\nLong-term revision is where hifz is won. Two rules:\n\n**Rotate on a fixed schedule, not on how you feel.** Divide what you have memorised into seven parts and recite one part each day, so that everything comes round once a week. If that is too much, divide into fourteen and go round fortnightly. Write the schedule down.\n\n**Revise aloud, to someone, at least once a week.** Silent revision is a memory test, not a recitation test. Errors in articulation only appear when you say the words.\n\nThe Prophet's description of what awaits the one who memorises is usually quoted for encouragement, and it is worth quoting exactly: *\"It shall be said — meaning to the one who memorized the Qur'an — 'Recite, and rise up, recite (melodiously) as you would recite in the world. For indeed your rank shall be at the last Ayah you recited'\"* (Jami' at-Tirmidhi 2914, graded hasan). The detail in that narration is that the reciting continues. Hifz is not a status you reach; it is a practice you keep.\n\n## What hifz does not do\n\nIt does not replace understanding, and it does not make you a scholar. A hafiz who does not know what the words mean has preserved a text he cannot explain. This is a real and common gap, and the answer is not to delay memorisation until you understand Arabic, but to run the two tracks together: a few words of vocabulary a week, and a tafsir session on the passage you are memorising.\n\nIt also does not survive neglect. Memory of the Quran is described in the tradition as more fugitive than a camel on a tether, and every hafiz discovers this personally. The plan above exists to make neglect visible early, while it is still a week's repair rather than a year's.\n\n> **How this is taught here.** Quran Memorization sets a portion you can actually hold, listens to it every lesson, and keeps the revision rotation honest. The teacher adjusts the daily amount to your week rather than to a target, and corrections are made on your recitation before a passage is allowed into memory. One to one on Zoom, in English. [See the course](/courses/quran-memorization/) or [book a free trial](/book/).\n\n## A first month, concretely\n\n| Week | New portion | Revision | What to expect |\n|---|---|---|---|\n| 1 | 3 lines a day from a surah you know | Repeat each day's portion twice | Feels easy; resist adding more |\n| 2 | 4 lines a day | Last week's portion, daily | First forgetting appears; this is normal |\n| 3 | 4 lines a day | Week 1 on Monday, week 2 on Tuesday, both on Wednesday | The rotation starts to bite |\n| 4 | 5 lines a day, or stay at 4 | Everything so far, in two sittings | Decide the next month's amount from what survived |\n\nIf by the end of week four the week-one material is still solid without looking, the method is working and the amount can grow. If it is not, the amount was too high, and the fix is to cut it, not to try harder.",
    "faq": [
      {
        "q": "How long does it take to memorize the Quran?",
        "a": "At one page a day, roughly two years for the full text, assuming steady revision and few missed days. Most people take longer, and part-time students commonly take four to six years. The honest answer is that the timeline is set by your daily minutes and your revision discipline, not by ability."
      },
      {
        "q": "Should I memorize before I can read Arabic properly?",
        "a": "No. Memorising from a page you cannot read means memorising by ear alone, which is possible but fragile, and it makes you dependent on a recording for the rest of your life. Learn to read first, or run the two in parallel with the same teacher."
      },
      {
        "q": "Can I memorize the Quran on my own?",
        "a": "You can memorise alone, and many people do. What you cannot do alone is hear your own errors. A teacher once a week is enough for most adults, and it converts a year of possible mis-memorisation into a year of correct memorisation."
      },
      {
        "q": "What if I forget what I memorised?",
        "a": "You revise it again, and you adjust the plan that let it slip. Forgetting is not a verdict on your ability; it is information about the size of your daily portion or the state of your rotation. Every hafiz has rebuilt material at some point."
      }
    ],
    "courseSlug": "quran-memorization",
    "courseTitle": "Quran Memorization",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "how-to-read-the-quran-in-arabic",
      "the-benefits-of-memorizing-the-quran",
      "what-is-tajweed"
    ]
  },
  {
    "slug": "quran-classes-for-kids-online",
    "title": "Online Quran Classes for Kids: What to Check Before You Pay",
    "category": "Quran Studies",
    "art": "kids",
    "excerpt": "What to check before enrolling a child in online Quran classes: how to judge the teacher, the lesson, your child’s progress and the price.",
    "metaTitle": "Online Quran Classes for Kids: What to Check Before You Pay",
    "standfirst": "What to check before enrolling a child in online Quran classes: how to judge the teacher, the lesson, your child’s progress and the price.",
    "keyTakeaways": [
      "The trial lesson is the whole decision: you are watching how the teacher handles your child, not how much the teacher knows.",
      "For children under eight, thirty minutes is usually the right length; longer lessons lose more than they add.",
      "Ask who will actually teach your child, and whether that person will still be the teacher in three months.",
      "Ask about recording, camera rules and whether a parent may sit in. Any provider that hesitates on these has not thought about them."
    ],
    "body": "Most parents choosing online Quran classes for a child are comparing price and schedule. Those are the two things that matter least. What decides whether the classes work is the teacher, the lesson length and what happens in the ten minutes after the lesson ends. None of that is visible on a pricing page, which is why the trial lesson carries the whole decision.\n\nThis is a buyer's checklist, not a pitch. It is written so that it works against any provider, including this one.\n\n## The twelve questions\n\nAsk these before you pay. A provider that answers them plainly is a provider that has thought about teaching children rather than about selling lessons.\n\n**About the teacher**\n\n1. Who will teach my child, by name, and what is their qualification in recitation?\n2. Will that same teacher stay with my child, or is the teacher assigned per lesson?\n3. Can I request a female teacher for my daughter, and is that a real option or an aspiration?\n4. Does the teacher speak my child's first language well enough to explain a correction?\n\n**About the lesson**\n\n5. How long is the lesson, and what proportion of it is my child reading aloud?\n6. How many students are in the lesson? One to one, or a group?\n7. What does the teacher do when my child is tired, distracted or reluctant?\n8. What platform is used, and what do we need at home?\n\n**About the arrangement**\n\n9. May I sit in on lessons, or listen, at least at the start?\n10. Are lessons recorded, who holds the recordings, and how long are they kept?\n11. What happens if we miss a lesson, and how much notice is needed to reschedule?\n12. What is the notice period to stop, and is there any annual commitment?\n\nIf a provider cannot answer 9, 10 and 11 in writing, stop there. Those three are about your child's safety and your money, and vagueness in either place is the answer.\n\n## What a good trial lesson looks like\n\nIn a trial lesson you are not assessing the teacher's knowledge. You are watching four things:\n\n- **Does the teacher get your child to speak within the first five minutes?** A lesson that begins with twenty minutes of explanation is a lesson designed for adults.\n- **Does the teacher correct one thing at a time?** Children given five corrections at once retain none of them.\n- **Does the teacher adjust when the child loses attention?** A change of activity, a shorter task, a question rather than a correction.\n- **Does the teacher tell you something specific at the end?** \"He reads well\" is nothing. \"He confuses ح and ه, and we will work on that for two weeks\" is a plan.\n\nAfterwards, ask your child one question: what did you do in the lesson? If the answer is \"I read\", that is a good sign. If the answer is \"I listened\", it is not.\n\n## Lesson length by age\n\n| Age | Lesson length | Sessions a week | What the lesson should contain |\n|---|---|---|---|\n| 4–6 | 20–30 minutes | 2 | Letter sounds, short listening, repetition, games |\n| 7–9 | 30 minutes | 2–3 | Reading from the page, short surahs, one correction per lesson |\n| 10–13 | 30–45 minutes | 2 | Reading with tajweed, memorisation with revision |\n| 14+ | 45 minutes | 1–2 | Recitation, memorisation, meaning and tafsir |\n\nTwo short lessons beat one long one for every age up to about thirteen. A child's attention does not stretch to fill an hour, and a lesson that runs past attention teaches the child that the Quran is the thing that makes them tired.\n\n## What to practise between lessons\n\nThe class is where corrections happen. The progress happens in the days between, and it needs to take under ten minutes:\n\n- **Read the same page aloud, twice**, once with the recording and once without.\n- **One new line memorised**, if the child is memorising.\n- **Nothing else.** A child with three homework tasks will do none of them.\n\nThe parent's job is not to teach. It is to make the ten minutes happen at the same time each day, and to sit nearby without correcting: corrections belong to the teacher, or the child learns to fear reading at home.\n\n## What this looks like here\n\nThe Sheikh Academy teaches children in one-to-one lessons on Zoom, in English, with male and female teachers available. The published plans are built on 30-minute sessions, from one class a week upwards, and there are two free trial lessons rather than one, which is enough to see the teacher on a good day and a difficult one. The academy's [Quran for Kids course](/courses/quran-for-kids/) covers Arabic letters, short surahs and guided repetition, and parents can [see the pricing](/pricing/) before booking. [Book a free trial](/book/) and watch the trial the way this article describes.\n\n## Red flags worth walking away from\n\n- No trial, or a trial that is really a sales call.\n- An annual payment requested before any lesson has happened.\n- No named teacher, or a different teacher every lesson with no handover.\n- No written policy on recordings, missed lessons or cancellation.\n- Promises about how much your child will memorise by a fixed date. Children differ, and a provider that promises outcomes is managing your expectations rather than teaching your child.\n- Pressure on the first call. A good provider will happily let you think for a week.",
    "faq": [
      {
        "q": "How much do online Quran classes for kids usually cost?",
        "a": "Prices vary widely by country, lesson length and whether the lesson is one to one. Expect to pay per month for a set number of lessons rather than per hour, and compare the price per lesson rather than the monthly figure. At The Sheikh Academy, the Starter plan is $16 a month for one 30-minute class a week, which works out at $4.00 a class, and the full table of four plans is on the [pricing page](/pricing/)."
      },
      {
        "q": "How many lessons a week does a child need?",
        "a": "Two is the usual minimum for steady progress and one is enough to hold position without advancing. Three is worth it only if the child is memorising and the daily practice at home is already happening."
      },
      {
        "q": "Is it better for a child to learn with a male or female teacher?",
        "a": "For young children, the better teacher is the one the child is comfortable with, since comfort is what makes a child willing to read aloud and be corrected. Many parents request a female teacher for daughters, and the academy offers both."
      },
      {
        "q": "At what age should a child start?",
        "a": "Most children are ready for short, structured lessons around five or six, and ready for memorisation around seven or eight. Before that, listening, short surahs by ear and letter recognition at home are more useful than formal classes."
      }
    ],
    "courseSlug": "quran-for-kids",
    "courseTitle": "Quran for Kids",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "how-to-read-the-quran-in-arabic",
      "how-to-memorize-the-quran",
      "what-is-tajweed"
    ]
  },
  {
    "slug": "tafsir-vs-translation",
    "title": "Tafsir vs Translation: Why a Translation Is Not the Quran",
    "category": "Quran Studies",
    "art": "meaning",
    "excerpt": "What a translation can and cannot carry, what tafsir adds, and how to use both without mistaking one for the other.",
    "metaTitle": "Tafsir vs Translation: Why a Translation Is Not the Quran",
    "standfirst": "What a translation can and cannot carry, what tafsir adds, and how to use both without mistaking one for the other.",
    "keyTakeaways": [
      "A translation renders one meaning of a verse in another language; the Quran is the Arabic text, and translations are properly called interpretations of meaning.",
      "Tafsir is the science of explaining a verse using the Quran itself, the Prophet's explanations, the Companions, and the Arabic language.",
      "Two translations disagree because translation requires choices, not because one is dishonest.",
      "Read a translation for the sense, and use a tafsir when the verse is doing something a translation cannot show."
    ],
    "body": "A translation puts a verse into another language. Tafsir explains what the verse means. They are different kinds of work, done by different methods, and confusing them is the single most common misunderstanding an English-speaking reader brings to the Quran.\n\nThe confusion is built into the market: books sold as \"The Quran in English\" are, in the classical vocabulary, interpretations of meaning. The Quran is the Arabic revelation. What a translator produces is a serious, useful, human attempt to convey one reading of it in another language, and it should be read as exactly that.\n\n## What translation cannot carry\n\nArabic is a language in which a single root can generate a family of words, in which word order carries emphasis, and in which a pronoun can be ambiguous in a way that a translator must resolve. Every one of those features forces a decision, and every decision narrows the text.\n\nTake the word *taqwa*. It is often translated \"piety\" or \"God-consciousness\" or \"fear of God\", and none of those is wrong. But the root carries the sense of shielding oneself, of placing a barrier between oneself and harm. \"God-consciousness\" gives you the practice; it does not give you the image. The reader who only has the translation gets a correct summary and loses the picture.\n\nMultiply that by every dense word in the text and the scale of the loss becomes clear. The Quran is also rhymed, rhythmic and extraordinarily compressed. A translation can preserve the meaning or the sound, rarely both.\n\nThe Quran describes itself as Arabic in more than one place: *\"Indeed, We have sent it down as an Arabic Qur'an that you might understand\"* (Qur'an 12:2). The verse ties understanding to the language it was sent in. That is not an argument against translation; it is an argument against treating a translation as the end of the road.\n\n## What tafsir does\n\nTafsir is a discipline with tools. A classical tafsir works through a verse using, in roughly this order:\n\n1. **The Quran itself.** A brief verse is often expanded elsewhere, and the best explanation of the Quran is the Quran.\n2. **The Prophet's own explanations.** Where he explained a verse, his explanation settles the meaning.\n3. **The Companions and their successors.** The first generations had context, language and circumstances the reader four centuries later does not.\n4. **The Arabic language.** Grammar, morphology, and the range of meanings a word can carry, including how the Arabs of the time used it.\n5. **Occasions of revelation and abrogation.** Why a verse came down, and whether a ruling was later superseded, both of which change what a verse is doing.\n\nTwo broad methods organise this material. *Tafsir bil-ma'thur* works through transmitted material: Quran, hadith, and the reports of the early generations. *Tafsir bil-ra'y* works through reasoned interpretation grounded in the language and the principles of the discipline. The classical works most often consulted combine both, and the major published tafsirs in English translation are all of this kind.\n\n## Why translations differ\n\n*\"Then do they not reflect upon the Qur'an? If it had been from [any] other than Allah, they would have found within it much contradiction\"* (Qur'an 4:82). The verse invites reflection, and reflection on a translated text runs into the translator's choices immediately.\n\nThree reasons two good translations disagree:\n\n- **Lexical range.** A word with four live senses gets one in English, and different translators pick different ones.\n- **Grammar.** Where Arabic allows two syntactic readings, the translator must choose one and often notes the other.\n- **Theology and convention.** Some translators render a term with a traditional English gloss; others prefer a modern phrasing. Both can be defensible.\n\nThis is why a reader who finds a difficult verse should not simply try another translation until one feels better. That is a way of choosing your own meaning. The right move is to a tafsir, which will tell you what the options are and why the scholars preferred one.\n\n## A practical way to read both\n\nFor an English-speaking reader who wants to be serious without becoming a specialist:\n\n- **Read a translation daily, in a fixed amount, for the sense.** One of the widely respected English translations, read in order, over a year.\n- **Keep one tafsir for the verses that stop you.** Not the whole Quran at once. When a verse raises a question, read the tafsir on that verse and no more.\n- **Note the questions in a list.** A list of forty questions built over a year is a curriculum, and it is a much better use of a teacher's time than a general request to \"explain the Quran\".\n- **Read the same surah in two translations once.** Not to decide which is right, but to see where the choices are.\n- **Learn enough Arabic to see the shape of a verse.** Vocabulary first: the words that recur. Grammar later, and only if it interests you.\n\n## Where understanding is really built\n\nA translation gives you the argument of a passage. Tafsir gives you the passage's context and its options. Neither replaces a teacher who can hear your questions, because most of what blocks a reader is not a word but a category: what a verse is for, who it addresses, and how it sits with the rest of the book.\n\n> **How this is taught here.** Quranic Tafsir works through passages rather than through a list of verses: the teacher reads the Arabic, gives the translation, sets out how the classical works treated it, and then answers the student's questions. Students bring their own list. One to one on Zoom, in English. [See the course](/courses/quranic-tafsir/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "Is reading a translation of the Quran the same as reading the Quran?",
        "a": "No. Reading a translation gives you a rendering of the meaning in your language, and it earns the reward of engaging with the text, but the Quran is the Arabic revelation. Scholars describe translations as interpretations of meaning for exactly this reason."
      },
      {
        "q": "Which English translation should I use?",
        "a": "Use one of the widely respected scholarly translations and stay with it long enough to learn its conventions. Reading five translations in a month teaches you about translators; reading one for a year teaches you the Quran."
      },
      {
        "q": "Do I need Arabic to benefit from tafsir?",
        "a": "No. Good tafsirs in English explain the Arabic where it matters, and most of what a tafsir adds is context, occasion of revelation, and the range of meanings, none of which requires you to read Arabic. Arabic deepens it, and it is worth learning, but it is not a prerequisite."
      },
      {
        "q": "What is the difference between tafsir and translation in one sentence?",
        "a": "A translation tells you what the verse says in your language; a tafsir tells you what it means, how it has been understood, and what the reader needs to know to read it correctly."
      }
    ],
    "courseSlug": "quranic-tafsir",
    "courseTitle": "Quranic Tafsir",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "the-quran-light-of-life-and-guide-for-humanity",
      "the-role-of-arabic-in-understanding-islam",
      "quranic-arabic-vs-modern-standard-arabic"
    ]
  },
  {
    "slug": "arabic-alphabet",
    "title": "The Arabic Alphabet: Letters, Forms and How to Practise Them",
    "category": "Arabic Language",
    "art": "qaida",
    "excerpt": "All 28 Arabic letters with their sounds, the four forms each letter takes, the six letters that never join, and a practice order that works for adults.",
    "metaTitle": "The Arabic Alphabet: Letters, Forms and How to Practise Them",
    "standfirst": "All 28 Arabic letters with their sounds, the four forms each letter takes, the six letters that never join, and a practice order that works for adults.",
    "keyTakeaways": [
      "Arabic has 28 letters, written right to left, with no capital forms and no separate printed and handwritten alphabets.",
      "Most letters change shape depending on whether they sit alone, at the start, in the middle or at the end of a word.",
      "Six letters never connect to the letter after them, which is why some words appear to break in the middle.",
      "Learn the letters in the order of the mouth, not the order of the alphabet, if you want the sounds to be accurate from the start."
    ],
    "body": "The Arabic alphabet has 28 letters. It is written right to left, it has no capital forms, and it is written in a joined hand: the same letter looks different depending on where it sits in a word. That last feature is what makes Arabic feel harder than it is, and it is a small problem with a straightforward solution.\n\nThis page is a reference you can work from. Below: the letters and their sounds, the four forms, the six letters that never join, the marks that carry the vowels, and an order of study that gets an adult reading words in weeks rather than months.\n\n## The 28 letters\n\n| # | Letter | Name | Sound |\n|---|---|---|---|\n| 1 | ا | alif | long *a*, as in *father* |\n| 2 | ب | ba | *b* |\n| 3 | ت | ta | *t*, dental, tongue at the teeth |\n| 4 | ث | tha | *th* as in *think* |\n| 5 | ج | jim | *j* as in *jam* |\n| 6 | ح | ha | a breathy *h* from the middle of the throat |\n| 7 | خ | kha | *kh*, as in Scottish *loch* |\n| 8 | د | dal | *d*, dental |\n| 9 | ذ | dhal | *th* as in *this* |\n| 10 | ر | ra | lightly trilled *r* |\n| 11 | ز | zay | *z* |\n| 12 | س | sin | *s* |\n| 13 | ش | shin | *sh* |\n| 14 | ص | sad | emphatic *s*, tongue raised at the back |\n| 15 | ض | dad | emphatic *d* from the side of the tongue |\n| 16 | ط | ta | emphatic *t* |\n| 17 | ظ | dha | emphatic *th* as in *this* |\n| 18 | ع | ayn | a voiced constriction in the middle of the throat |\n| 19 | غ | ghayn | *gh*, like a French *r* |\n| 20 | ف | fa | *f* |\n| 21 | ق | qaf | *q*, deeper than *k*, from the back of the tongue |\n| 22 | ك | kaf | *k* |\n| 23 | ل | lam | *l* |\n| 24 | م | mim | *m* |\n| 25 | ن | nun | *n* |\n| 26 | ه | ha | *h* |\n| 27 | و | waw | *w*, and the long *u* vowel |\n| 28 | ي | ya | *y*, and the long *i* vowel |\n\nHamza (ء) is a glottal stop, the sound in the middle of the English *uh-oh*. It is sometimes counted as a twenty-ninth letter and sometimes treated with alif. Either way, it is a sound you must be able to produce, and English speakers already produce it without noticing.\n\nFour letters in that table are emphatic: ص, ض, ط, ظ. They are not different sounds from س, د, ت, ذ so much as the same sounds with the back of the tongue raised and the mouth fuller. If you flatten them, you are saying a different letter.\n\n## The four forms\n\nMost Arabic letters take four shapes:\n\n| Position | Example with ب | Note |\n|---|---|---|\n| Isolated | ب | The letter alone |\n| Initial | بـ | Joined to the letter after it |\n| Medial | ـبـ | Joined on both sides |\n| Final | ـب | Joined to the letter before it |\n\nThe letter is the same; the body changes to make the join. Reading Arabic is largely the skill of recognising one letter across its four bodies, which is why a learner who knows the alphabet still cannot read a word for the first few weeks.\n\n## The six letters that never join\n\nا د ذ ر ز و never connect to the letter that follows them. They connect to the letter before them, and then the word breaks. This is why Arabic words sometimes look like two or three separate pieces. They are not separate words; they are one word with non-joining letters inside it.\n\nThis single rule explains most of the confusion beginners feel when they first see real text. Learn the six early, and words stop looking broken.\n\n## The marks that carry the vowels\n\nArabic writing for adults normally leaves the short vowels out. The Quran and children's books write them in. The marks sit above or below the letter:\n\n- **Fatha**, a small diagonal stroke above: short *a*.\n- **Kasra**, a small stroke below: short *i*.\n- **Damma**, a small curl above: short *u*.\n- **Sukun**, a small circle above: no vowel at all.\n- **Shadda**, a doubled mark above: the letter is doubled.\n- **Tanwin**, a doubled vowel mark at the end of a word: an *n* sound follows the vowel.\n\nTwo letters also carry grammatical work: **ta marbuta** (ة), which appears at the end of many feminine nouns, and **alif maqsura** (ى), which looks like a dotless ya and behaves as a long *a*.\n\n## An order of study that works\n\nThe alphabet order above is for reference. For learning, use the order of difficulty and frequency:\n\n1. **The six non-joining letters first** (ا د ذ ر ز و). They are easy to write and they teach the joining rule immediately.\n2. **The letters that look alike in groups**: ب ت ث, ج ح خ, د ذ, ر ز, س ش, ص ض, ط ظ, ع غ, ف ق. Learning them in families trains the dots, which is how Arabic distinguishes them.\n3. **The four emphatics last**, with a teacher, because they need a mouth position that has to be heard.\n4. **Write as you learn.** Two or three words by hand each session. Writing fixes the joined forms faster than reading does, because your hand has to make the join.\n\n> **How this is taught here.** Arabic for Beginners starts with the alphabet, the four forms and the joining rule, then moves to reading and writing simple sentences. Lessons are one to one on Zoom, in English, and the teacher corrects pronunciation from the first session rather than after the alphabet is finished. [See the course](/courses/arabic-for-beginners/) or [book a free trial](/book/).\n\n## Four weeks to reading words\n\nA realistic plan for fifteen minutes a day:\n\n| Week | Focus | Goal |\n|---|---|---|\n| 1 | The six non-joining letters, plus ب ت ث ن | Write and name them; read two-letter combinations |\n| 2 | ج ح خ د ذ ر ز س ش | Read three-letter words with vowels |\n| 3 | ص ض ط ظ ع غ ف ق | Produce the emphatics and the throat letters with a teacher |\n| 4 | ك ل م ن ه و ي, plus the vowel marks | Read a line of fully vowelled text slowly |\n\nThe goal of week four is not speed. It is accuracy on a single line, which is the foundation everything else is built on.",
    "faq": [
      {
        "q": "How many letters are in the Arabic alphabet?",
        "a": "Twenty-eight, plus hamza, which is sometimes counted separately as a twenty-ninth letter. The letters are written right to left in a joined hand, and most of them take four different forms depending on their position in a word."
      },
      {
        "q": "Is Arabic read right to left?",
        "a": "Yes. Words and lines run right to left, while numbers run left to right, which is the one exception that trips up beginners writing dates and page numbers."
      },
      {
        "q": "How long does it take to learn the Arabic alphabet?",
        "a": "Recognition of all 28 letters usually takes two to four weeks of short daily practice. Reading words takes longer, because the joined forms and the vowel marks have to become automatic. Most adults read a fully vowelled line within six to eight weeks."
      },
      {
        "q": "Can I learn the Arabic alphabet without a teacher?",
        "a": "Yes, for recognition and writing. The sounds are where a teacher matters: four emphatic letters and several throat letters do not exist in English, and a recording cannot tell you that you have produced the wrong one."
      }
    ],
    "courseSlug": "arabic-for-beginners",
    "courseTitle": "Arabic for Beginners",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "how-to-read-the-quran-in-arabic",
      "arabic-verb-patterns",
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  {
    "slug": "quranic-arabic-vs-modern-standard-arabic",
    "title": "Quranic Arabic vs Modern Standard Arabic: What Is the Difference?",
    "category": "Arabic Language",
    "art": "arabic",
    "excerpt": "How Quranic Arabic differs from Modern Standard Arabic, where the two overlap, and which one to learn first depending on what you want to do.",
    "metaTitle": "Quranic Arabic vs Modern Standard Arabic: The Difference",
    "standfirst": "How Quranic Arabic differs from Modern Standard Arabic, where the two overlap, and which one to learn first depending on what you want to do.",
    "keyTakeaways": [
      "Modern Standard Arabic is the descendant and modern simplification of the classical register the Quran was revealed in; the two share most of their grammar and vocabulary.",
      "The differences that matter to a learner are concentrated in high-frequency Quranic words and a handful of constructions, not spread evenly across the language.",
      "If your purpose is worship and understanding the Quran, learn Quranic Arabic first. If your purpose is work, media or travel, learn Modern Standard Arabic first.",
      "Learning one does not waste the other: the vocabulary and grammar transfer in both directions."
    ],
    "body": "Modern Standard Arabic is the Arabic of news broadcasts, newspapers, modern books and formal speech. Quranic Arabic, more precisely Classical Arabic, is the register of the Quran and of the pre-modern scholarly tradition. They are not two languages. They are two registers of one language, separated by fourteen centuries of use, and they overlap far more than they differ.\n\nThe practical question for a learner is not \"which is harder\" but \"which do I need first\". The answer depends entirely on why you are learning, and getting it wrong costs months.\n\n## What the two have in common\n\nMost of what you will study is shared:\n\n- **The same script**, with the same letters, forms and joining rules.\n- **The same core grammar**: the case system, the verb conjugations, the patterns that build nouns from roots.\n- **The same roots.** The three-letter root system that generates most Arabic vocabulary is identical.\n- **The same written conventions** in formal text, including the general absence of short vowels outside the Quran and children's books.\n\nA student who has studied one can read the other, with a dictionary and patience. This is why the two are described as registers rather than as separate languages.\n\n## Where they differ\n\n**Vocabulary.** This is the largest practical difference. Modern Standard Arabic has absorbed and coined words for everything that did not exist in the seventh century: institutions, technology, politics, administration. The Quran uses a vocabulary rooted in its own world, with words that carry a specific religious and poetic weight. A student who knows how to discuss a news report will still open the Quran and meet words they have never seen.\n\n**Idiom and construction.** Classical Arabic uses constructions that Modern Standard Arabic has largely dropped or simplified: particular ways of emphasising, of swearing an oath, of opening a conditional, of addressing a group. These appear often enough in the Quran that a Modern Standard Arabic student meets them as obstacles.\n\n**Orthography.** The Quran is written with a fully vowelled, precisely standardised orthography, including marks that ordinary Arabic text does not use. That makes the Quran easier to read aloud accurately than a newspaper, and harder to skim.\n\n**Register and reference.** Classical Arabic carries a literary and religious tradition; Modern Standard Arabic carries a journalistic and administrative one. The same sentence can be grammatical in both and read as archaic in one.\n\n## How much overlap there really is\n\nFor a learner, the overlap is high and the differences are concentrated. Most of the words you will meet most often in the Quran belong to a core vocabulary that any educated Arabic speaker recognises, and the grammar of both registers is taught from the same base.\n\nThe consequence is practical and encouraging: a few hundred high-frequency Quranic words carry a large share of the text, and learning them is a bounded project rather than a lifetime's work. This is why Quranic Arabic is usually taught as a vocabulary-led course: the words first, in order of frequency, with the grammar introduced as the words require it.\n\n## Which one should you learn first\n\n| Your purpose | Learn first | Why |\n|---|---|---|\n| Understanding what you recite in prayer | Quranic Arabic | The vocabulary and constructions of the Quran are the target |\n| Reading tafsir and classical scholarship | Quranic Arabic | The tradition is written in the classical register |\n| Living or working in an Arab country | Modern Standard Arabic, then a dialect | MSA is the formal written standard; the street is a dialect |\n| News, media, modern books | Modern Standard Arabic | The modern vocabulary lives here |\n| Islamic studies at an institute | Quranic Arabic, then MSA | Classical first, because the sources are classical |\n\nIf you are reading this because you want to understand the Quran, the order is not close. Learn the Quranic register first, because it is the one your goal is written in, and the Modern Standard vocabulary you add later will attach to a foundation that is already in the right place.\n\n## A realistic route into Quranic Arabic\n\n1. **Reading, first.** You cannot study a text you cannot read. If you cannot yet read a fully vowelled page, that comes first.\n2. **The high-frequency vocabulary.** Learn words in the order they appear in the text, not alphabetically. A teacher's list beats a dictionary.\n3. **The three-case system and the verb.** Enough grammar to see why a word ends the way it does.\n4. **The constructions that recur.** Oaths, conditionals, emphasis, and the particles that shape meaning.\n5. **Read with a teacher, aloud, with translation.** Every session. Vocabulary learned in isolation evaporates; vocabulary met in a verse stays.\n\n> **How this is taught here.** Quranic Arabic is built around the surahs a student already recites, so the vocabulary is attached to words they hear every day in prayer. Grammar is introduced when a verse needs it, not in a separate sequence. One to one on Zoom, in English. [See the course](/courses/quranic-arabic/) or [book a free trial](/book/).\n\n## A note on dialects\n\nNeither register is what people speak at home. Spoken Arabic is a family of dialects, and a student who learns Modern Standard Arabic and then lands in Cairo or Casablanca will find the street harder than the page. This matters for travel and work, not for the Quran, and it is the reason a general \"learn Arabic\" plan should start with a clear purpose rather than with a course title.",
    "faq": [
      {
        "q": "Is the Arabic of the Quran the same as Modern Standard Arabic?",
        "a": "No, but they are close relatives. Modern Standard Arabic is a modern descendant and simplification of the classical register. They share the script, the core grammar and most roots; they differ most in vocabulary and in a set of classical constructions that Modern Standard Arabic has dropped."
      },
      {
        "q": "Can I understand the Quran if I learn Modern Standard Arabic?",
        "a": "You will recognise a great deal and still miss a great deal. Modern Standard Arabic gives you the grammar and a large part of the vocabulary, but the Quran's high-frequency words and classical constructions need specific study. Most students who start with Modern Standard Arabic find they must go back and learn the Quranic core anyway."
      },
      {
        "q": "Which is harder?",
        "a": "Classical Arabic is usually considered harder to produce and easier to read, because the Quran is fully vowelled and its vocabulary is finite. Modern Standard Arabic is easier to produce and broader in vocabulary, because it keeps growing."
      },
      {
        "q": "How long does it take to learn Quranic Arabic?",
        "a": "Reading the Quran with a translation and understanding the grammar of a verse is usually a one to two year project at two lessons a week. Understanding without a translation, at the level of a careful non-specialist, takes longer. Anyone selling fluency in three months is selling something else."
      }
    ],
    "courseSlug": "quranic-arabic",
    "courseTitle": "Quranic Arabic",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "arabic-verb-patterns",
      "the-role-of-arabic-in-understanding-islam",
      "tafsir-vs-translation"
    ]
  },
  {
    "slug": "arabic-verb-patterns",
    "title": "Arabic Verb Patterns: How the Root System Actually Works",
    "category": "Arabic Language",
    "art": "arabic",
    "excerpt": "How three-letter roots generate families of Arabic verbs, the ten common verb forms and what each one does to the meaning, with a worked example.",
    "metaTitle": "Arabic Verb Patterns: How the Root System Works",
    "standfirst": "How three-letter roots generate families of Arabic verbs, the ten common verb forms and what each one does to the meaning, with a worked example.",
    "keyTakeaways": [
      "Most Arabic words are built from a three-letter root, and the pattern wrapped around the root carries the grammatical meaning.",
      "The ten common verb forms each add a predictable shade: intensifying, causing, seeking, reciprocating, or turning the verb back on the subject.",
      "Learn roots and patterns, not word lists. One root with ten patterns is ten verbs from one piece of knowledge.",
      "Not every root uses every pattern, and the meaning of a pattern can be idiomatic: a dictionary still decides."
    ],
    "body": "Arabic builds words from roots. A root is usually three consonants carrying a core meaning, and a pattern is the mould poured around it. Put a root into a pattern and you get a specific word with a specific job. This is the single most efficient idea in Arabic, and it is what turns vocabulary from a memorisation project into a system.\n\nEnglish does something similar in a smaller way: *write*, *writer*, *writing*, *rewrite*. Arabic does it systematically, across ten common verb patterns, each of which adds a predictable shade of meaning to the root.\n\n## The root, the pattern, the word\n\nTake the root ك-ت-ب, whose core sense is writing:\n\n- كِتاب *kitab*, book\n- كاتِب *katib*, writer\n- مَكْتَب *maktab*, office, desk\n- كَتَبَ *kataba*, he wrote\n\nFour words, one root, four patterns. A student who knows the root and the patterns does not need to memorise the other three words; they can be recognised on sight.\n\n## The ten common verb forms\n\nThe forms are conventionally numbered, and the numbering is a teaching convention rather than a sacred order. What matters is what each form does.\n\n| Form | Pattern | Typical effect | From ك-ت-ب |\n|---|---|---|---|\n| I | فَعَلَ | The base verb | كتب, he wrote |\n| II | فَعَّلَ | Intensifies, or makes someone/something do it | كتّب, he dictated, made write |\n| III | فاعَلَ | Directed at someone; often reciprocal | كاتب, he corresponded with |\n| IV | أَفْعَلَ | Causes the action; brings into being | أكتب, he made write (rare with this root) |\n| V | تَفَعَّلَ | The subject does form II to itself | تكتّب, rare with this root |\n| VI | تَفاعَلَ | Mutual, between two parties | تكاتب, they corresponded with each other |\n| VII | اِنْفَعَلَ | The subject undergoes the action | انكتب, it was written, it registered |\n| VIII | اِفْتَعَلَ | The subject does it for itself | اكتتب, he copied, transcribed |\n| IX | اِفْعَلَّ | Almost only for colours and defects | (not used with this root) |\n| X | اِسْتَفْعَلَ | Seeks or requests the action | استكتب, he asked someone to write |\n\nTwo things to notice. First, the pattern is visible: form II doubles the middle letter, form III inserts a long *a*, form IV adds a hamza at the front, forms V and VI add *ta-*, form VII adds *in-*, form VIII adds *-ta-* after the first root letter, form X adds *ista-*. Second, the \"typical effect\" column is a guide, not a rule. Arabic patterns drift, and some verbs in a form do not carry the expected shade. This is why the dictionary, not the table, is the final authority on a specific verb.\n\n## Why the patterns matter for the Quran\n\nThe Quran uses these patterns constantly, and the pattern is often the difference between two verses that look similar in translation. A verb in form II is doing something more forceful than the same root in form I; a form X verb is usually about seeking or asking. When a translator renders both as the same English verb, the pattern's contribution disappears.\n\nFor a student, the payoff is direct: recognising the pattern tells you the direction of the action, who is doing it to whom, and whether it is being sought or caused. That is a great deal of meaning from a shape.\n\n## The verb's other moving parts\n\nBeyond the ten forms, a verb carries its tense and its subject in its own letters:\n\n- **Perfect** (completed action) and **imperfect** (ongoing or future) are two different sets of endings and prefixes.\n- **Person, gender and number** are marked on the verb, so Arabic often needs no pronoun: كتب \"he wrote\", كتبت \"she wrote\" or \"I wrote\", depending on the vowel marks.\n- **The root's weak letters.** Roots containing و or ي behave irregularly in some forms, which is why some verbs look nothing like their root in the dictionary. This is the part students find hardest, and it is a finite list of patterns rather than chaos.\n\n## How to study this without drowning\n\n1. **Learn one root a week, across its forms.** Not ten unrelated words. One root, and the words it makes.\n2. **Learn the form numbers as labels, not as knowledge.** You need to recognise form II on sight; you do not need to recite the ten patterns in order.\n3. **Read a verse a day and identify the pattern of one verb.** Five minutes. This is what converts the table into reading skill.\n4. **Use a dictionary that shows the root.** Arabic dictionaries are organised by root, and a dictionary organised by headword will hide the system from you.\n5. **Keep a personal root list.** Every root you meet, with one word from each form you have seen. After a year it is your own lexicon, and it is the most useful document you will own.\n\n> **How this is taught here.** Arabic Grammar teaches the root and pattern system by working through verses: the student identifies the root, names the pattern, and says what the pattern is doing to the meaning. Grammar is the tool, the verse is the exercise. One to one on Zoom, in English. [See the course](/courses/arabic-grammar/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "How many verb forms are there in Arabic?",
        "a": "Ten are commonly taught, numbered I to X. Classical grammarians describe more, and some forms are rare or restricted, such as form IX, which is almost confined to colours and defects. For reading the Quran, the ten common forms cover nearly everything you will meet."
      },
      {
        "q": "Do I have to memorise all ten forms?",
        "a": "No. You need to recognise them and know the general direction each one adds. The specific meaning of a verb in a specific form is a dictionary question, and any serious student checks rather than assumes."
      },
      {
        "q": "What is a root in Arabic?",
        "a": "A root is the set of usually three consonants that carries a word's core meaning. Patterns built around the root produce nouns, verbs, adjectives and participles that are all related to that core."
      },
      {
        "q": "Is Arabic grammar necessary to read the Quran?",
        "a": "For reading aloud, no. For understanding, eventually yes: the case endings and the verb patterns carry meaning that a translation flattens. Most students start with vocabulary and add grammar as their reading raises questions."
      }
    ],
    "courseSlug": "arabic-grammar",
    "courseTitle": "Arabic Grammar",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "quranic-arabic-vs-modern-standard-arabic",
      "arabic-alphabet",
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  {
    "slug": "how-to-speak-arabic",
    "title": "How to Speak Arabic: A Practice Plan for Adult Learners",
    "category": "Arabic Language",
    "art": "conversation",
    "excerpt": "Why years of study produce readers who cannot speak, the phrase bank that fixes it, and a daily ten-minute drill that builds real conversation.",
    "metaTitle": "How to Speak Arabic: A Practice Plan for Adult Learners",
    "standfirst": "Why years of study produce readers who cannot speak, the phrase bank that fixes it, and a daily ten-minute drill that builds real conversation.",
    "keyTakeaways": [
      "Speaking is a separate skill from reading and grammar, and it improves only when you produce sentences aloud under correction.",
      "Build a phrase bank by function, not by topic: greeting, asking, describing, narrating, and asking for a repeat.",
      "Learn to talk around a missing word. Circumlocution keeps a conversation alive; silence ends it.",
      "Two short lessons a week with a teacher who makes you speak, plus ten minutes daily aloud, moves faster than any app."
    ],
    "body": "Most adults who study Arabic for a year can read a page and cannot hold a five-minute conversation. This is not a failure of intelligence or memory. It is a failure of practice design: reading and grammar are receptive skills, and speaking is a productive one. They are learned by different activities, and most courses spend almost all their time on the receptive half.\n\nThe gap is fixable, and the fix is not more vocabulary. It is a daily habit of producing sentences aloud, with someone correcting you, built around the phrases a conversation actually needs.\n\n## Why study does not produce speech\n\nThree reasons, and all three are structural:\n\n1. **Recognition is easier than recall.** You can understand a word you cannot produce. Reading trains recognition; speaking requires recall at speed.\n2. **Grammar study teaches you to analyse, not to answer.** Knowing why a verb is in a particular form does not help you produce it in the second it takes to reply.\n3. **Mistakes are invisible alone.** Speaking is the one skill where your errors are audible, and therefore correctable, only in front of another person.\n\nThe Arabic language is also a meeting point of peoples, which is the point of learning it: *\"O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another\"* (Qur'an 49:13). Knowing one another is the purpose the verse names, and it happens in speech.\n\n## Build a phrase bank by function\n\nA topic-based list (\"at the market\", \"at the airport\") is the wrong unit. Conversations are built from functions, and the same eight functions cover most of what a learner needs:\n\n| Function | What it does | Examples to learn first |\n|---|---|---|\n| Greeting and parting | Opens and closes any exchange | Peace be upon you; good morning; how are you; see you later |\n| Introducing | Says who you are and why you are talking | My name is…; I am from…; I am learning Arabic |\n| Asking | Gets information | What is this? Where is…? How much? When? |\n| Describing | Says what a thing is like | It is big; it is near; I am tired; the food is good |\n| Narrating | Says what happened | Yesterday I went; I want to; I have to |\n| Requesting help | Keeps you moving | Speak slowly, please; what does this mean? |\n| Repairing | Rescues a broken exchange | I do not understand; repeat please; how do you say…? |\n| Opinion and feeling | Makes you a participant, not a tourist | I think; I like; I do not like; better |\n\nLearn three phrases per function before moving to a fourth function. Twelve phrases spoken fluently are worth more than a hundred recognised.\n\n## The daily ten minutes\n\nThis drill is the core of the plan. Do it aloud, every day, and do not skip the recording.\n\n1. **Two minutes: read your phrase bank aloud** from the page, then again with the page face down.\n2. **Four minutes: describe your day in five sentences.** Use only words you already have. If you need a word you do not have, talk around it.\n3. **Two minutes: answer three questions you write for yourself** the night before (\"What did you eat? Where did you go? Who did you see?\"), out loud, in full sentences.\n4. **Two minutes: record, then listen.** Note one thing you would say differently.\n\nThe recording is the part people drop and the part that works. You cannot hear your own errors while you are producing them; you can hear them thirty seconds later.\n\n## Circumlocution: the skill nobody teaches\n\nWhen you do not know a word, you have three options: stop, switch to English, or describe it. The third option is the one that makes a conversation possible.\n\n- Not *refrigerator* → \"the cold box in the kitchen\".\n- Not *dentist* → \"the doctor of the teeth\".\n- Not *airport* → \"the place of the planes\".\n\nThis feels clumsy and it is exactly what fluent non-native speakers do. Practise it deliberately: take ten nouns a week, look them up, then describe each one in Arabic without using the word. It builds vocabulary, grammar and nerve at the same time.\n\n## What the teacher is for\n\nIn a conversation lesson, the teacher's job is not to explain. It is to make you talk, keep you talking, and correct afterwards rather than during. A lesson that is mostly the teacher speaking is a lecture, and you can get that from a video.\n\nWhat to ask a teacher to do:\n\n- **Ask you questions you have to answer in full sentences.** Not yes/no.\n- **Let you finish.** Correction mid-sentence destroys fluency; correction after the sentence builds it.\n- **Write down your five errors and go through them at the end.** This gives you a list to practise for the week.\n- **Speak at a natural speed for part of the lesson.** Slow speech is a teaching aid, not the target.\n- **Push you one level above where you are comfortable.** Comfortable lessons stop producing progress after the first few months.\n\n> **How this is taught here.** Conversational Arabic is built around speaking: introductions, questions, and telling a story in everyday Arabic, with the teacher talking with you rather than at you. Lessons are one to one on Zoom, in English, and the teacher keeps a running list of your recurring errors so the same correction is not made twice. [See the course](/courses/conversational-arabic/) or [book a free trial](/book/).\n\n## Which Arabic to speak\n\nIf your goal is conversation with family, friends or colleagues, learn the dialect they speak, and use Modern Standard Arabic as the formal register you read and write in. If your goal is to speak to Arabic speakers generally, Modern Standard Arabic is the common ground, and most educated speakers can move towards it. Starting with Modern Standard Arabic is not wasted in either case, because the grammar and most of the vocabulary carry over. [The comparison with Quranic Arabic is set out here](/quranic-arabic-vs-modern-standard-arabic/).\n\n## What progress actually looks like\n\n| Month | Realistic ability |\n|---|---|\n| 1–2 | Greetings, introductions, numbers, simple questions; understands slow speech |\n| 3–4 | Handles a shop, a taxi, a simple directions exchange; can describe and ask |\n| 6 | Holds a ten-minute conversation on familiar topics with patience from the other person |\n| 12 | Narrates past events, gives opinions, follows a normal-speed conversation on familiar ground |\n\nThe variable that decides which row you land in is not talent. It is how many minutes a day you spend with your mouth moving in Arabic.",
    "faq": [
      {
        "q": "Can I learn to speak Arabic on my own?",
        "a": "You can build a great deal alone: phrase banks, shadowing recordings, describing your day aloud. What you cannot do alone is hear your errors or be pushed past what is comfortable. Most learners need a teacher for one or two sessions a week, and self-study for the days between."
      },
      {
        "q": "Should I learn Modern Standard Arabic or a dialect to speak?",
        "a": "Learn the register of the people you actually want to talk to. For family or a specific country, learn that dialect. For general use across the Arabic-speaking world, Modern Standard Arabic is the shared formal register, and it is the safer first investment."
      },
      {
        "q": "How long does it take to speak Arabic fluently?",
        "a": "Holding a simple conversation usually takes three to six months of regular lessons and daily practice. Comfortable fluency on everyday topics is typically a one to two year project, and it depends far more on hours of speaking than on hours of study."
      },
      {
        "q": "Is Arabic hard to speak?",
        "a": "The sounds take work: several letters do not exist in English, and the emphatic consonants need a mouth position you have never used. The grammar is regular and the pattern system rewards you quickly. Most learners find speaking harder than reading for the first six months, and easier than reading after a year."
      }
    ],
    "courseSlug": "conversational-arabic",
    "courseTitle": "Conversational Arabic",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "quranic-arabic-vs-modern-standard-arabic",
      "arabic-verb-patterns",
      "arabic-alphabet"
    ]
  },
  {
    "slug": "arabic-calligraphy-for-beginners",
    "title": "Arabic Calligraphy for Beginners: Scripts, Tools and First Strokes",
    "category": "Arabic Language",
    "art": "arabic",
    "excerpt": "The six major Arabic scripts, the four tools you actually need, and the first exercises that teach proportion rather than decoration.",
    "metaTitle": "Arabic Calligraphy for Beginners: Scripts, Tools, First Strokes",
    "standfirst": "The six major Arabic scripts, the four tools you actually need, and the first exercises that teach proportion rather than decoration.",
    "keyTakeaways": [
      "Arabic calligraphy is a discipline of proportion, measured in dots, not a decorative style applied to letters.",
      "Start with one script. Naskh and ruq'ah are the two most forgiving for a beginner.",
      "You need four things: a reed pen, ink, smooth paper and a straight edge. Everything else is optional.",
      "The first exercise is not a word. It is a dot, then the alif, repeated until the proportions hold."
    ],
    "body": "Arabic calligraphy is not handwriting made beautiful. It is a system of proportion in which every letter is measured against a unit, and the unit is the dot made by the pen you are holding. Change the pen and the whole system rescales. This is why a calligrapher cuts their own pen, and why the first lesson is usually about the pen rather than the letters.\n\nFor a beginner the practical questions are simpler: which script, which tools, and what to practise first. This is the short answer to all three.\n\n## The six scripts\n\n| Script | Character | Where you see it | Good first script? |\n|---|---|---|---|\n| Naskh | Clear, rounded, highly legible | Printed Arabic, the Quran | Yes |\n| Thuluth | Large, elegant, sweeping curves | Mosque inscriptions, titles | No, advanced |\n| Ruq'ah | Compact, quick, angular | Everyday handwriting across the Arab world | Yes |\n| Diwani | Flowing, closely interlaced | Ottoman court documents | No |\n| Diwani Jali | Ornate, heavily decorated diwani | Ceremonial pieces | No |\n| Kufi | Angular, geometric, early | Architecture, modern design | Sometimes, it is geometric rather than fluid |\n| Nasta'liq | Suspended, sloping | Persian and Urdu manuscripts | No, unless you read those languages |\n\nA beginner should choose naskh or ruq'ah and stay with it for a year. Naskh is the clearer and the one most printed text imitates; ruq'ah is faster and teaches compression. Thuluth, the script most people picture when they think of Arabic calligraphy, is a late-stage script: its proportions are unforgiving and its letters overlap in ways that assume you already control the pen.\n\n## The four tools you need\n\n1. **A reed pen (qalam).** A trimmed reed or bamboo pen with a chisel-shaped nib. Beginners can buy ready-cut pens, but you will need to recut them: the angle of the nib determines the thick and thin of every stroke.\n2. **Ink.** A dense black calligraphy ink. Thick enough to sit on the paper, thin enough to flow.\n3. **Paper.** Smooth, sized paper. Rough paper catches the nib and teaches you nothing except frustration.\n4. **A straight edge and a light hand.** Guide lines are not cheating. Every classical plate was ruled first.\n\nOptional and useful: a pen rest, a small pot with a fibre wick to control ink flow, and a cutting board for the reed. None of it is required to start.\n\n## The dot is the unit\n\nIn the classical proportional system, the dot is not punctuation. It is the measurement: the mark left by pressing the nib once to the paper. Letter heights, widths and curves are described in dots. The alif is a fixed number of dots tall; the bowl of a letter is a fixed number of dots wide.\n\nThis is what makes Arabic calligraphy teachable and what makes it hard. There is a right answer to \"how tall is this letter\", and it is a number. The system is traditionally credited to the Abbasid-era masters who formalised it, and every later script works within it.\n\n## The first four exercises\n\nDo these in order, and do not move on until each one is steady.\n\n**1. Cut and test the pen.** Cut the nib at an angle, then make a series of dots. If the dots are ragged or the ink blots, the nib is wrong. This exercise alone can take a week and it teaches you more about the tool than any instruction.\n\n**2. The dot, in rows.** A page of dots, evenly spaced, same size. This is the unit you will measure everything against.\n\n**3. The alif.** A single vertical stroke, made in one motion, with the correct height in dots. The alif is the simplest letter and the hardest to do well, because nothing hides a wobble.\n\n**4. The bowl.** The curve at the base of letters such as ب and ن, practised until the thickness changes smoothly along the curve. This is where the chisel nib's angle becomes visible.\n\nOnly after these four do you write a word.\n\n## How to practise\n\n- **Fifteen minutes a day beats two hours on Friday.** Calligraphy is a motor skill, and motor skills consolidate in sleep.\n- **Copy one plate at a time.** Find a good plate of the script you are learning and copy it, not from memory. Copying a master is the traditional method and it is still the fastest.\n- **Keep your pages.** Date them. The stack of dated pages is how you see progress when it feels like there is none.\n- **Work with a teacher on corrections.** Proportion errors are almost impossible to see in your own work because you drew what you intended. A teacher sees the error in seconds.\n\n> **How this is taught here.** Arabic Calligraphy works on pen strokes, letter shapes and spacing, with the teacher correcting the nib angle and the proportions in your own work rather than demonstrating finished pieces. Lessons are one to one on Zoom, in English, and students photograph their practice pages between sessions. [See the course](/courses/arabic-calligraphy/) or [book a free trial](/book/).\n\n## What not to do\n\n- **Do not start with thuluth because it looks impressive.** It will look like a mistake for a year.\n- **Do not use a brush pen as a substitute for a cut reed.** The stroke logic is different, and the habit is hard to unlearn.\n- **Do not practise without guide lines.** Freehand practice teaches you your own errors.\n- **Do not copy from screens.** Letterforms on a screen lose the thickness information that a printed plate keeps.",
    "faq": [
      {
        "q": "Is Arabic calligraphy hard to learn?",
        "a": "The basics are learnable by anyone with patience: the pen, the dot, the alif and the bowl are a few weeks of daily practice. Fluency in a script, meaning letters that hold their proportions without guide lines, is a years-long discipline, and mastery in the classical tradition was certified by a teacher."
      },
      {
        "q": "What is the easiest Arabic script for a beginner?",
        "a": "Naskh, because it is the clearest and the closest to printed Arabic, so you see good models everywhere. Ruq'ah is a good alternative if your goal is everyday handwriting rather than formal pieces."
      },
      {
        "q": "What tools do I need to start?",
        "a": "A reed pen, black calligraphy ink, smooth paper and a ruler. Everything else is optional. The pen matters most: a bad nib makes good practice impossible."
      },
      {
        "q": "Can I learn Arabic calligraphy online?",
        "a": "Yes. The corrections a teacher gives are about nib angle and proportion, and both are visible in a photograph of your page. What you lose online is watching the pen move, so ask your teacher to demonstrate on camera rather than send finished plates."
      }
    ],
    "courseSlug": "arabic-calligraphy",
    "courseTitle": "Arabic Calligraphy",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "arabic-alphabet",
      "the-role-of-arabic-in-understanding-islam",
      "the-beauty-of-the-arabic-language-why-learn-it"
    ]
  },
  {
    "slug": "pillars-of-islam-and-iman",
    "title": "The Pillars of Islam and the Articles of Faith: What They Are and How They Differ",
    "category": "Islamic Studies",
    "art": "islam",
    "excerpt": "The five pillars of Islam and the six articles of faith, what each one is, how the two lists differ, and why Islam is described with both.",
    "metaTitle": "The Pillars of Islam and the Articles of Faith",
    "standfirst": "The five pillars of Islam and the six articles of faith, what each one is, how the two lists differ, and why Islam is described with both.",
    "keyTakeaways": [
      "The five pillars are acts: testimony, prayer, charity, fasting and pilgrimage.",
      "The six articles of faith are beliefs: God, the angels, the books, the messengers, the Last Day, and divine decree.",
      "The two lists answer different questions: what a Muslim does, and what a Muslim holds to be true.",
      "The classical description adds a third term, ihsan, which concerns how the act is done."
    ],
    "body": "Islam is described in two lists that are often confused. The five pillars are things a Muslim does. The six articles of faith are things a Muslim believes. They are not competing definitions and neither replaces the other: one describes practice, the other describes conviction, and the tradition treats them as two halves of the same thing.\n\nThe five pillars are stated together in a well-known narration: *\"Islam is based on (the following) five (principles): 1. To testify that none has the right to be worshipped but Allah and Muhammad is Allah's Messenger. 2. To offer the (compulsory congregational) prayers dutifully and perfectly. 3. To pay Zakat (i.e. obligatory charity). 4. To perform Hajj. 5. To observe fast during the month of Ramadan\"* (Sahih al-Bukhari 8).\n\n## The five pillars\n\n| Pillar | Arabic | What it is | Who it applies to |\n|---|---|---|---|\n| Testimony | shahada | Declaring that there is no god but God and that Muhammad is His messenger | Every Muslim, once, with understanding |\n| Prayer | salah | Five daily prayers at set times | Every adult Muslim, with limited exemptions |\n| Charity | zakat | An annual portion of qualifying wealth given to specified recipients | Those whose wealth exceeds a minimum threshold |\n| Fasting | sawm | Fasting from dawn to sunset through Ramadan | Adults who are able; the ill and travellers are exempted |\n| Pilgrimage | hajj | The pilgrimage to Mecca, once in a lifetime | Those who are able physically and financially |\n\nTwo of the five are daily, one is annual, one is once in a lifetime, and one is a single declaration. That distribution is deliberate: the pillars are not a ladder of difficulty but a set of anchors at different intervals.\n\n## The six articles of faith\n\nThe Quran names the things a believer believes in: *\"O you who have believed, believe in Allah and His Messenger and the Book that He sent down upon His Messenger and the Scripture which He sent down before. And whoever disbelieves in Allah, His angels, His books, His messengers, and the Last Day has certainly gone far astray\"* (Qur'an 4:136). Another verse lists the same set as what the believers affirm: *\"All of them have believed in Allah and His angels and His books and His messengers, [saying], 'We make no distinction between any of His messengers'\"* (Qur'an 2:285).\n\n| Article | What it means |\n|---|---|\n| Belief in God | That God is one, without partner, and alone in His lordship and His right to be worshipped |\n| Belief in the angels | That they exist, are created from light, and act as God commands |\n| Belief in the books | That God revealed scriptures to prophets, including the Torah, the Gospel and the Quran |\n| Belief in the messengers | That God sent prophets and messengers to convey His guidance, and that they are to be believed and honoured |\n| Belief in the Last Day | That there is a resurrection, a reckoning and an eternal outcome |\n| Belief in divine decree | That God's knowledge and will encompass what happens, without removing human responsibility |\n\nThe sixth is the one that raises the most questions for a newcomer, and the classical treatment is careful: divine decree concerns God's knowledge and will, while the person's choice and accountability remain real. The tension is not a contradiction to be dissolved by one sentence, and a good teacher will let a student ask the hard version of the question.\n\n## Why two lists\n\nThe two lists answer two different questions. The pillars answer \"what does a Muslim do?\" and the articles answer \"what does a Muslim believe?\". A person can perform an act without conviction, and can hold a belief without acting on it. Islam addresses both, and the tradition is explicit that neither is complete alone.\n\nA third term completes the picture. In the well-known narration in which the angel Gabriel questions the Prophet (Sahih Muslim 8), the answers are given in three stages: *islam* (the five acts), *iman* (the beliefs), and *ihsan*, which is described as worshipping God as though you see Him, and knowing that He sees you. The third stage is about the quality of the act rather than its presence: not what you do, and not what you believe, but how present you are while doing it.\n\n## Common misunderstandings\n\n**\"The pillars are the whole religion.\"** They are the framework, not the whole. The tradition also treats character, dealings with people, and the details of law as obligations. The pillars are the load-bearing structure, not the building.\n\n**\"The two lists are for different sects.\"** They are not. Both lists are drawn from the same sources and taught across the tradition, with differences in emphasis rather than in substance.\n\n**\"The articles of faith are a creed to be recited.\"** They are a summary of what is believed, and different scholarly traditions have written longer creedal statements. The list of six is a teaching summary, useful for orientation, not a substitute for study.\n\n**\"Zakat is charity.\"** Zakat is an obligation with a defined rate and defined recipients; charity beyond it is voluntary and open-ended. The distinction matters, because zakat is not discretionary and is not given to anyone the giver chooses.\n\n> **How this is taught here.** Islamic Beliefs works through the foundations of faith with a teacher who expects questions, including the difficult ones. Students study what each article of faith means, how the classical scholars explained it, and where the common misunderstandings come from. One to one on Zoom, in English. [See the course](/courses/islamic-beliefs/) or [book a free trial](/book/).\n\n## Where to go next\n\nIf you are new to this, the pillars are the practical starting point: the testimony, then prayer, then the rest as your circumstances require. The articles of faith are the frame those acts sit in, and they reward study in order rather than all at once. [Islamic studies for beginners](/islamic-studies-for-beginners/) sets out a sequence; [how to pray salah](/how-to-pray-salah/) takes the second pillar step by step.",
    "faq": [
      {
        "q": "What are the five pillars of Islam in order?",
        "a": "The testimony of faith, the five daily prayers, the annual obligatory charity, the fast of Ramadan, and the pilgrimage to Mecca once in a lifetime for those who are able."
      },
      {
        "q": "What are the six articles of faith?",
        "a": "Belief in God, His angels, His books, His messengers, the Last Day, and divine decree. The Quran names this set in more than one verse, including 4:136 and 2:285."
      },
      {
        "q": "What is the difference between Islam and iman?",
        "a": "Islam is the outward practice described by the five pillars; iman is the inward belief described by the articles of faith. The classical narration adds ihsan, which concerns worshipping with full awareness."
      },
      {
        "q": "Do all Muslims agree on these lists?",
        "a": "The five pillars and the six articles are widely agreed in substance across the tradition. Differences appear in the explanation of details, especially divine decree, rather than in the lists themselves."
      }
    ],
    "courseSlug": "islamic-beliefs",
    "courseTitle": "Islamic Beliefs",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "islamic-studies-for-beginners",
      "how-to-perform-wudu",
      "what-is-a-hadith"
    ]
  },
  {
    "slug": "how-to-perform-wudu",
    "title": "How to Perform Wudu Step by Step",
    "category": "Islamic Studies",
    "art": "islam",
    "excerpt": "The steps of wudu in order, the four acts that are obligatory, what invalidates it, and where the schools of law differ.",
    "metaTitle": "How to Perform Wudu Step by Step",
    "standfirst": "The steps of wudu in order, the four acts that are obligatory, what invalidates it, and where the schools of law differ.",
    "keyTakeaways": [
      "Wudu is the ablution performed before prayer, and its basis is Qur'an 5:6.",
      "Four acts are obligatory: washing the face, washing the arms to the elbows, wiping the head, and washing the feet to the ankles.",
      "The rest of the sequence is the Prophet's practice, and it is what most people mean by \"the steps of wudu\".",
      "The schools differ on order, continuity and a few details; follow one school consistently or ask a teacher."
    ],
    "body": "Wudu is the ablution a Muslim performs before prayer, before touching the Quran, and at other times for cleanliness and worship. Its basis in the Quran is explicit: *\"O you who have believed, when you rise to [perform] prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles\"* (Qur'an 5:6).\n\nThat verse names four acts. Everything else in the sequence below is the practice of the Prophet, preserved in the narrations and taught in the same order across the schools. This page sets out the full sequence, marks which parts are obligatory, and says plainly where the schools differ, because that is where most beginners get confused.\n\n## Before you start\n\n- **Intention.** Wudu is an act of worship, and the intention is made in the heart, not spoken aloud as a formula. *\"The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended\"* (Sahih al-Bukhari 1).\n- **Water.** Clean water, running or still, in any vessel. There is no requirement for a special container or a particular quantity.\n- **Do not waste water.** The Prophet's practice was to use little. A common mistake at the tap is to leave the water running through the whole sequence.\n\n## The steps\n\n1. **Say \"Bismillah\"** and make the intention in your heart.\n2. **Wash both hands to the wrists**, three times, starting with the right. Work between the fingers.\n3. **Rinse the mouth**, three times, moving the water around. If you are fasting, be careful not to swallow.\n4. **Take water into the nose and blow it out**, three times, gently.\n5. **Wash the face**, three times, from the hairline to the chin and from ear to ear. This act is obligatory.\n6. **Wash the right arm to the elbow and beyond**, three times, then the left. Include the hands and between the fingers. This act is obligatory.\n7. **Wipe the head**, once, with wet hands: from the front of the head to the back, then back to the front. This act is obligatory.\n8. **Wipe the ears**, once, with the index fingers inside and the thumbs behind.\n9. **Wash the right foot to the ankle and beyond**, three times, then the left, working between the toes. This act is obligatory.\n10. **Say the testimony of faith** and the well-known supplication after wudu.\n\n## What is obligatory and what is not\n\n| Act | Ruling | Note |\n|---|---|---|\n| Intention | Obligatory in most schools | Made in the heart |\n| Washing the face | Obligatory | Named in Qur'an 5:6 |\n| Washing the arms to the elbows | Obligatory | Including the hands |\n| Wiping the head | Obligatory | A wipe, not a wash |\n| Washing the feet to the ankles | Obligatory | Including between the toes |\n| Order of the four acts | Required in most schools | Follow one school |\n| Continuity, without a long pause | Required in most schools | Do not break off for unrelated tasks |\n| Three times for each wash | Recommended | Once is sufficient for validity |\n| Rinsing mouth and nose | Recommended, obligatory in some schools | Follow your school |\n| Wiping the ears | Recommended | Not one of the four named acts |\n\nThe table is where the honest answer lives. The four acts in the middle are agreed by all the schools. The rows marked \"in most schools\" are the ones where a Hanafi, Shafi'i, Maliki or Hanbali answer can differ. A beginner should pick the school they follow, or the one their teacher teaches, and stay with it rather than mixing details from several.\n\n## What invalidates wudu\n\nThe points on which the schools agree:\n\n- Anything that exits from the front or the back passage.\n- Deep sleep in which you are no longer aware of your body, and loss of consciousness.\n- Becoming ritually impure in the ways that require a full bath rather than wudu.\n\nThe points on which the schools differ:\n\n- Whether touching the skin of a spouse of the opposite sex invalidates wudu.\n- Whether touching the private parts with the bare hand invalidates it.\n- Whether a small amount of bleeding invalidates it.\n\nIf you are following a school, its answer applies. If you are not sure, the safer practice is to renew wudu in the doubtful cases until you have asked a teacher, and to ask early rather than living in a permanent state of doubt.\n\n## What wudu is for, and what it is not\n\nWudu is a condition for prayer, not a ritual that makes you spiritually clean in some permanent sense, and it is not a substitute for washing. It is short, repeatable, and designed to be performed anywhere there is water. If there is no water, or you cannot use it, the alternative is tayammum: wiping the face and hands with clean earth, which the same verse names.\n\nIt is also worth noticing what the sequence does. You begin with the hands, then the mouth, then the face, then the limbs, then the feet: outward from the head and back down. The order is a habit of attention, and the small pauses are the point.\n\n> **How this is taught here.** Fiqh of Worship works through purification, prayer and fasting step by step, with the teacher showing the sequence and correcting yours, and answering the questions that come up in real life: travel, illness, a busy kitchen, a shared bathroom at work. One to one on Zoom, in English. [See the course](/courses/fiqh-of-worship/) or [book a free trial](/book/).\n\n## A note on asking a teacher\n\nThis article describes the practice as it is commonly taught. It is educational, and it is not a ruling on your situation. Where the schools differ, the difference exists because the evidence allows more than one reading, and a qualified teacher can tell you which applies to you and why. For a convert learning to pray, or a parent teaching a child, that conversation is worth having once rather than guessing repeatedly.",
    "faq": [
      {
        "q": "How many times should each part be washed in wudu?",
        "a": "Three times is the Prophet's practice and the recommended number for the hands, mouth, nose, face, arms and feet. Once is sufficient for the wudu to be valid. More than three is not recommended."
      },
      {
        "q": "Can I perform wudu in a shower or a sink?",
        "a": "Yes. Any clean water in any clean place is sufficient. There is no requirement for a mosque or a special vessel, and wudu can be performed in a few minutes at a normal tap."
      },
      {
        "q": "Does wudu break if I touch my phone or my clothes?",
        "a": "No. Touching ordinary objects does not invalidate wudu. The things that invalidate it are limited and are listed above; a great deal of anxiety among new Muslims comes from assuming that everyday contact breaks it."
      },
      {
        "q": "What do I do if there is no water?",
        "a": "Perform tayammum: strike clean earth or a clean surface with both hands, wipe the face, then wipe the hands. Qur'an 5:6 gives this as the alternative when water is unavailable or harmful to use."
      }
    ],
    "courseSlug": "fiqh-of-worship",
    "courseTitle": "Fiqh of Worship",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "how-to-pray-salah",
      "pillars-of-islam-and-iman",
      "islamic-studies-for-beginners"
    ]
  },
  {
    "slug": "how-to-pray-salah",
    "title": "How to Pray Salah Step by Step: A Beginner's Guide",
    "category": "Islamic Studies",
    "art": "islam",
    "excerpt": "The five daily prayers, what must be true before you start, and one complete prayer described position by position, for someone learning from scratch.",
    "metaTitle": "How to Pray Salah Step by Step: A Beginner's Guide",
    "standfirst": "The five daily prayers, what must be true before you start, and one complete prayer described position by position, for someone learning from scratch.",
    "keyTakeaways": [
      "Salah is performed five times a day at set times, and each prayer has a fixed number of units called rak'ahs.",
      "Before praying you need purity, clean clothing and place, the correct time, and to face the qibla.",
      "A unit of prayer is a fixed sequence of standing, bowing, prostrating and sitting, and the sequence is the same in every prayer.",
      "Learn the wording from a teacher, not from a transliteration on a website: the letters matter."
    ],
    "body": "Salah is the second of the five pillars and the practice that structures a Muslim's day. It is performed five times, at times set by the sun, and each prayer is made of units called *rak'ahs*. The sequence inside a unit never changes; what changes is how many units each prayer has.\n\nThe Quran names the obligation directly: *\"Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance\"* (Qur'an 20:14). And the practice was transmitted by demonstration rather than by text: *\"Pray as you have seen me praying\"* (Sahih al-Bukhari 631). That instruction is why this article describes the positions and points you to a teacher for the wording.\n\n## The five prayers\n\n| Prayer | Time | Rak'ahs |\n|---|---|---|\n| Fajr | From first light to sunrise | 2 |\n| Dhuhr | After the sun passes its highest point | 4 |\n| Asr | Mid-afternoon until sunset | 4 |\n| Maghrib | Just after sunset | 3 |\n| Isha | After twilight until before dawn | 4 |\n\nThe times shift through the year and with your location, so a prayer timetable for your city is more useful than any fixed clock time. Many mosques publish one, and prayer apps calculate from your coordinates.\n\n## Before you begin\n\nSix conditions, and they are worth checking in this order:\n\n1. **Purity.** You must have wudu, and be free of the states that require a full bath.\n2. **Cleanliness of body, clothing and place.** Spots of impurity on what you wear or where you prostrate should be removed.\n3. **Covering.** Men cover from the navel to the knee; women cover the body except the face and hands.\n4. **The time has begun.** A prayer offered before its time is not valid.\n5. **Facing the qibla.** The direction of Mecca. A compass or an app is sufficient if you do not know it.\n6. **Intention.** Decided in the heart: which prayer you are performing.\n\n## One unit of prayer, position by position\n\nThis describes a two-rak'ah prayer, such as Fajr. Every other prayer repeats the unit.\n\n**1. Standing (qiyam).** Stand facing the qibla, feet slightly apart, eyes on the place of prostration. Raise your hands to your shoulders or ears and say \"Allahu akbar\" to begin. Once you have said it, you are in the prayer: no talking, no turning away.\n\n**2. Recitation.** Place your right hand over your left on your chest or below the navel, according to the practice you follow. Recite the opening surah, al-Fatihah, then a passage from the Quran. Recite audibly in Fajr, Maghrib and Isha, silently in Dhuhr and Asr. *\"Recite, [O Muhammad], what has been revealed to you of the Book and establish prayer. Indeed, prayer prohibits immorality and wrongdoing, and the remembrance of Allah is greater\"* (Qur'an 29:45).\n\n**3. Bowing (ruku).** Say \"Allahu akbar\", bow with your back flat and your hands on your knees, and say \"Subhana rabbiyal-'azim\" three times. Then rise, saying \"Sami'allahu liman hamidah\" and, once upright, \"Rabbana wa lakal-hamd\". Pause upright before moving.\n\n**4. Prostration (sujud).** Say \"Allahu akbar\" and prostrate on seven points: forehead and nose, both hands, both knees, and the toes of both feet. Say \"Subhana rabbiyal-a'la\" three times. Then sit up, saying \"Allahu akbar\", pause, and prostrate again with the same words.\n\n**5. The second unit.** Rise for the second rak'ah and repeat steps 1 to 4, without the opening takbir.\n\n**6. Sitting (tashahhud).** After the second prostration of the second unit, sit and recite the tashahhud, then the prayer on the Prophet, then give the closing greeting: \"Assalamu alaykum wa rahmatullah\" to the right, then to the left.\n\nIf the prayer has three or four units, you stand after the tashahhud for the remaining units, reciting al-Fatihah only, and complete the tashahhud and greeting at the end.\n\n## The pause that makes it valid\n\nThe single most common error in a new Muslim's prayer is speed. Each position must be held long enough for the body to settle and the words to be said: this is called *tuma'ninah*, and it is a condition in most schools, not a recommendation. If you move from bowing to prostration before your back has straightened, the position has not happened.\n\nA useful rule while learning: say the words of each position slowly enough that you could say them to another person and be understood, then add a breath.\n\n## Learning the wording\n\nThis is where a website stops being enough. The recitation has letters that do not exist in English, and a transliteration will teach you a version that you will have to correct later. Two ways to get it right:\n\n- **Learn from a teacher, aloud.** A few sessions are enough for the opening surah, the tashahhud and the short surahs you will use.\n- **Use a recording of a slow reciter for al-Fatihah**, and recite along with it daily until you can do it without the recording.\n\nDo not wait until your pronunciation is perfect to start praying. Pray with what you can, and improve the wording as you learn it. The alternative, not praying at all until you are ready, is the worse error.\n\n> **How this is taught here.** Fiqh of Worship takes a student through purification and prayer from the beginning: the conditions, the positions, the wording, and the corrections that are hard to see without someone watching you pray. Lessons are one to one on Zoom, in English, and you can pray on camera while the teacher corrects. [See the course](/courses/fiqh-of-worship/) or [book a free trial](/book/).\n\n## Common mistakes worth fixing early\n\n- **Rushing the positions**, as above. Slow down before you learn anything else.\n- **Lifting the head before the body has settled** in prostration.\n- **Reciting too fast in the audible prayers** to get through the surah. The audible prayers are the ones where the recitation is heard; give them their pace.\n- **Losing count of the units.** Count on your fingers if you need to; everyone does at first.\n- **Praying in a room with a television on.** Not invalid, but it makes attention nearly impossible, and attention is the point.",
    "faq": [
      {
        "q": "How many times a day do Muslims pray?",
        "a": "Five: Fajr before sunrise, Dhuhr after midday, Asr in the afternoon, Maghrib just after sunset, and Isha at night. Each has a fixed number of units, from two to four."
      },
      {
        "q": "Can I pray without knowing Arabic?",
        "a": "You can begin by praying with what you know and learning the wording as you go. The opening surah and the tashahhud are the first things to learn, and a teacher can give you them in a few sessions. Praying with imperfect pronunciation is better than not praying."
      },
      {
        "q": "Do I have to pray in a mosque?",
        "a": "No. Prayer is valid anywhere clean, and the five daily prayers can be performed at home or at work. Praying in congregation carries additional reward, and Friday's midday prayer is the one that is held in the mosque."
      },
      {
        "q": "What if I miss a prayer?",
        "a": "The schools differ on making up a missed prayer, particularly whether it is required, and on the time limit. This is a question for a teacher who knows your situation, because the answer depends on why the prayer was missed and which school you follow."
      }
    ],
    "courseSlug": "fiqh-of-worship",
    "courseTitle": "Fiqh of Worship",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "how-to-perform-wudu",
      "pillars-of-islam-and-iman",
      "islamic-studies-for-beginners"
    ]
  },
  {
    "slug": "seerah-timeline",
    "title": "The Seerah: A Timeline of the Prophet's Life",
    "category": "Islamic Studies",
    "art": "islam",
    "excerpt": "A chronology of the Prophet’s life: birth, revelation, the Meccan years, migration, the Medinan period and why knowing the sequence matters.",
    "metaTitle": "The Seerah: A Timeline of the Prophet's Life",
    "standfirst": "A chronology of the Prophet’s life: birth, revelation, the Meccan years, migration, the Medinan period and why knowing the sequence matters.",
    "keyTakeaways": [
      "The seerah is the body of literature on the life of the Prophet Muhammad, and it is the context for the Quran and the hadith.",
      "The main events run from his birth around 570 CE to his death in 632 CE, at the age of about sixty-three.",
      "The Hijra in 622 CE marks the start of the Islamic calendar, and it divides the Meccan period from the Medinan one.",
      "The dates below are the conventional ones; a few are approximate, and historians of the seerah note where reports differ."
    ],
    "body": "The *seerah* is the literature on the life of the Prophet Muhammad: his birth, his mission, his community in Mecca, his migration to Medina, and the years that followed. It matters to a reader of the Quran for a practical reason. The Quran was revealed across roughly twenty-three years, and many passages are responding to events. Without the seerah, a reader meets the text without the situation it addresses.\n\nThe Quran points to the Prophet as a model: *\"There has certainly been for you in the Messenger of Allah an excellent pattern for anyone whose hope is in Allah and the Last Day and [who] remembers Allah often\"* (Qur'an 33:21). Following a model requires knowing what the model did, which is the work of the seerah.\n\n## The timeline\n\nDates before the Hijra are conventionally given as CE; dates after are usually given in both CE and AH (after Hijra). The Hijri year is about eleven days shorter than the solar year, so the two do not align.\n\n| Date | Event |\n|---|---|\n| c. 570 CE | Born in Mecca, in the Year of the Elephant, shortly after his father's death |\n| c. 576 | His mother dies; he is raised first by his grandfather, then by his uncle Abu Talib |\n| c. 595 | Marries Khadija, a merchant of Mecca, for whom he had traded |\n| 610 CE | First revelation in the cave of Hira, in Ramadan, at the age of about forty |\n| 613 | Begins preaching publicly in Mecca |\n| 615 | First group of followers migrates to Abyssinia to escape persecution |\n| 616 | Second migration to Abyssinia |\n| 619 | The Year of Sorrow: his wife Khadija and his uncle Abu Talib both die |\n| c. 620 | The night journey and ascension (isra and mi'raj); the five daily prayers are established |\n| 622 | The Hijra: migration to Medina, and the start of the Islamic calendar |\n| 624 (2 AH) | The battle of Badr |\n| 625 (3 AH) | The battle of Uhud |\n| 627 (5 AH) | The battle of the Trench (Khandaq) |\n| 628 (6 AH) | The treaty of Hudaybiyyah |\n| 629 (7 AH) | The conquest of Khaybar; the pilgrimage of umrah to Mecca under the treaty |\n| 630 (8 AH) | The conquest of Mecca; the battles of Hunayn and the siege of Ta'if |\n| 631 (9 AH) | The Year of Delegations; the expedition to Tabuk |\n| 632 (10 AH) | The farewell pilgrimage and the sermon at Arafat |\n| 632 (11 AH) | Dies in Medina, aged about sixty-three, and is buried there |\n\nA note on precision: the year of birth, the exact year of the night journey, and the sequence of a few campaigns are given differently in different early reports. The table above follows the dates most biographies use. Where a seerah class discusses a variant, the variant is a discussion about evidence, not a correction of a fact.\n\n## The two periods\n\nThe seerah is usually divided at the Hijra, and the division is not administrative. In Mecca, the community was small, persecuted, and without political authority; the revelation of that period is largely about belief, patience, and the Hereafter. In Medina, the community had authority and institutions; the revelation shifts towards law, community relations, treaties and war.\n\nThis is why a reader who opens the Quran at random meets very different material. The Meccan surahs are shorter, more rhythmic, and focused on the fundamentals. The Medinan surahs are longer, more legal, and address a society being built. Knowing which period a surah belongs to changes what you expect from it.\n\n## Why the seerah is studied, and how\n\nThree reasons, in ascending order of importance:\n\n1. **Context.** It explains what a passage was responding to.\n2. **Practice.** It shows the Quran being lived, which is what the hadith record in detail.\n3. **Character.** The seerah is, in the classical treatment, as much about how he treated people as about what he did: the treaties he kept, the people he forgave, the way he handled being wronged.\n\nHow to study it without being overwhelmed: read a single-volume seerah in English first, in order, as a narrative. Then take a course that works through the Meccan period, then the Medinan period, with a teacher who can hold the chronology and answer the questions the narrative raises. Only then go to the longer classical works, which assume you already know the shape of the story.\n\n> **How this is taught here.** Prophetic Seerah follows the life in order and stops at the decisions: why the treaty of Hudaybiyyah was accepted when it looked like a defeat, what changed between Mecca and Medina, how the community was governed. Students read a narrative account between lessons and bring questions. One to one on Zoom, in English. [See the course](/courses/prophetic-seerah/) or [book a free trial](/book/).\n\n## Two things the timeline does not show\n\n**The pace.** Thirteen years in Mecca produced a small community under pressure. Ten years in Medina produced a state. Reading the dates in a table flattens that: the Meccan years were slow, and the Medinan years were fast.\n\n**The people.** The seerah is not a list of battles. It is a record of a man's dealings with his family, his opponents, the poor of Mecca, the tribes who came to him, and the envoys who tested him. A timeline is the frame; the content is the conduct.",
    "faq": [
      {
        "q": "When was the Prophet Muhammad born?",
        "a": "Around 570 CE, in Mecca, in the year known as the Year of the Elephant. The exact date is not established, and the observance of his birthday is a separate question on which the schools differ."
      },
      {
        "q": "What does seerah mean?",
        "a": "It means \"path\" or \"way\", and as a term it refers to the body of literature on the life of the Prophet Muhammad, including his biography, his campaigns, and his character."
      },
      {
        "q": "Why is the Hijra important?",
        "a": "It marks the migration from Mecca to Medina in 622 CE, the point at which the community gained a base and authority, and the start of the Islamic calendar. It divides the Meccan and Medinan periods of revelation."
      },
      {
        "q": "How should a beginner study the seerah?",
        "a": "Read one good single-volume biography in English, in order, then take a course that works through the two periods with a teacher. Reading the classical multi-volume works first is the most common way people give up."
      }
    ],
    "courseSlug": "prophetic-seerah",
    "courseTitle": "Prophetic Seerah",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "what-is-a-hadith",
      "pillars-of-islam-and-iman",
      "islamic-studies-for-beginners"
    ]
  },
  {
    "slug": "what-is-a-hadith",
    "title": "What Is a Hadith? How the Reports Were Collected, Graded and Used",
    "category": "Islamic Studies",
    "art": "quran",
    "excerpt": "What a hadith is, how the chain of narration works, how scholars graded reports as authentic or weak, and how a reader should use one today.",
    "metaTitle": "What Is a Hadith? Collection, Grading and Use",
    "standfirst": "What a hadith is, how the chain of narration works, how scholars graded reports as authentic or weak, and how a reader should use one today.",
    "keyTakeaways": [
      "A hadith is a report of what the Prophet Muhammad said, did, or approved of, transmitted with a chain of narrators.",
      "Each hadith has two parts: the chain (isnad) and the text (matn). The chain is what scholars examined.",
      "Reports are graded, principally as authentic (sahih), good (hasan), weak (da'if), or fabricated (mawdu').",
      "A quotation without its collection and number cannot be checked, and a viral quotation without either should not be repeated."
    ],
    "body": "A hadith is a report of what the Prophet Muhammad said, did, or approved of. It is the second source of Islamic teaching after the Quran, and it is how the practice of the religion was transmitted in detail: how to pray, how to fast, how to treat a neighbour, how to settle a dispute.\n\nThe word is used loosely today for any quotation attributed to the Prophet, which is exactly the problem. A hadith is a report with a documented transmission, and the scholars who preserved them built an entire discipline around deciding which reports could be trusted. Understanding that discipline is what lets a reader tell a sound report from a circulating slogan.\n\n## Two parts: the chain and the text\n\nEvery classical hadith has a structure, and the best way to see it is with a short example.\n\nThe report that *\"The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended\"* (Sahih al-Bukhari 1) reaches us through a chain: Bukhari, who heard it from al-Humaydi, who heard it from Sufyan, who heard it from Yahya ibn Sa'id, who heard it from Muhammad ibn Ibrahim, who heard it from Alqama ibn Waqqas, who heard it from Umar ibn al-Khattab, who heard the Prophet say it.\n\n- The **isnad** is the chain: the list of people through whom the report travelled.\n- The **matn** is the text: what was actually said.\n\nScholars examined both. The matn had to be sound Arabic, consistent with the Quran and with other reports, and not contradictory. The isnad had to be unbroken, and every narrator in it had to be known, trustworthy, and accurate.\n\n## The science of narrators\n\nThe classical scholars built biographical dictionaries covering thousands of transmitters: when each was born and died, whom they met, whether they were considered reliable, and what others said about their memory. This is the discipline of *rijal*, literally \"men\", and it is why a hadith's authenticity is a technical judgement rather than a matter of taste.\n\nTwo narrators who never met break a chain. A narrator known for weak memory weakens every report he alone transmits. A narrator known for dishonesty removes the report from consideration entirely. The scholars applied these tests across hundreds of thousands of reports, and the surviving collections are the result of that filtering, not of a single editor's preference.\n\n## The grades\n\n| Grade | Meaning |\n|---|---|\n| Sahih | Authentic: an unbroken chain of reliable, accurate narrators, with no contradiction |\n| Hasan | Good: sound but with a slightly weaker link, or a narrator of good rather than excellent memory |\n| Da'if | Weak: a defect in the chain or a narrator's reliability |\n| Mawdu' | Fabricated: known to be invented, and not to be attributed to the Prophet |\n\nThe grades are not binary and they are not permanent labels on a topic: they apply to a specific report through a specific chain. The same statement can reach us through a sound chain and through a weak one, and the scholars record both.\n\n## The collections\n\nThe six books most widely used, with the two most authoritative first:\n\n- **Sahih al-Bukhari** and **Sahih Muslim**, the two collections the scholars received with the broadest acceptance, arranged by topic.\n- **Sunan Abu Dawud**, **Jami' at-Tirmidhi**, **Sunan al-Nasa'i**, **Sunan Ibn Majah**, the four Sunan, broader in scope, with Tirmidhi often noting a report's grade.\n- Beyond these: the **Muwatta** of Malik, the **Musnad** of Ahmad, and the large topical collections that gather reports on particular subjects.\n\nA citation normally gives the collection and the number, as in *Sahih al-Bukhari 5027*. That number is what makes the report checkable. Translations differ in wording, so the number is the reliable identifier, not the English sentence.\n\n## Hadith and sunnah\n\nThe two words are often used interchangeably and they are not the same. The **sunnah** is the practice itself: what the Prophet did, as a living example transmitted by the community. A **hadith** is a report of that practice, or of something he said. The sunnah is broader than any single report, which is why scholars weigh a report against the established practice rather than the other way round.\n\n## How a reader should use a hadith\n\nFour rules that will keep you out of most of the trouble in this area:\n\n1. **Check the grade before you quote.** If you cannot find a grade, you cannot claim the report is authentic.\n2. **Never quote a viral hadith without a collection and number.** The most widely shared quotations are disproportionately the weakest ones, because a striking sentence travels faster than a citation.\n3. **Do not use a weak report to establish a ruling.** Weak reports are discussed by scholars for encouragement and virtue, with conditions, but they are not a basis for obligation.\n4. **Take a ruling from a scholar, not from a single report.** A hadith is one piece of evidence among several, and how it applies depends on other texts, on context, and on the principles of the discipline.\n\n## What studying hadith actually looks like\n\nA first course in hadith is not a tour of quotations. It covers the structure of the report, the vocabulary of the sciences, the criteria for authenticity, how the collections are organised, and how to read a report in its context. Then it reads a selection: reports on intention, on prayer, on character, on dealings with people, each one read with its chain and its explanation.\n\n> **How this is taught here.** Hadith Studies introduces the sciences and then reads selected narrations from the sound collections, with the teacher setting out the chain, the grade and how the scholars understood the report. One to one on Zoom, in English. [See the course](/courses/hadith-studies/) or [book a free trial](/book/).\n\nThe tradition's own view of this study is generous: *\"he who treads the path in search of knowledge, Allah would make that path easy, leading to Paradise for him\"* (Sahih Muslim 2699a). Learning how to check a report is part of that path, and it is a skill, not a credential.",
    "faq": [
      {
        "q": "What is the difference between the Quran and a hadith?",
        "a": "The Quran is the revelation itself, in Arabic, preserved word for word. A hadith is a report of the Prophet's words or actions, transmitted through narrators and graded by scholars. Both are sources of teaching; they are not the same kind of text."
      },
      {
        "q": "Are all hadiths authentic?",
        "a": "No. Reports are graded, and the collections contain authentic, good and weak reports, with the scholars noting which is which. The two Sahihs are the collections received with the broadest acceptance, and even there scholars have discussed individual narrations."
      },
      {
        "q": "What does sahih mean?",
        "a": "It means sound or authentic. Technically it describes a report with an unbroken chain of reliable and accurate narrators, free from contradiction or hidden defect."
      },
      {
        "q": "Can I read hadith in English?",
        "a": "Yes, and the major collections are available in English with the Arabic alongside. Read with the number so you can check the grade, and use a translation that identifies the collection and numbering scheme it follows."
      }
    ],
    "courseSlug": "hadith-studies",
    "courseTitle": "Hadith Studies",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "seerah-timeline",
      "tafsir-vs-translation",
      "islamic-studies-for-beginners"
    ]
  },
  {
    "slug": "islamic-studies-for-beginners",
    "title": "Islamic Studies for Beginners: What to Study First and Why",
    "category": "Islamic Studies",
    "art": "islam",
    "excerpt": "A practical order for studying Islam as a beginner: worship, belief, Quran, Seerah, hadith and Arabic, with a plan you can follow.",
    "metaTitle": "Islamic Studies for Beginners: What to Study First",
    "standfirst": "A practical order for studying Islam as a beginner: worship, belief, Quran, Seerah, hadith and Arabic, with a plan you can follow.",
    "keyTakeaways": [
      "Islamic studies is several disciplines, not one: creed, law, Quranic explanation, hadith, prophetic biography, and ethics.",
      "Start with what you need to practise: purification, prayer, and the essentials of belief.",
      "Read the Quran in translation daily from day one, in small fixed amounts, alongside whatever else you study.",
      "Choose one teacher and one curriculum and stay with them for a year. Sampling widely is the most common way beginners stall."
    ],
    "body": "\"Islamic studies\" is not one subject. It is a family of disciplines with different methods, and a beginner who does not know the map tends to start somewhere in the middle: a video on a legal detail, a debate about theology, a lecture on the end of time. Three months later they have opinions and no practice.\n\nThis is a study plan. It sets out what the field contains, the order that works, and what to do in the first twelve weeks.\n\n## The map\n\n| Discipline | Arabic | What it answers |\n|---|---|---|\n| Creed | aqidah | What is believed about God, revelation, and the unseen |\n| Law | fiqh | How to worship and how to deal with people, in practice |\n| Quranic explanation | tafsir | What the Quran means, verse by verse, in context |\n| Hadith sciences | mustalah al-hadith | Which reports about the Prophet are reliable, and how we know |\n| Prophetic biography | seerah | The life of the Prophet, as the context for everything above |\n| Ethics and character | akhlaq | How a Muslim behaves: with family, neighbours, strangers, opponents |\n| History | tarikh | How the community developed, and why its institutions look as they do |\n\nArabic is not on that list because it is not a discipline in the field; it is the tool that opens four of the seven.\n\n## The order that works\n\n**1. What you need to practise.** If you are new to the religion, or returning to it, the first subject is not theology. It is purification and prayer: how to make wudu, how to pray, what invalidates both. This is the minimum a Muslim needs, and it is learnable in a few weeks. [Wudu](/how-to-perform-wudu/) and [salah](/how-to-pray-salah/) are the two pages to start with.\n\n**2. The essentials of belief.** Not the arguments, the content: the pillars of Islam and the articles of faith, what each one means, and where the common misunderstandings come from. [The two lists are set out here](/pillars-of-islam-and-iman/).\n\n**3. The Quran, daily, in translation.** From day one, in a fixed small amount. A page a day, or half a page. The point is not to finish; it is to be reading. Understanding accumulates from contact, and a beginner who reads a page a day for a year has read the whole book once and met every major theme.\n\n**4. The seerah, as a narrative.** Read one good single-volume biography in English. It gives the Quran a setting and makes the hadith intelligible.\n\n**5. Fiqh of worship in more depth.** Fasting, zakat, and the details of prayer. This is where most practical questions live.\n\n**6. Then the sciences.** Hadith terminology, the principles of law, tafsir methodology. These are tools for reading, and they are much easier once you have something to read.\n\n## A twelve-week starting plan\n\nTwo lessons a week and about twenty minutes a day. This is a starting structure, not a syllabus: your teacher will adjust it.\n\n| Weeks | Lessons | Daily practice |\n|---|---|---|\n| 1–2 | Purification and wudu; the conditions of prayer | Learn the opening surah with a teacher |\n| 3–4 | The prayer, position by position; the tashahhud | Pray one prayer a day with full attention on the wording |\n| 5–6 | The five pillars and the articles of faith | Read one page of the Quran in translation |\n| 7–8 | The Meccan period of the seerah | Continue reading; start a one-volume biography |\n| 9–10 | Fasting: the rules and the exemptions | Read one page; keep a list of questions |\n| 11–12 | Zakat and the ethics of dealings | Review everything with the teacher; plan the next three months |\n\nThe single rule that matters: bring your questions to the lessons. A list of forty questions built over three months is a curriculum, and it is a far better use of a teacher's time than a general request to explain the religion.\n\n## Four mistakes that stall beginners\n\n**Starting with polemics.** Arguments about other religions, or about internal disputes, are the most engaging content online and the least useful thing for a beginner. They produce confidence without knowledge, and confidence is harder to correct than ignorance.\n\n**Collecting rulings without a method.** Saving screenshots of answers to specific questions is not studying. Without the principles, you cannot tell which answer applies to your situation, and the answers start to contradict each other.\n\n**Reading only translations.** Translations are necessary and they are not sufficient. The Quran is Arabic, and the disciplines above assume the Arabic text. Add vocabulary from early, even a few words a week.\n\n**Studying alone.** Reading alone is fine. Learning alone is not, because the questions you do not know to ask are the ones that matter. One teacher, one hour a week, changes the trajectory of a year.\n\n## Choosing a teacher and a curriculum\n\n- **One teacher, one curriculum, one year.** Consistency beats coverage.\n- **A teacher who answers questions without condescension**, and who says \"I do not know\" when they do not.\n- **A curriculum with an order**, not a playlist.\n- **A teacher who teaches you to read**, not only to listen. If a year passes and you cannot find a ruling in a text, the teaching has been passive.\n\n> **How this is taught here.** Islamic Studies Program works through belief, worship and character in sequence, with a teacher who starts from what the student actually needs and builds outwards. Lessons are one to one on Zoom, in English, and the student's own questions set the order of the later sessions. [See the course](/courses/islamic-studies-program/) or [book a free trial](/book/).\n\nThe tradition's own instruction on this is short: *\"The best among you (Muslims) are those who learn the Qur'an and teach it\"* (Sahih al-Bukhari 5027). Learning is the beginning of the sentence; teaching is where it ends.",
    "faq": [
      {
        "q": "Where should a complete beginner start in Islam?",
        "a": "With practice: how to purify yourself and how to pray. Then the essentials of belief, then daily reading of the Quran in translation, then the life of the Prophet. Theology and law in depth come after, when you have something concrete to attach them to."
      },
      {
        "q": "Do I need to learn Arabic first?",
        "a": "No, and waiting for Arabic is a common way to never start. Begin with a translation and add vocabulary as you go. Arabic is worth learning, and it becomes easier once you already know what the Quran says."
      },
      {
        "q": "How long does it take to learn the basics?",
        "a": "The minimum for valid worship, meaning purification and prayer, is a matter of weeks. A confident grasp of the pillars, belief, and the outline of the seerah is usually a year of weekly lessons with daily reading."
      },
      {
        "q": "Can I study Islamic studies on my own?",
        "a": "You can read on your own, and you should. But without a teacher you will not know which questions you are failing to ask, and you cannot check your own understanding. One session a week is enough to keep self-study honest."
      }
    ],
    "courseSlug": "islamic-studies-program",
    "courseTitle": "Islamic Studies Program",
    "trackSlug": "islam",
    "modifiedDate": "2026-12-23",
    "originalDate": "2026-12-23",
    "relatedSlugs": [
      "pillars-of-islam-and-iman",
      "how-to-perform-wudu",
      "how-to-pray-salah"
    ]
  },
  {
    "slug": "the-miraculous-nature-of-the-qurans-language",
    "title": "The Miraculous Nature of the Quran's Language",
    "category": "Quran Studies",
    "art": "quran",
    "excerpt": "What i'jaz claims, the four verses where the Quran issues its challenge, what the classical argument rested on, and what it does not claim.",
    "metaTitle": "The Miraculous Nature of the Quran's Language",
    "standfirst": "The Quran claims it cannot be matched, and the claim has a history. This is what the doctrine of *i'jaz* actually says, where it comes from, and what it leaves out.",
    "keyTakeaways": [
      "*I'jaz* means the Quran cannot be imitated, and the Quran states the challenge itself in four narrowing terms.",
      "The classical argument was literary: style, word order, and the failure of the first audience to answer in kind.",
      "The scientific argument for the Quran's miracle is a twentieth-century addition and is not part of the doctrine.",
      "A non-Arabic speaker can hear the claim and follow it in a tafsir, but cannot test it without Arabic."
    ],
    "body": "*I'jaz* is the doctrine that the Quran cannot be matched. The claim is not a later apologetic addition: the book makes it itself, four times, in four narrowing terms, and the classical argument built on those verses was an argument about language rather than about science. This article sets out what the doctrine claims, where the Quran states it, what the scholars who formed it argued, and what it does not claim.\n\n## What the word means\n\n*I'jaz* comes from a root meaning to render incapable, to frustrate someone's ability to do a thing. A *mu'jiza*, the word used for a prophet's miracle, is that which leaves the witness unable to deny what he has seen. Applied to the Quran, the doctrine says something narrower than the English word miracle suggests: the text cannot be imitated by a human being, and that inability is itself the evidence.\n\nThat is a claim about production, not about effect. A reader who weeps at a verse has had an experience, and the experience is not the argument. The doctrine is about something a competent reader of Arabic can examine: produce its like.\n\n## The challenge, as the Quran states it\n\nThe challenge appears in four places, and each one asks for less than the one before.\n\n> \"Say, 'If mankind and the jinn gathered in order to produce the like of this Qur'an, they could not produce the like of it, even if they were to each other assistants.'\" (Qur'an 17:88)\n\nThat is the largest version: the whole book, humans and jinn together, and not merely unable but unable in concert.\n\n> \"Or do they say, 'He invented it'? Say, 'Then bring ten surahs like it that have been invented and call upon [for assistance] whomever you can besides Allah, if you should be truthful.'\" (Qur'an 11:13)\n\nTen suras. Then one:\n\n> \"And if you are in doubt about what We have sent down upon Our Servant [Muhammad], then produce a surah the like thereof and call upon your witnesses other than Allah, if you should be truthful.\" (Qur'an 2:23)\n\nAnd then a smaller unit again, not a sura but a piece of speech:\n\n> \"Then let them produce a statement like it, if they should be truthful.\" (Qur'an 52:34)\n\nRead in order, the four do something deliberate. They begin with the impossible and end with the modest: if you cannot manage a statement, the point is conceded. The doctrine's claim is that the sequence was never answered.\n\n## What the classical argument rested on\n\nThe doctrine was not left as an assertion. Between the tenth and eleventh centuries, scholars built a body of argument about what in the text cannot be matched. Three positions recur.\n\n**Style, or *balagha*.** Al-Rummani, in a short work on the Quran's inimitability, argued from compression: the way a few words carry a meaning that would take a paragraph to paraphrase, and the way a word cannot be swapped for a synonym without loss. This remained the commonest argument in the classical literature.\n\n**Word order, or *nazm*.** Al-Jurjani, in *Dala'il al-I'jaz*, moved the argument from vocabulary to syntax. His claim was that the miracle lies in the arrangement: the same words in another order produce a lesser sentence. On this view eloquence is a property of the sentence rather than of the word, which is why translation cannot reproduce it, and why the argument does not depend on rare vocabulary.\n\n**The report of the opponents.** Al-Khattabi and al-Baqillani argued from the historical record as well as from the text. The Quran's first audience were the people best placed to answer it in kind, poetry was their public art, and they did not answer in kind. The argument from silence is the weakest of the three, and the classical authors used it as corroboration rather than proof.\n\nTwo things follow. The doctrine is a literary argument, made by people who knew Arabic poetry well enough to be unimpressed by it. And it is an argument about the Arabic text, which is why it does not survive translation: an English rendering carries the meaning, not the claim.\n\n## What the doctrine does not claim\n\n**It is not the scientific argument.** The idea that the Quran anticipates modern science, which is what most popular writing means by the miracle of the Quran, is a twentieth-century development. It reads present-day findings back into verses that had been read otherwise for fourteen centuries, and it makes the text's authority depend on whichever finding is current. The classical doctrine did not rest on it. Neither does this page, and the section on embryology that used to sit here has been removed.\n\n**It is not a claim that nothing beautiful was written afterwards.** Arabic poetry continued, and some of it is very good. The challenge is specific, and it is about a kind of text.\n\n**It is not a proof that compels.** A reader who does not accept the Quran's authority is not obliged to accept its premise. The doctrine offers an argument, and arguments persuade some readers and not others.\n\n## What a reader does with this\n\nThe doctrine is not a prerequisite for being guided by the Quran; [The Quran as guidance](/the-quran-light-of-life-and-guide-for-humanity/) sets out the guidance claim on its own terms. But knowing that the claim exists changes what you are reading, and three things follow for a non-Arabic speaker.\n\n**Read a sura aloud in Arabic, even badly.** The sound is part of the claim, and it is the part that survives for a reader with no Arabic yet.\n\n**Learn where the verses end.** The ends of the verses, the *fawasil*, carry the rhyme and often the argument. A reader who hears them hears the structure of the sura.\n\n**Read a tafsir alongside.** The classical explanations tell you what a word is doing in a way no translation can, and they are where the disagreements live, which is part of understanding the text.\n\n> **How this is taught here.** Quranic Tafsir works through passages rather than through a list of verses. The teacher reads the Arabic, gives the translation, sets out how the classical works treated the passage, and answers the student's questions. Students read a portion between lessons and bring the questions it raised. One to one on Zoom, in English. [See the course](/courses/quranic-tafsir/) or [book a free trial](/book/).\n\n## One more verse worth knowing\n\nThe Quran answers the accusation that a human being was teaching the Prophet with a point about language:\n\n> \"And We certainly know that they say, 'It is only a human being who teaches the Prophet.' The tongue of the one they refer to is foreign, and this Qur'an is [in] a clear Arabic language.\" (Qur'an 16:103)\n\nThe objection was that the text had been borrowed. The answer was not \"it was not borrowed\" but \"look at the language\": a clear Arabic, from a man who had not read the books of the earlier communities. Whatever a reader makes of the argument, it shows where the doctrine would later be built. From the first, the claim was about words.",
    "faq": [
      {
        "q": "What does i'jaz mean?",
        "a": "It means rendering incapable: the doctrine that no human being can produce the like of the Quran. The word is used of a prophet's miracle because the miracle leaves the witness unable to deny what he has seen. Applied to the Quran it is a specific claim about imitation, stated in 17:88, 11:13, 2:23 and 52:34."
      },
      {
        "q": "Is the scientific content of the Quran part of the miracle?",
        "a": "Not in the classical doctrine. The argument that the Quran anticipates modern science is a twentieth-century development, and it makes the text depend on findings that change. The scholars who formed the doctrine argued from language: style, word order, and the failure of the Quran's first audience to answer in kind."
      },
      {
        "q": "Can a non-Arabic speaker appreciate i'jaz at all?",
        "a": "Partly. You can hear the sound, learn where the verses end, and follow the argument in a tafsir. The claim itself is about the Arabic, so a reader who wants to test it needs enough Arabic to hear the difference between two arrangements of the same words."
      },
      {
        "q": "Does the doctrine mean translations are worthless?",
        "a": "No. A translation carries meaning, and meaning is what most readers need. What it cannot carry is the claim the doctrine makes, because the claim is about the Arabic wording itself. Read the translation for the meaning, and learn Arabic if you want the rest."
      }
    ],
    "courseSlug": "quranic-tafsir",
    "courseTitle": "Quranic Tafsir",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "relatedSlugs": [
      "what-is-tajweed",
      "tafsir-vs-translation",
      "the-quran-light-of-life-and-guide-for-humanity"
    ]
  },
  {
    "slug": "how-learning-arabic-can-deepen-your-understanding-of-islam",
    "title": "How Learning Arabic Can Deepen Your Understanding of Islam",
    "category": "Arabic Language",
    "art": "arabic",
    "excerpt": "What changes in your reading at the first hundred words of Quranic Arabic, at five hundred, and with the grammar, and what vocabulary cannot supply.",
    "metaTitle": "How Learning Arabic Deepens Your Understanding of Islam",
    "standfirst": "Depth is not a feeling that arrives one day. It is a set of abilities that appear in a fixed order, and most learners can tell exactly which one they have reached.",
    "keyTakeaways": [
      "The first hundred words turn the Fatiha from a sound into a sentence you can follow.",
      "At about five hundred words you begin to guess correctly from roots, and reading stops being decoding.",
      "The grammar is what lets you hear who is being addressed, including the shift into direct address.",
      "No amount of vocabulary supplies context, which is why a tafsir and a teacher still matter."
    ],
    "body": "\"Deepen your understanding\" is used loosely, usually to mean a feeling of closeness that arrives at some point after starting. It is worth being more exact than that, because the change is not a feeling. It is a set of abilities, they arrive in a predictable order, and a learner can usually tell which one they have reached.\n\nThe Quran ties understanding to the language directly: *\"Indeed, We have made it an Arabic Qur'an that you might understand\"* (Qur'an 43:3). What follows is what that understanding consists of in practice, stage by stage, for an adult learning as a second language.\n\n## Three abilities that get confused\n\nThree different skills are usually bundled together under \"understanding the Quran\".\n\n**Hearing where the verses end.** This is sound, and it comes early. The ends of the verses rhyme, and once you can hear the rhyme you can hear the shape of a sura.\n\n**Recognising words.** This is vocabulary, and it grows in steps rather than in a line. A word you have met five times becomes yours; a word you have met once does not.\n\n**Following the grammar.** This is the slowest, and it is the one that produces what most people mean by understanding: knowing who is doing what to whom, and who is being addressed.\n\nA learner who has the first two and not the third can follow a translation-shaped reading of a sura and still miss the sentence. That is the gap this article is about.\n\n## The first hundred words\n\nThe first hundred words an adult meets are not the interesting ones, which is why they are worth naming. They are pronouns (*huwa*, *hum*, *anta*), prepositions (*fi*, *min*, *'ala*, *bi*, *li*), the conjunction *wa*, the relative *alladhi*, the negations *ma* and *la*, the divine name and its most common companions, and the words of the Fatiha and the short suras.\n\nWhat changes is smaller and more useful than learners expect. The Fatiha stops being a sound you have attached a translation to. You hear *al-hamdu li-llahi rabbi l-'alamin* and know, without translating, that this is a statement about praise, that the praise is directed, and that the direction is marked by a preposition. You are not reading poetry. You are hearing grammar, which is the first time the Arabic does any work of its own.\n\n## At about five hundred words\n\nThe second stage is where roots begin to pay. Arabic builds families of words from three consonants, and once a learner has met a root in four or five forms, the forms stop looking arbitrary. From *k-t-b* come *kataba* (he wrote), *kitab* (book), *katib* (writer), *maktab* (desk, office), *maktub* (written, destined). From *r-h-m* come *rahma* (mercy) and *rahim* (merciful). From *'-l-m* come *'ilm* (knowledge), *'alim* (knower), *mu'allim* (teacher).\n\nTwo things change at this point. You start guessing correctly before you check the translation, which is the moment reading stops being decoding. And you start hearing repetition inside a sura instead of noticing it as noise. The refrain of Surah ar-Rahman is the clearest example:\n\n> \"So which of the favors of your Lord would you deny?\" (Qur'an 55:13)\n\nRepeated thirty-one times in the sura, the line is not decoration. It is the argument, and a reader who hears it as a refrain hears the structure. The Quran describes itself as easy for exactly this kind of remembering:\n\n> \"And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?\" (Qur'an 54:17)\n\n## With the grammar, at a couple of thousand words\n\nThe third stage is grammar, and it produces the change that people describe as the text opening. Three things arrive together: the case endings, which mark what a word is doing in the sentence; the verb forms, which mark intensity, causation, seeking and reflexivity; and the pronoun system, which is how the Quran shifts who is being spoken about and who is being spoken to.\n\nThe Fatiha is the standard demonstration. It opens speaking about God: *\"[All] praise is [due] to Allah, Lord of the worlds\"* (Qur'an 1:2). A few lines later the same sura is speaking to Him. In English the shift is carried by the words \"You\"; in Arabic it is carried by the pronouns and the verb endings, and a reader who knows the endings feels the turn before the translation supplies it.\n\nThis is also the stage at which the classical works stop being closed. A tafsir's grammatical discussion, which reads as technical noise to a beginner, becomes the part that tells you why two scholars read a verse differently.\n\n## What does not change at any stage\n\nVocabulary and grammar do not give you context. The occasions of revelation, the disagreements about how a verse relates to others, the legal consequences, the question of which verses are general and which are specific: none of that is in the language. It is in the tafsir tradition, and it is why a reader with excellent Arabic and no tafsir can still misunderstand a verse.\n\nWhat Arabic does is make the tafsir usable. There is a difference between reading a summary of what al-Tabari concluded and reading his discussion of the Arabic. The first is information. The second is the argument itself, and the second is what \"deepen your understanding\" actually means.\n\n## The honest answer to \"how many words do I need\"\n\nYou will find figures quoted for this, usually as a percentage of the Quran covered by a list of a few hundred words. Treat them with suspicion: the counts depend on how you define a word, whether you count roots or forms, and how you handle the names and particles. No honest figure exists.\n\nThe useful measure is not a count but a checkpoint. Can you follow the Fatiha without a translation? Can you follow a short sura on a second reading, with the translation open beside you? Can you read a page of a tafsir's Arabic discussion with a dictionary and get the argument? Three checkpoints, in that order, and each one is worth more than a percentage.\n\n## What it costs\n\nMonths, not weeks, and the first months are the least rewarding. Four skills, not one: reading, writing, listening and speaking. A teacher for the first stage, because the mistakes a beginner makes in pronunciation and in the case endings are the ones he cannot hear in himself. Thirty minutes a day beats three hours on a Friday, for the same reason it does in every other skill.\n\n> **How this is taught here.** Quranic Arabic is taught as a reading language, not as a conversation class. Lessons work through the grammar a reader actually needs, using Quranic examples, and the student reads aloud and is corrected. One to one on Zoom, in English, at a pace set by the student's week. [See the course](/courses/quranic-arabic/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "How long until I understand the Quran in Arabic?",
        "a": "Most adults who take a weekly lesson and read between lessons can read a page slowly, with help, inside a year. Understanding without help takes years, and it takes reading, not only lessons. Anyone who offers you fluency in three months is selling something."
      },
      {
        "q": "Do I need Modern Standard Arabic first?",
        "a": "No. Quranic Arabic is a register, and it is the one worth starting with if the Quran is the goal. Modern Standard Arabic opens newspapers and modern books, and it is easier to add later than to substitute."
      },
      {
        "q": "Will learning Arabic make me a scholar?",
        "a": "No, and the claim should be resisted. Arabic makes the tools usable: the tafsir, the hadith collections, the grammar works. Scholarship is what happens when someone uses those tools for years under teachers."
      },
      {
        "q": "Can I learn just enough for my prayer?",
        "a": "Yes, and it is the best first target. The Fatiha and a handful of short suras are a limited amount of text, and understanding them changes the prayer more than a large vocabulary acquired passively."
      }
    ],
    "courseSlug": "quranic-arabic",
    "courseTitle": "Quranic Arabic",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "relatedSlugs": [
      "quranic-arabic-vs-modern-standard-arabic",
      "arabic-verb-patterns",
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  {
    "slug": "top-tips-for-non-arabic-speakers-learning-the-quran",
    "title": "Top Tips for Non-Arabic Speakers Learning the Quran",
    "category": "Quran Studies",
    "art": "qaida",
    "excerpt": "The seven habits that separate adults who learn to read the Quran from adults who stall, what stalling looks like, and what the first year holds.",
    "metaTitle": "Top Tips for Non-Arabic Speakers Learning the Quran",
    "standfirst": "Adults who learn to read the Quran and adults who give up are rarely on different courses. They are doing different things between lessons, and the differences are small enough to copy.",
    "keyTakeaways": [
      "A fixed weekly lesson with one teacher does more than any app, because someone else hears your mistakes.",
      "Read aloud for five minutes daily; silent reading hides the errors that matter most.",
      "Transliteration is scaffolding, and scaffolding comes down on a date you choose in advance.",
      "The plateau at joined forms is where most adults stop, and it is normal rather than a sign of failure."
    ],
    "body": "Two adults start in the same month, with the same teacher and the same book. A year later one reads a page slowly and the other has restarted three times. The difference is almost never aptitude. It is what each of them does in the six days between lessons, and the habits that separate them are unglamorous enough to be worth listing.\n\n## What stalling looks like\n\nBefore the habits, the pattern they prevent. It has four features, and most adults who stop will recognise at least three.\n\nThe first is a start date that keeps moving: after Ramadan, after the move, when work settles. The second is a method that is entirely an app, with no person in it, so no one notices a missed week. The third is transliteration used as the reading method rather than as a temporary aid. The fourth is a change of teacher every few months, which resets the diagnosis each time and hides the fact that the same two mistakes are still there.\n\nNone of these is a character flaw. Each is a design error, and each has a fix.\n\n## The seven habits\n\n**1. A lesson you cannot quietly skip.** One fixed slot each week, at a time you would not otherwise protect, with a teacher who notices your absence. The Prophet said: *\"The best among you (Muslims) are those who learn the Qur'an and teach it\"* (Sahih al-Bukhari 5027). The hadith is about the value of the work; the practical lesson is that learning is done with someone. A lesson is the only part of the week that is not optional, and that is its function.\n\n**2. Five minutes aloud, every day.** Not fifteen minutes of reading in your head. The Quran instructs measured recitation: *\"Or add to it, and recite the Qur'an with measured recitation\"* (Qur'an 73:4). Reading aloud is how you hear your own errors, and errors you cannot hear are errors you cannot fix. Five minutes daily beats an hour on Saturday, and it is easier to keep on a bad day.\n\n**3. One teacher at a time.** Two teachers with different methods will give you two sets of corrections and no way to choose between them. If you want a second opinion, ask the second teacher to assess you once, then go back to the first.\n\n**4. Transliteration with an exit date.** Transliteration is a legitimate aid for the first weeks, and it becomes a trap at the point where it replaces the Arabic. Set the exit date when you start: the day you finish the alphabet, you read from the Arabic only, even slowly, even badly. A reader who stays on transliteration for a year has spent a year reading English letters.\n\n**5. One reciter's voice, on repeat.** Choose one reciter and stay with him for a year. The ear learns a melody before the mouth can produce it, and switching reciters every week means learning five melodies badly. Listening is not study, but it is the ground study stands on.\n\n**6. Review before new.** Half of every session goes to last month's material, and only then to the new page. Forgetting is not evidence of a bad memory; it is the ordinary behaviour of memory, and the answer to it is scheduled return rather than more effort.\n\n**7. An error log.** One page, four mistakes, written down as your teacher names them. Most students repeat the same small set: a letter confused with its neighbour, a vowel mark missed, a *madd* not held, a stop where there should be a join. A student who has written them down starts hearing them.\n\n## What is not a habit but looks like one\n\nBuying a course. Downloading a recitation app. Saving a playlist of lessons. Planning a schedule for next month. All of these feel like progress and none of them is practice. The test is simple: did it produce five minutes of reading aloud today, with a person expecting to hear about it this week?\n\n## What the first year actually contains\n\nThe alphabet takes weeks for most adults, and it is easier than expected. The joined forms are where the work is, because the same letter changes shape depending on its neighbours, and this is the plateau where most people stop. It lasts longer than anyone warns you. Then the vowel marks, which turn a consonantal skeleton into something pronounceable, and then the first slow page.\n\nThe Quran describes the text as easy for remembrance: *\"And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?\"* (Qur'an 54:17). The ease in that verse is real, and it is the ease of the person who returns to the page daily, not the ease of the person who waits for a free month.\n\n## If you are learning for the prayer\n\nA narrower target works, and it is a good one: the Fatiha and a handful of short suras, understood and pronounced correctly. That is a limited amount of text and it can be reached in months. It is still worth learning the alphabet properly rather than through transliteration, because the prayer will outlast the course, and a reader who can open the Quran can replace what he memorised with what he can read.\n\n> **How this is taught here.** Noorani Qaida for Adults starts at the letters and works through joined forms, vowel marks and reading, with the student reading aloud in every lesson and the teacher correcting as they go. It is the course for an adult who has never read Arabic, or who learned as a child and stopped. One to one on Zoom, in English. [See the course](/courses/noorani-qaida-for-adults/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "How long does it take to read the Quran in Arabic?",
        "a": "The alphabet takes a few weeks. Joined forms and vowel marks take months and are the part that needs a teacher. Most adults who take a weekly lesson and practise between lessons read a page slowly inside a year. The variable is the practice, not the intelligence."
      },
      {
        "q": "Can I learn without a teacher?",
        "a": "You can learn the alphabet alone, and an app is good at that. Joined forms and vowel marks are where self-study fails, because there is no one to hear you produce a different letter from the one you intended. A few months of weekly correction is usually enough to make the rest self-sustaining."
      },
      {
        "q": "Should I memorise while I am still learning to read?",
        "a": "Yes, short suras, because memorising and reading reinforce each other. What does not work is letting memorisation replace reading practice: a student who memorises by ear for a year still cannot open the page. See the memorisation method for how to sequence it."
      },
      {
        "q": "Is transliteration harmful?",
        "a": "No, as scaffolding with an exit date. It is harmful when it becomes the method, because the reader is then fluent in a transliteration and illiterate in the text, which is the opposite of the goal."
      }
    ],
    "courseSlug": "noorani-qaida-for-adults",
    "courseTitle": "Noorani Qaida for Adults",
    "trackSlug": "quran",
    "modifiedDate": "2026-12-23",
    "relatedSlugs": [
      "how-to-read-the-quran-in-arabic",
      "how-to-memorize-the-quran",
      "the-benefits-of-memorizing-the-quran"
    ]
  },
  {
    "slug": "the-beauty-of-the-arabic-language-why-learn-it",
    "title": "The Beauty of the Arabic Language: Why Learn It?",
    "category": "Arabic Language",
    "art": "arabic",
    "excerpt": "Why Arabic rewards the effort, shown through three features a learner meets in the first year: roots, case endings, and the rhythm of the verses.",
    "metaTitle": "The Beauty of the Arabic Language: Why Learn It?",
    "standfirst": "The case for learning Arabic is usually made with adjectives. It is better made with three features of the language that a learner can watch working within months.",
    "keyTakeaways": [
      "Three consonants carry a family of meanings, and the patterns around them carry the grammar.",
      "Case endings mark what each word is doing, so word order can move without losing the sense.",
      "The verses end on a rhyme that carries the argument as well as the sound.",
      "None of this needs poetry first; it needs the alphabet, a teacher and months of reading."
    ],
    "body": "Most writing about Arabic's beauty is a list of adjectives: rich, melodic, precise, ancient. Adjectives persuade nobody who is deciding whether to spend a year on it. The better case is structural, because the things that make the language worth the effort are things a learner can watch working within months, in the first pages of a book.\n\nThree of them do most of the work: the root system, the case endings, and the rhythm of the verses.\n\n## The root system: three consonants carry a family\n\nArabic builds most of its vocabulary from three-consonant roots. The consonants carry the core idea, and the vowels and prefixes around them carry the grammar. Once you have met a root, you can recognise its relatives even when you have never seen the particular word before.\n\nTake *k-t-b*, the root of writing. From it come *kataba* (he wrote), *kitab* (book), *katib* (writer), *maktab* (desk, office, and by extension the place where writing is done), and *maktub* (written, and in ordinary usage, destined). Take *s-l-m*, the root of soundness and surrender: *islam*, *muslim*, *salam*, *salim*. Take *'-l-m*, knowledge: *'ilm*, *'alim*, *mu'allim*, *ma'lum*.\n\nThis is not decoration. It means the vocabulary is learnable in families rather than as a list, and it means a reader who knows the pattern can make an informed guess at an unfamiliar word instead of stopping. The density that people describe when they say Arabic is precise is mostly this: a single root lets a writer move between a noun, a verb and a quality without changing the subject.\n\n## The patterns: the same root in different moulds\n\nThe root supplies the idea; the pattern supplies the grammar. *Kataba* is a plain past verb. *Kattaba* intensifies it. *Aktaba* makes someone else do it. *Iktataba* makes it reflexive. *Istaktaba* is to seek it done. A learner who knows the patterns can hear causation, seeking and reflexivity in the shape of the word, before reaching for a dictionary.\n\nEnglish does this with separate words and with *-ise*, *re-*, *en-* and the rest. Arabic does it systematically, across the whole vocabulary, with a small number of moulds. That is why the language rewards the first hard months so heavily: the patterns do not have to be learned one word at a time.\n\n## The case endings: one vowel marks the job\n\nThe feature that surprises learners most is the case system. Arabic marks what a word is doing in the sentence with its final vowel, and those marks carry meaning that English carries with word order.\n\nThe second verse of the Fatiha shows it in five words: *al-hamdu li-llahi rabbi l-'alamin*, translated as *\"[All] praise is [due] to Allah, Lord of the worlds\"* (Qur'an 1:2). *Al-hamdu* ends in *-u*, the nominative, which marks it as the thing being spoken about. *Allahi* ends in *-i*, the genitive, which is the case a preposition governs, and here it follows *li-*. *Rabbi* is also genitive, in apposition to the name before it, and *al-'alamin* is genitive as the second term of the construct.\n\nTwo consequences follow, and both matter to a reader. The first is that word order can move for emphasis without ambiguity: because the job of each word is marked on the word, the sentence can be rearranged for rhythm or stress and still say the same thing. English cannot do this; move a word and the meaning moves with it. The second is that a single vowel is worth attending to. A reader who ignores the endings is reading with one eye closed, which is why teachers insist on them even when the meaning seems clear.\n\n## The rhythm: the ends of the verses\n\nThe Quran's verses end on a rhyme, and the rhyme is part of how a sura is built. The ends of the verses, the *fawasil*, often carry the argument as well as the sound. Surah ar-Rahman returns to the same line thirty-one times:\n\n> \"So which of the favors of your Lord would you deny?\" (Qur'an 55:13)\n\nHeard once, it is a refrain. Heard thirty-one times, it is the structure of the sura, and the listener knows where each movement ends before the meaning arrives. The Quran also varies verse length deliberately, so that a short verse lands after a long one, and the instruction to the Prophet was measured recitation: *\"Or add to it, and recite the Qur'an with measured recitation\"* (Qur'an 73:4).\n\nNone of this is available in translation, and none of it requires fluency to begin to hear. A learner who can read the letters can hear the rhyme on the first day.\n\n## What this costs, honestly\n\nThe alphabet is twenty-eight letters and can be learned in weeks. Reading with vowel marks takes months. The grammar takes years, and the case system is the part adults find hardest, because English has nothing to map it onto.\n\nWhat it does not require is poetry first, or a natural ear, or childhood. Most of the adults who fail at Arabic fail because they tried to learn the grammar before they could read a word, or because they expected the first month to feel like progress. The order that works is the order the language imposes: letters, then reading, then grammar, then vocabulary in families.\n\n## Why it is worth it anyway\n\nThe Quran describes itself as Arabic not as a historical accident but as a condition of understanding: *\"[It is] an Arabic Qur'an, without any deviance that they might become righteous\"* (Qur'an 39:28). A reader who has the language can hear a word's family, follow a pronoun, notice a case ending and hear where a verse stops. That is not the same as scholarship, and it is a different activity from reading a translation, however good the translation is.\n\n> **How this is taught here.** Arabic for Beginners starts with the letters and the sounds and moves to reading words and short sentences, with the student reading aloud and the teacher correcting in the lesson. It is the course for an adult who wants to read the Quran's Arabic and has never studied a Semitic language. One to one on Zoom, in English. [See the course](/courses/arabic-for-beginners/) or [book a free trial](/book/).",
    "faq": [
      {
        "q": "Is Arabic hard to learn?",
        "a": "The script is easier than its reputation: most adults read the letters within a few weeks. The grammar is genuinely hard for an English speaker, mainly because of the case system and the verb forms, and it takes years rather than months. The first stage is more accessible than most learners expect, and the middle stage is where the work is."
      },
      {
        "q": "Do I need Arabic to be a good Muslim?",
        "a": "No. The religion does not depend on the language, and millions of practising Muslims read the Quran in translation. What Arabic changes is what you can do with the text: hear it, follow its grammar, and use the classical works rather than summaries of them."
      },
      {
        "q": "Which Arabic should I learn first?",
        "a": "Quranic Arabic, if the Quran is the goal. It is a register rather than a separate language, and Modern Standard Arabic is easier to add afterwards than to substitute at the start. The two differ in vocabulary and style more than in grammar."
      },
      {
        "q": "How long before I can read a page of the Quran?",
        "a": "Most adults who take a weekly lesson and practise between lessons read a page slowly inside a year. Reading it with the case endings understood, and without stopping for every word, takes longer, and it comes from reading rather than from lessons alone."
      }
    ],
    "courseSlug": "arabic-for-beginners",
    "courseTitle": "Arabic for Beginners",
    "trackSlug": "arabic",
    "modifiedDate": "2026-12-23",
    "relatedSlugs": [
      "arabic-alphabet",
      "arabic-verb-patterns",
      "the-role-of-arabic-in-understanding-islam"
    ]
  }
];

export const articleImageAlt: Record<Exclude<SceneArt, "hero">, string> = {
  quran: "A Quran with an ornate gold and green cover beside prayer beads",
  qaida: "A hand pointing to wooden tiles with Arabic letters",
  meaning: "An illustration of a reader studying an open Quran on a wooden stand",
  kids: "An illustration of a child with headphones studying beside a laptop",
  islam: "A mosque courtyard seen through an illuminated arch",
  conversation: "An illustration of two people in conversation in an arched courtyard",
  arabic: "Arabic calligraphy on paper beside a reed pen and ink pot",
};

export const articleCategoryDescriptions: Record<string, string> = {
  "Quran Studies": "Explore Quran reading, tajweed, recitation and tafsir through practical guides for children and adults.",
  "Arabic Language": "Discover the Arabic script, grammar, Quranic vocabulary, conversation and calligraphy in practical learning guides.",
  "Islamic Studies": "Explore belief, acts of worship, the Seerah and hadith through articles for learners of Islamic studies.",
  "Memorization": "Build a steady Hifz routine with guidance on new passages, regular revision and retaining the Quran.",
};
