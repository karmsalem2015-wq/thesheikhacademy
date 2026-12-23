// Approved English course pack, structured for server rendering. Unconfirmed facts,
// session counts, credentials, reporting periods and school-specific choices are omitted.
export interface CourseModule { number: string; title: string; stage: string | null; lessons: string[]; checkpoint: string; }
export interface CoursePageContent {
  promise: string;
  level: string;
  recommendedFrequency: number;
  whoFor: string[];
  profiles: string[];
  prerequisites: string[];
  outcomes: string[];
  modules: CourseModule[];
  assessment: string[];
  faq: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
  relatedNames: string[];
  relatedPosts: string[];
}

export const coursePageContent: Record<string, CoursePageContent> = {
  "quran-recitation": {
    "promise": "Read aloud with a teacher and refine pronunciation, pauses and Tajweed.",
    "level": "Stage 1 (Foundation) → Stage 2",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who can already recognise the Arabic letters and read simple voweled words, but was never taught the rules that govern how the Qur'an is recited. Many students arrive reciting by ear, following a recording, and carrying small errors they cannot hear in their own voice. The teacher hears those errors and works through them one at a time.",
      "It is also the course for a student who learned Tajweed from a book. Reading the rules is not the same as applying them, and the difference only shows when someone is listening.",
      "Not the right starting point if you cannot yet read joined letters — start with **Noorani Qaida for Adults**."
    ],
    "profiles": [
      "**The adult returning to the Qur'an** who reads slowly and wants to read correctly, not quickly.",
      "**The parent who recites with a child at home** and wants to be sure the child is hearing the right sounds.",
      "**The student preparing for Hifz** who needs accurate recitation before memorising, so that a mistake is not memorised thirty times."
    ],
    "prerequisites": [
      "Recognise the Arabic letters in isolated form and read words with basic harakat.",
      "A microphone and a stable connection; the teacher must hear you clearly."
    ],
    "outcomes": [
      "Produce each of the letters from its correct articulation point, including the pairs English speakers merge: ض/د, ط/ت, ص/س, ح/ه, ع/ء, ق/ك, ذ/ز/ظ, ث/س.",
      "Name the permanent and incidental attributes of a letter and apply them while reading at normal speed.",
      "Apply the four rules of noon sakinah and tanween and the three rules of meem sakinah, including the measure of ghunnah.",
      "Apply each category of madd with its correct count of beats.",
      "Apply tafkhim and tarqiq to ر, ل and the name of Allah according to the rule in front of you.",
      "Read a page of the mushaf with correct waqf and ibtida, at a steady pace, without stopping to work out a rule.",
      "Hear your own error and correct it before the teacher does."
    ],
    "modules": [
      {
        "number": "01",
        "title": "The articulation points (makharij)",
        "stage": null,
        "lessons": [
          "The five areas of articulation and the seventeen points",
          "The throat: ء ه ع ح غ خ",
          "The tongue: deepest, middle, side and tip",
          "The lips, and the nasal passage",
          "The pairs that English speakers merge, read as minimal pairs",
          "Drill: the alphabet from its points, not from memory of the song"
        ],
        "checkpoint": "read the alphabet letter by letter from its correct point, then ten minimal pairs without mixing them."
      },
      {
        "number": "02",
        "title": "The attributes (sifat)",
        "stage": null,
        "lessons": [
          "Hams and jahr; shiddah, tawassut and rikhawah",
          "Isti'la and istifal; itbaq and infitah",
          "Qalqalah, lin, safeer, inhiraf, takrir, tafashshi and istitala",
          "Heavy letters kept heavy in every position, including after a kasra",
          "Hamzat al-wasl and hamzat al-qat'"
        ],
        "checkpoint": "read a prepared passage and name the attribute governing each marked letter."
      },
      {
        "number": "03",
        "title": "Noon and meem sakinah",
        "stage": null,
        "lessons": [
          "Izhar halqi and its six letters",
          "Idgham with ghunnah and without",
          "Iqlab",
          "Ikhfa haqiqi and the measure of its ghunnah",
          "Meem sakinah: ikhfa shafawi, idgham mithlayn, izhar shafawi"
        ],
        "checkpoint": "mark and apply every noon and meem rule on one page of the mushaf before reading it."
      },
      {
        "number": "04",
        "title": "Madd",
        "stage": null,
        "lessons": [
          "Madd tabi'i and madd al-silah",
          "Madd muttasil and munfasil",
          "Madd lazim: kalimi and harfi, and the muqatta'at that open some surahs",
          "Madd 'arid lil-sukoon and madd badal",
          "Counting beats: two, four, five and six, and when a count changes"
        ],
        "checkpoint": "read a page where every madd is marked, counting each one aloud."
      },
      {
        "number": "05",
        "title": "Lam, ra and the name of Allah",
        "stage": null,
        "lessons": [
          "Lam al-ta'rif: shamsiyya and qamariyya",
          "Lam in the verb and lam as a particle",
          "Tafkhim and tarqiq of ر, including the disputed cases",
          "The lam of the name Allah after fatha, kasra and damma"
        ],
        "checkpoint": "read ten lines in which ر changes case, without a prompt."
      },
      {
        "number": "06",
        "title": "Stopping, starting and reading a whole page",
        "stage": null,
        "lessons": [
          "The waqf signs of the Madani mushaf",
          "Places where a pause changes the meaning",
          "Ibtida: where to begin again after a pause",
          "Pace: tahqiq, tadwir and hadr",
          "Reading an unseen page while the teacher listens"
        ],
        "checkpoint": "read an unseen page applying modules 01–05, and take corrections without losing the flow."
      }
    ],
    "assessment": [
      "**Every lesson:** talaqqi. You recite first, the teacher listens and corrects, then new material is taught. Nothing is corrected silently.",
      "**Every module:** the checkpoint above, in lesson time."
    ],
    "faq": [
      {
        "q": "I can read Arabic but nobody ever taught me the rules. Is this the right course?",
        "a": "Yes. The first lesson is a placement read: the teacher listens and starts you at the module that matches what they hear, not at module one."
      },
      {
        "q": "How is this different from Quran Memorization?",
        "a": "Recitation is about how you read; memorisation is about carrying the text. They are separate courses, and the teacher tells you when your recitation is steady enough to start Hifz."
      },
      {
        "q": "Can old habits be corrected?",
        "a": "Yes, and the first two or three sessions will feel slower than reading on your own. Habits are corrected by slowing a single letter down, not by reading more pages."
      },
      {
        "q": "How long until my recitation is correct?",
        "a": "There is no fixed number. Progress depends on how much you practise between lessons. The teacher reviews it at each module checkpoint and tells you what is left."
      }
    ],
    "seoTitle": "Quran Recitation & Tajweed Course | The Sheikh Academy",
    "seoDescription": "Learn to recite the Quran with correct Tajweed, one-to-one with a teacher. Articulation points, noon and meem rules, madd and waqf. Two free lessons first.",
    "relatedNames": [
      "Quran Memorization",
      "Noorani Qaida for Adults",
      "Quranic Tafsir"
    ],
    "relatedPosts": [
      "the-quran-light-of-life-and-guide-for-humanity",
      "the-role-of-the-quran-in-transforming-lives"
    ]
  },
  "quran-for-kids": {
    "promise": "Build confidence with Arabic letters, short surahs and guided repetition.",
    "level": "Stage 1",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a child who is starting from the alphabet, and for a child who can read letters but has not yet joined them into words. It is also for a child who has memorised short surahs by listening and needs to learn to read them from the page, so that the two skills grow together.",
      "Lessons are short, one-to-one and built on repetition. A child is never asked to read something they have not first heard.",
      "Not the right course for a teenager or an adult — **Noorani Qaida for Adults** covers the same ground at an adult pace."
    ],
    "profiles": [],
    "prerequisites": [
      "A parent or guardian nearby for the first lesson."
    ],
    "outcomes": [
      "Name and recognise the Arabic letters in their isolated and joined forms.",
      "Read words with harakat, tanween, sukoon and shaddah without help.",
      "Recite ten short surahs from the page, with clear letters and correct short vowels.",
      "Say what each short surah means in one sentence of simple English.",
      "Say the words of the prayer correctly: the takbir, al-Fatiha and the tashahhud.",
      "Practise ten minutes a day at home, with a parent listening."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Letters and sounds",
        "stage": null,
        "lessons": [
          "Letter names and shapes, in small groups of similar letters",
          "Listening games: which letter did you hear?",
          "Writing the letters, right to left"
        ],
        "checkpoint": "show me each letter and say its name."
      },
      {
        "number": "02",
        "title": "Harakat and joining",
        "stage": null,
        "lessons": [
          "Fatha, kasra, damma",
          "Tanween",
          "Sukoon and shaddah",
          "Joining two and three letters into a word"
        ],
        "checkpoint": "read ten voweled words aloud."
      },
      {
        "number": "03",
        "title": "The first four surahs",
        "stage": null,
        "lessons": [
          "Al-Fatiha, listened to and repeated",
          "Al-Ikhlas",
          "Al-Falaq and An-Nas",
          "Reading the same surahs from the page"
        ],
        "checkpoint": "recite al-Fatiha and one short surah without looking."
      },
      {
        "number": "04",
        "title": "Short surahs and their meanings",
        "stage": null,
        "lessons": [
          "Al-Kawthar, Al-'Asr, An-Nasr",
          "Al-Fil, Quraysh, Al-Ma'un",
          "One sentence of meaning per surah"
        ],
        "checkpoint": "read a short surah from the page and say what it is about."
      },
      {
        "number": "05",
        "title": "The words of the prayer",
        "stage": null,
        "lessons": [
          "The takbir and the opening",
          "Al-Fatiha inside the prayer",
          "The tashahhud",
          "What we say and when we say it"
        ],
        "checkpoint": "walk through one unit of prayer with the teacher, saying the words."
      },
      {
        "number": "06",
        "title": "Home practice",
        "stage": null,
        "lessons": [
          "A ten-minute daily routine a child can keep",
          "How a parent listens without mis-correcting",
          "A simple record sheet: what was read, what was revised"
        ],
        "checkpoint": "a week of the routine, reported by the parent."
      }
    ],
    "assessment": [
      "**Every lesson:** the child recites what was set last time first, then new material.",
      "**Every module:** the checkpoint, framed as \"show me\", never as a test."
    ],
    "faq": [
      {
        "q": "My child is shy. What happens?",
        "a": "The first lesson is a listening lesson. The teacher recites, the child repeats one word at a time, and nothing is asked of the child alone until they are comfortable."
      },
      {
        "q": "We want a female teacher for our daughter.",
        "a": "Tell the academy when you book. The site already offers this choice, and all lessons are one-to-one."
      },
      {
        "q": "Do you teach writing as well as reading?",
        "a": "The letters are written in module one and revisited in every module. This is not a handwriting course; **Arabic Calligraphy** is the separate one."
      }
    ],
    "seoTitle": "Quran for Kids: Online Classes | The Sheikh Academy",
    "seoDescription": "One-to-one online Quran classes for children. Letters, harakat, short surahs and the words of the prayer, taught gently by a patient teacher.",
    "relatedNames": [
      "Quran Memorization",
      "Noorani Qaida for Adults",
      "Quran Recitation"
    ],
    "relatedPosts": [
      "the-importance-of-teaching-islam-to-non-arabic-speakers",
      "the-benefits-of-memorizing-the-quran"
    ]
  },
  "quran-memorization": {
    "promise": "Develop a Hifz routine that balances new verses with regular revision.",
    "level": "Stage 2 → Stage 3",
    "recommendedFrequency": 3,
    "whoFor": [
      "This course is for a student who can already recite accurately and wants to memorise, and for a student who has memorised before and lost it. The second group is larger than most academies admit. Memorising is the easy half; holding what you have memorised is the skill this course teaches.",
      "It is not a listening course. Every session is the student reciting from memory while the teacher follows the page.",
      "Not the right starting point if your recitation still has unresolved Tajweed errors — start with **Quran Recitation**, or take the placement read and follow the teacher's advice."
    ],
    "profiles": [
      "**The adult memorising for prayer** — a defined set of short surahs and what is needed to lead a prayer.",
      "**The student memorising a juz'** with a plan, a revision ratio and a record.",
      "**The returning student** rebuilding portions they once held and let go."
    ],
    "prerequisites": [
      "Accurate recitation of voweled text at a steady pace, or completion of **Quran Recitation**.",
      "Fifteen to twenty minutes a day for memorising and revision between lessons. This is the real prerequisite."
    ],
    "outcomes": [
      "Build a daily Hifz plan with a defined portion, a daily target and a revision ratio.",
      "Memorise a verse using a repeatable method, and link it to the verse before and after.",
      "Hold a defined portion: recite it from memory to a teacher, at speed, with Tajweed.",
      "Run three levels of revision — the day's lesson, the recent portion, and the older portion — without letting one crowd out the others.",
      "Separate verses that begin alike (*mutashabihat*) and keep them apart.",
      "Record your own errors in a log and act on them at the next session.",
      "Explain what you will do on a day you miss, so that one missed day does not become a week."
    ],
    "modules": [
      {
        "number": "01",
        "title": "A plan you can keep",
        "stage": null,
        "lessons": [
          "Choosing the portion: surah order, mushaf order, or a defined set",
          "Lines per day, and what happens when a day is lost",
          "The three parts of a session: *sabaq* (new), *sabqi* (recent), *manzil* (older)",
          "Setting the revision ratio before you start, not after you fall behind"
        ],
        "checkpoint": "a written weekly plan, signed off by the teacher."
      },
      {
        "number": "02",
        "title": "How to memorise a verse",
        "stage": null,
        "lessons": [
          "Listen to the teacher first, then read it aloud looking at the page",
          "Repeat without looking, in short units",
          "Join the new verse to the one before it, then to the one after",
          "The hook: the last word of a verse as a cue to the next"
        ],
        "checkpoint": "memorise three new verses in the lesson, using the method, unaided."
      },
      {
        "number": "03",
        "title": "Tajweed while memorising",
        "stage": null,
        "lessons": [
          "Correct before you memorise, not after: why a memorised error is expensive",
          "Slow recitation while the words are new, normal speed once they are held",
          "Where students speed up and lose a rule"
        ],
        "checkpoint": "recite a newly memorised passage with the rules of the recitation course applied."
      },
      {
        "number": "04",
        "title": "Revision architecture",
        "stage": null,
        "lessons": [
          "Daily *sabqi*: the last three to seven days",
          "Weekly *manzil*: everything held so far",
          "Monthly consolidation: a slower pass over a whole juz'",
          "*Mutashabihat*: finding the verses that begin alike and separating them by meaning and position"
        ],
        "checkpoint": "pass a weekly *manzil* without a prompt."
      },
      {
        "number": "05",
        "title": "Testing and record keeping",
        "stage": null,
        "lessons": [
          "Reciting to the teacher from memory: correct, hesitant, wrong",
          "The error log: what you missed, where, and why",
          "When a portion counts as held, and when it goes back into revision"
        ],
        "checkpoint": "a full session in which the teacher marks and the student records."
      },
      {
        "number": "06",
        "title": "Longer goals",
        "stage": null,
        "lessons": [
          "Completing one juz', then a defined set of juz'",
          "What a full-Qur'an programme requires of the student's week"
        ],
        "checkpoint": "a written plan to the next milestone, agreed with the teacher."
      }
    ],
    "assessment": [
      "**Every lesson:** recitation from memory first, then new material. The teacher keeps the page open and follows.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "How long does it take to memorise the Qur'an?",
        "a": "There is no honest single answer. It depends on how much you can hold each week and how much time you give to revision. The teacher will give you a realistic estimate after the first month, based on your own record, not on an average."
      },
      {
        "q": "Do I need Tajweed first?",
        "a": "Yes. Memorising with a mistake means repeating the mistake for years. Take the placement read; if your recitation is already accurate, you start Hifz directly."
      },
      {
        "q": "Can I choose what I memorise?",
        "a": "Adults can, and the teacher will advise on order. For children the teacher usually sets the order: al-Fatiha, then the last surahs, then in mushaf order."
      },
      {
        "q": "What happens if I forget what I memorised?",
        "a": "It goes back into revision. That is normal and it is part of the method, not a failure. The error log is there so that revision targets the verses that actually slip."
      },
      {
        "q": "Can I memorise only what I need for prayer?",
        "a": "Yes. A short-surah track covers what is needed to pray and lead a family in prayer, without a full Hifz commitment."
      }
    ],
    "seoTitle": "Quran Memorization (Hifz) Course | The Sheikh Academy",
    "seoDescription": "Memorise the Quran with a teacher who listens. A daily Hifz plan, a revision system that holds what you learn, and an error log you can act on. Free trial first.",
    "relatedNames": [
      "Quran Recitation",
      "Quranic Tafsir",
      "Quran for Kids"
    ],
    "relatedPosts": [
      "the-benefits-of-memorizing-the-quran",
      "the-role-of-the-quran-in-transforming-lives"
    ]
  },
  "noorani-qaida-for-adults": {
    "promise": "Learn to join letters and read vowel marks as you sound out Quranic words.",
    "level": "Stage 1, absolute beginner",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for an adult who cannot yet read Arabic. That includes a new Muslim, a parent who wants to follow their child's lesson, and an adult who recites a few surahs from memory but has never read them from the page.",
      "Adults are usually nervous about starting at the alphabet. The first lesson exists to remove that: nothing is assumed, nothing is rushed, and the teacher reads with you from the first minute."
    ],
    "profiles": [
      "**The complete beginner** who has never studied Arabic script.",
      "**The adult who reads a transliteration** and wants to stop depending on it.",
      "**The parent** who wants to read the same page as their child."
    ],
    "prerequisites": [
      "None. This is the entry point of the Quran track."
    ],
    "outcomes": [
      "Name and recognise all twenty-eight letters in isolated form, with lam-alif and the hamza forms.",
      "Write the letters in their initial, medial and final positions.",
      "Read any fully voweled Arabic word, including letters that do not join.",
      "Read words with tanween, sukoon and shaddah correctly.",
      "Read the madd letters at their natural length.",
      "Read al-Fatiha and three short surahs from the page, unaided.",
      "Move from the Qaida to a mushaf without losing the rules."
    ],
    "modules": [
      {
        "number": "01",
        "title": "The alphabet",
        "stage": null,
        "lessons": [
          "The twenty-eight letters, alif first: names, shapes and sounds",
          "Lam-alif and the hamza forms as they appear in words",
          "Letters that look alike and differ by dots",
          "The six letters that never join to the letter after them",
          "Writing from right to left"
        ],
        "checkpoint": "read the alphabet and write ten letters in isolated form."
      },
      {
        "number": "02",
        "title": "Joined letters",
        "stage": null,
        "lessons": [
          "Initial, medial and final forms",
          "Reading two-letter and three-letter joins",
          "The non-connectors inside a word"
        ],
        "checkpoint": "read twenty joined words without pausing to work out a shape."
      },
      {
        "number": "03",
        "title": "Harakat and tanween",
        "stage": null,
        "lessons": [
          "Fatha, kasra, damma",
          "The three tanween",
          "Short vowels inside a word, and how they change a sound"
        ],
        "checkpoint": "read a page of single-vowel words."
      },
      {
        "number": "04",
        "title": "Sukoon and shaddah",
        "stage": null,
        "lessons": [
          "A letter with no vowel",
          "Doubled letters and the pressure they carry",
          "Closed syllables inside a word"
        ],
        "checkpoint": "read a page that mixes all four signs."
      },
      {
        "number": "05",
        "title": "The madd letters",
        "stage": null,
        "lessons": [
          "Alif, waw and ya as elongators",
          "Natural madd and its length",
          "Short and long compared in the same word"
        ],
        "checkpoint": "read a page where every madd is marked."
      },
      {
        "number": "06",
        "title": "From the Qaida to the mushaf",
        "stage": null,
        "lessons": [
          "Hamzat al-wasl and hamzat al-qat'",
          "The signs that tell you to stop, continue or pause",
          "Al-Fatiha, word by word, then line by line",
          "Three short surahs",
          "Your first page of the mushaf with the teacher"
        ],
        "checkpoint": "read al-Fatiha and one short surah from the mushaf."
      }
    ],
    "assessment": [
      "**Every lesson:** you read aloud from the start; the teacher corrects the sound before moving on.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "I am over fifty. Is it too late?",
        "a": "No. Adults usually move faster than children through the alphabet, because they can follow an instruction and practise on purpose. The pace is set by your reading, not by your age."
      },
      {
        "q": "Do I have to memorise anything?",
        "a": "Only the letter names and the short surahs at the end. Memorisation is not the goal of this course; reading is."
      },
      {
        "q": "Will I learn to write?",
        "a": "You will write the letters in all their positions. This is not a handwriting course, and it is not **Arabic Calligraphy**."
      },
      {
        "q": "Can I skip the Qaida and go straight to the Qur'an?",
        "a": "You can, but you will spend the first months guessing at shapes. The Qaida exists to remove the guessing, and it is shorter than it looks."
      }
    ],
    "seoTitle": "Noorani Qaida for Adults | The Sheikh Academy",
    "seoDescription": "Learn to read Arabic from the alphabet as an adult. One-to-one lessons through the Qaida, then al-Fatiha and the short surahs from the mushaf. Free trial first.",
    "relatedNames": [
      "Quran Recitation",
      "Quran for Kids",
      "Arabic for Beginners"
    ],
    "relatedPosts": [
      "the-role-of-arabic-in-understanding-islam",
      "the-quran-light-of-life-and-guide-for-humanity"
    ]
  },
  "quranic-tafsir": {
    "promise": "Study the meaning and context of Quranic passages with a teacher.",
    "level": "Stage 3",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who can read the Qur'an and wants to understand it, and who is ready to work from sources rather than from a summary. It teaches the method of tafsir: what a verse says, what occasion it answered, how the classical scholars read it, and where the reader's own inference begins.",
      "It is not a translation course, and it is not a lecture series. Students read a passage, read what the scholars wrote about it, and then say what they understood and why."
    ],
    "profiles": [
      "**The reader who has finished a translation** and wants the tools to go further.",
      "**The teacher or imam** who prepares weekly lessons and needs a method and a reference shelf.",
      "**The student of Arabic** who wants to see grammar and meaning working together on real text."
    ],
    "prerequisites": [
      "Read the Qur'an with correct Tajweed.",
      "English is the language of instruction. Arabic helps a great deal but is not required to begin; students without Arabic will read translations alongside the sources."
    ],
    "outcomes": [
      "Distinguish tafsir from translation, and say what each can and cannot carry.",
      "Name the sources of tafsir and the main classical and modern works, and describe the method of each.",
      "Use *asbab al-nuzul*, Makki and Madani, *muhkam* and *mutashabih* correctly when reading a passage.",
      "Read an entry from a classical tafsir, summarise its argument, and identify the source it relies on.",
      "Compare two tafsirs on one verse and explain the difference in method, not only in conclusion.",
      "Write a short tafsir note on a passage with the sources cited, separating what the text says from what you infer.",
      "Recognise an overreach: where a reading goes beyond what the text, the context and the language can carry."
    ],
    "modules": [
      {
        "number": "01",
        "title": "What tafsir is",
        "stage": null,
        "lessons": [
          "Tafsir, ta'wil and translation",
          "What a translation cannot carry: the root, the echo, the order of the words",
          "The difference between explaining a verse and preaching from it"
        ],
        "checkpoint": "take one verse and write two versions: a translation and an explanation. Say what you added in the second."
      },
      {
        "number": "02",
        "title": "The sources and the schools",
        "stage": null,
        "lessons": [
          "Qur'an by Qur'an: a verse explained elsewhere in the Qur'an",
          "The sunnah as explanation",
          "The Companions and the Successors",
          "Tafsir bi-l-ma'thur: al-Tabari, al-Baghawi, Ibn Kathir",
          "Tafsir bi-l-ra'y: al-Razi, al-Zamakhshari, al-Baydawi",
          "The modern school: Ibn 'Ashur, al-Sa'di, al-Shawkani"
        ],
        "checkpoint": "for one verse, name four works and what each adds."
      },
      {
        "number": "03",
        "title": "The tools of 'ulum al-Qur'an",
        "stage": null,
        "lessons": [
          "*Asbab al-nuzul* and what changes when you know the occasion",
          "Makki and Madani: themes, audience and style",
          "*Muhkam* and *mutashabih*",
          "*Nasikh* and *mansukh*, and the debates around it",
          "The *muqatta'at* that open some surahs",
          "Awareness of the *qira'at* as a source of meaning, without teaching them"
        ],
        "checkpoint": "a short written exercise placing five passages by period and theme."
      },
      {
        "number": "04",
        "title": "A close reading of al-Fatiha",
        "stage": null,
        "lessons": [
          "Structure: praise, then worship, then the request",
          "The shift from third person to second person, and what it does",
          "The two halves of the surah in the hadith literature",
          "Three tafsirs compared on one verse"
        ],
        "checkpoint": "an oral reading of the surah with your own commentary on each verse."
      },
      {
        "number": "05",
        "title": "Narrative and community",
        "stage": null,
        "lessons": [
          "Surah Yusuf: narrative shape, the dream, the reversal, and why the story is told in one piece",
          "Surah al-Hujurat: the ethics of speech, the treatment of reports, and the verse on backbiting",
          "Reading a ruling verse without turning tafsir into fiqh"
        ],
        "checkpoint": "one written note on a passage from each surah."
      },
      {
        "number": "06",
        "title": "A longer surah: al-Kahf",
        "stage": null,
        "lessons": [
          "The four stories and their order",
          "Why the surah answers the question it was asked",
          "The middle section and its two parables"
        ],
        "checkpoint": "a structural map of the surah with a sentence per section."
      },
      {
        "number": "07",
        "title": "Writing your own note",
        "stage": null,
        "lessons": [
          "Choosing a passage you can handle",
          "Gathering three sources: one classical, one modern, one linguistic",
          "Citing properly: work, author, verse, volume or page",
          "Separating explanation from inference"
        ],
        "checkpoint": "a 600-word tafsir note, cited, discussed in the lesson."
      }
    ],
    "assessment": [
      "**Every lesson:** you present a passage; the teacher questions the sources behind each claim.",
      "**Every module:** the written or oral checkpoint above."
    ],
    "faq": [
      {
        "q": "Do I need Arabic?",
        "a": "Not to begin. You will read translations next to the classical sources, and the teacher will explain the Arabic where it decides the meaning. Students who study Arabic alongside this course get more out of it."
      },
      {
        "q": "Is this academic or devotional?",
        "a": "Both, but the method is academic: sources, context and reasoning are shown, and a claim without a source is treated as an opinion."
      },
      {
        "q": "Will we study rulings?",
        "a": "Only where the passage carries a ruling, and only to the point where tafsir ends and fiqh begins. **Fiqh of Worship** is the course for rulings."
      }
    ],
    "seoTitle": "Quranic Tafsir Course | The Sheikh Academy",
    "seoDescription": "Study the meaning and context of the Quran with a teacher. Sources, asbab al-nuzul, the classical tafsirs, and close readings of al-Fatiha, Yusuf, al-Hujurat and al-Kahf.",
    "relatedNames": [
      "Quran Recitation",
      "Quran Memorization",
      "Arabic Grammar"
    ],
    "relatedPosts": [
      "the-quran-light-of-life-and-guide-for-humanity",
      "the-role-of-the-quran-in-transforming-lives"
    ]
  },
  "arabic-for-beginners": {
    "promise": "Start with the alphabet and learn to read and write simple sentences.",
    "level": "CEFR A1, part one",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for an adult with no Arabic, or with an alphabet learned years ago and never used. It builds the two skills that everything else depends on: reading voweled Arabic accurately, and putting a correct sentence together.",
      "It is a language course, not a Qur'an-reading course. The vocabulary is everyday Arabic, the sentences are the ones you would actually say, and the reading passages are dialogues rather than scripture. Students who want only to read the Qur'an should start with **Noorani Qaida for Adults**; students who want both usually take this course and add **Quranic Arabic** afterwards."
    ],
    "profiles": [
      "**The complete beginner** who wants to read, write and speak from zero.",
      "**The heritage learner** who understands some Arabic at home but cannot read or write it.",
      "**The traveller or professional** who needs practical Arabic within a few months."
    ],
    "prerequisites": [
      "None. If you can already read voweled words comfortably, start with **Quranic Arabic** or **Conversational Arabic** instead."
    ],
    "outcomes": [
      "Read any fully voweled Arabic word, including letters that do not join.",
      "Write the twenty-eight letters in their four positions and join them into words.",
      "Write your own name, address and a short message.",
      "Introduce yourself in five sentences: name, country, work or study, family, and what you want to learn.",
      "Form a nominal sentence and make it negative and interrogative.",
      "Use the six question words — *man, ma, ayna, kayfa, mata, kam* — and answer them.",
      "Use a core vocabulary of about 150 words and phrases, tracked in your own list."
    ],
    "modules": [
      {
        "number": "01",
        "title": "The alphabet, part one",
        "stage": null,
        "lessons": [
          "Alif first, then letters grouped by shape: ب ت ث ن ي · ج ح خ · د ذ ر ز · س ش",
          "Writing each letter in isolated form",
          "The dots: how many, where, and what they change"
        ],
        "checkpoint": "read and write twenty letters from dictation."
      },
      {
        "number": "02",
        "title": "The alphabet, part two",
        "stage": null,
        "lessons": [
          "ص ض · ط ظ · ع غ · ف ق · ك ل م · ه و ء",
          "Hamza in its positions; ta marbuta; alif maqsura",
          "The six letters that never join forward"
        ],
        "checkpoint": "read a page of single letters and short joins."
      },
      {
        "number": "03",
        "title": "Vowels and reading",
        "stage": null,
        "lessons": [
          "Fatha, kasra, damma",
          "Tanween, sukoon and shaddah",
          "Reading a word in one breath, then a line"
        ],
        "checkpoint": "read twenty voweled words aloud, correctly."
      },
      {
        "number": "04",
        "title": "Writing and dictation",
        "stage": null,
        "lessons": [
          "Joining letters inside a word",
          "Word spacing and the baseline",
          "Writing your name, your country and a short message"
        ],
        "checkpoint": "write ten words from dictation and read them back."
      },
      {
        "number": "05",
        "title": "The nominal sentence",
        "stage": null,
        "lessons": [
          "*Mubtada'* and *khabar*: \"the house is big\"",
          "Gender: masculine and feminine, and the ta marbuta",
          "The definite article and its assimilation",
          "Separate pronouns: ana, anta, anti, huwa, hiya, nahnu",
          "Question words and yes/no questions"
        ],
        "checkpoint": "build and negate ten nominal sentences about your own life."
      },
      {
        "number": "06",
        "title": "First conversations",
        "stage": null,
        "lessons": [
          "Greetings and introductions",
          "Family, work and study",
          "Numbers one to twenty; days of the week",
          "Reading a short voweled dialogue"
        ],
        "checkpoint": "a five-minute spoken introduction and a read-back of the dialogue."
      }
    ],
    "assessment": [
      "**Every lesson:** you read aloud and speak first; corrections come before new material.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "Do I have to learn to write?",
        "a": "You will write, because writing fixes the letter shapes faster than reading alone. You do not need beautiful handwriting; **Arabic Calligraphy** is the course for that."
      },
      {
        "q": "How much practice between lessons?",
        "a": "Fifteen minutes a day is enough at this level, and it matters more than a long session once a week."
      },
      {
        "q": "Is this the same as Noorani Qaida?",
        "a": "No. The Qaida teaches only enough to read the Qur'an: letters, vowels, joining. This course adds grammar, vocabulary, writing and speaking, using everyday Arabic."
      },
      {
        "q": "Will I be able to read the Qur'an after this course?",
        "a": "You will be able to read voweled Arabic, which is most of the skill. Reciting the Qur'an also needs Tajweed, which is **Quran Recitation**."
      },
      {
        "q": "Can I start mid-course?",
        "a": "Yes, with a placement read in the free trial. The teacher will tell you which module to join."
      }
    ],
    "seoTitle": "Arabic for Beginners Course | The Sheikh Academy",
    "seoDescription": "Learn Arabic from the alphabet: reading, writing and your first sentences, one-to-one with a teacher. Modern Standard Arabic, taught in English. Two free lessons first.",
    "relatedNames": [
      "Quranic Arabic",
      "Conversational Arabic",
      "Arabic Grammar"
    ],
    "relatedPosts": [
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  "quranic-arabic": {
    "promise": "Recognize words and patterns in the surahs you recite in prayer.",
    "level": "A2 (reading required, grammar not)",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who can read Arabic script and recites a few surahs, and who wants to understand what they are reciting without opening a translation. It works from the words that actually recur in the Qur'an, so that a small vocabulary opens a large amount of text.",
      "The method is meaning-first. Grammar arrives when a verse needs it, not as a separate subject. Students who want the full grammatical framework take **Arabic Grammar** alongside or after this course."
    ],
    "profiles": [
      "**The reciter** who wants to follow the meaning in prayer.",
      "**The parent** who wants to explain a surah to a child.",
      "**The new Muslim** building a first relationship with the text."
    ],
    "prerequisites": [
      "Read voweled Arabic at a basic pace. If not, start with **Arabic for Beginners** or **Noorani Qaida for Adults**."
    ],
    "outcomes": [
      "Recognise the three-letter root and the pattern built on it, and use both to guess an unknown word.",
      "Identify a noun's gender, number and case, and say what the case signals.",
      "Recognise the past, present and imperative verb, and its subject and object suffixes.",
      "Read the common particles correctly: *bi, li, fi, min, 'ala, ila, 'an, inna, anna, la, ma*.",
      "Understand al-Fatiha and the short surahs word by word, without a translation.",
      "Use a Qur'anic dictionary and a concordance to look up an unfamiliar word.",
      "Keep a personal vocabulary list of the words you meet, with the verse they came from."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Roots and patterns",
        "stage": null,
        "lessons": [
          "The three-letter root and the meaning family: ك-ت-ب, ع-ل-م, ر-ح-م",
          "The *wazn*: how a pattern carries meaning (فاعل, مفعول, فعّال)",
          "Reading an Arabic dictionary entry by root"
        ],
        "checkpoint": "take ten unfamiliar words and find their root and probable meaning."
      },
      {
        "number": "02",
        "title": "Nouns",
        "stage": null,
        "lessons": [
          "Gender, and the ta marbuta",
          "Number: singular, dual, sound plural, broken plural",
          "The three cases and what each signals: raf', nasb, jarr",
          "*Idafa*: the construct, and what it does to the second word",
          "Adjectives agreeing with their nouns in four things"
        ],
        "checkpoint": "parse ten nouns from a page of the mushaf."
      },
      {
        "number": "03",
        "title": "Verbs",
        "stage": null,
        "lessons": [
          "Past, present and imperative",
          "Person and number: the subject is inside the verb",
          "Object suffixes attached to the verb",
          "The ten forms at a glance, and what each adds"
        ],
        "checkpoint": "identify the verb, its subject and its object in ten verses."
      },
      {
        "number": "04",
        "title": "Particles",
        "stage": null,
        "lessons": [
          "Prepositions and what they do to the following word",
          "*Inna* and *anna*; *la* and *ma* for negation",
          "The vocative *ya*",
          "Attached pronouns, and the difference between a suffix and a separate word"
        ],
        "checkpoint": "a translation exercise with every particle marked."
      },
      {
        "number": "05",
        "title": "Word by word: al-Fatiha, al-Ikhlas, al-'Asr",
        "stage": null,
        "lessons": [
          "Each word: root, pattern, meaning, role",
          "Why the order of the words matters",
          "Building your own gloss for each verse"
        ],
        "checkpoint": "a word-by-word gloss of one of the three, from memory of the method."
      },
      {
        "number": "06",
        "title": "A page of the Qur'an",
        "stage": null,
        "lessons": [
          "Surah al-Mulk, verses one to five",
          "Working through unfamiliar words without a translation",
          "Building the personal vocabulary list"
        ],
        "checkpoint": "read the page and give the meaning of every word, using the dictionary only for two."
      }
    ],
    "assessment": [
      "**Every lesson:** you read and translate a passage; the teacher questions each word's role.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "Is this a grammar course?",
        "a": "It uses grammar as a tool. You will learn the cases and the verb forms, but always because a verse needs them. **Arabic Grammar** is the systematic course."
      },
      {
        "q": "Do I have to memorise vocabulary?",
        "a": "Yes, a short list each week, with the verse it came from. The words are chosen because they recur, so the list pays back quickly."
      },
      {
        "q": "Will I understand the whole Qur'an after this course?",
        "a": "No, and no single course does that. You will understand the surahs you work through, follow the structure of most verses, and know how to look up the rest. The vocabulary of the Qur'an is a longer study."
      },
      {
        "q": "Do I need to read Arabic script?",
        "a": "Yes. This course starts from words on the page, not from transliteration."
      },
      {
        "q": "Does it help with Tajweed?",
        "a": "It helps you understand what you recite. Tajweed is a separate skill, taught in **Quran Recitation**."
      }
    ],
    "seoTitle": "Quranic Arabic Course | The Sheikh Academy",
    "seoDescription": "Understand the words you recite. Roots, patterns, cases and verb forms taught through al-Fatiha and the short surahs, one-to-one with a teacher. Free trial first.",
    "relatedNames": [
      "Arabic for Beginners",
      "Arabic Grammar",
      "Quranic Tafsir"
    ],
    "relatedPosts": [
      "the-role-of-arabic-in-understanding-islam",
      "the-quran-light-of-life-and-guide-for-humanity"
    ]
  },
  "conversational-arabic": {
    "promise": "Practice introductions, ask questions and tell stories in everyday Arabic.",
    "level": "A1 → B1, in three bands",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who wants to speak, and who learns by speaking. Each lesson is built around a situation you will actually meet — a shop, a taxi, a phone call, a doctor's appointment — and the vocabulary and structures come from that situation.",
      "Students who can already read but freeze when they speak are the largest group here. The course gives them a small number of correct patterns and enough repetition to use them without translating in their head."
    ],
    "profiles": [
      "**The learner with vocabulary but no fluency**, who needs to speak from lesson one.",
      "**The traveller** preparing for a trip or a stay in an Arabic-speaking country.",
      "**The parent** who wants to speak a little Arabic at home."
    ],
    "prerequisites": [
      "Band 1: none, though reading the script helps and is taught alongside.",
      "Band 2: can read and form a simple sentence.",
      "Band 3: can hold a short conversation in the present tense."
    ],
    "outcomes": [
      "Produce the sounds English lacks — ح خ ع غ ق ص ض ط ظ — clearly enough to be understood.",
      "Greet, introduce yourself, and ask and answer questions about family, work and study.",
      "Use numbers to a hundred, tell the time, and name the days and months.",
      "Order food, shop, ask a price and handle money in a market or a shop.",
      "Ask for and follow directions, and manage a taxi, a bus and a hotel desk.",
      "Describe a symptom at a pharmacy or a clinic, and make a phone call to book an appointment.",
      "Tell a short story in the past tense with connectors, and give an opinion."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Sounds and greetings",
        "stage": null,
        "lessons": [
          "The sounds English does not have, one at a time",
          "Greetings by time of day, and the reply to each",
          "Courtesy formulas: please, thank you, excuse me, sorry"
        ],
        "checkpoint": "a two-minute greeting exchange with the teacher, no notes."
      },
      {
        "number": "02",
        "title": "Introductions and family",
        "stage": null,
        "lessons": [
          "Name, country, city, work, study",
          "Family members and describing people",
          "The present tense for habitual actions"
        ],
        "checkpoint": "introduce yourself and one family member in eight sentences."
      },
      {
        "number": "03",
        "title": "Numbers, time and money",
        "stage": null,
        "lessons": [
          "One to a hundred; ordinal numbers",
          "Telling the time; days, months and dates",
          "Prices and quantities"
        ],
        "checkpoint": "a role play: arranging a meeting time and agreeing a price."
      },
      {
        "number": "04",
        "title": "Food and shopping",
        "stage": null,
        "lessons": [
          "In a restaurant: ordering, asking what is in a dish, the bill",
          "In a shop: asking for a size, a colour, a different one",
          "Quantities and containers"
        ],
        "checkpoint": "two role plays, one in each setting."
      },
      {
        "number": "05",
        "title": "Travel and directions",
        "stage": null,
        "lessons": [
          "At the airport and the station",
          "Asking the way and understanding the answer",
          "A taxi, a bus, a hotel desk"
        ],
        "checkpoint": "give and follow directions across a simple map, in Arabic."
      },
      {
        "number": "06",
        "title": "Health and appointments",
        "stage": null,
        "lessons": [
          "Symptoms, body parts, the pharmacy",
          "Making and changing an appointment by phone",
          "Polite requests and refusals"
        ],
        "checkpoint": "a phone call to book an appointment, start to finish."
      },
      {
        "number": "07",
        "title": "Telling a story",
        "stage": null,
        "lessons": [
          "The past tense in the first person",
          "Connectors: then, after that, because, but",
          "Giving an opinion and disagreeing politely"
        ],
        "checkpoint": "a three-minute story about something that happened to you."
      }
    ],
    "assessment": [
      "**Every lesson:** you speak first. The teacher notes errors and returns to them after the exercise, not during it.",
      "**Every module:** the role play or checkpoint above."
    ],
    "faq": [
      {
        "q": "I can read but I cannot speak. Will this help?",
        "a": "That is the usual starting point. The course gives you a small set of patterns and makes you use them until they stop needing translation."
      },
      {
        "q": "Are classes one-to-one or in a group?",
        "a": "One-to-one. There is no group class to keep pace with, and no audience while you make mistakes."
      },
      {
        "q": "How much vocabulary will I learn?",
        "a": "About five hundred words and phrases across the three bands, all of them usable in conversation rather than list words. The teacher keeps the list with you."
      },
      {
        "q": "Will it help with the Qur'an?",
        "a": "It helps you follow spoken Arabic and understand common words. Reading the Qur'an needs Tajweed, and understanding it needs **Quranic Arabic**."
      },
      {
        "q": "Can I start at band two?",
        "a": "Yes, after a short spoken placement in the free trial."
      }
    ],
    "seoTitle": "Conversational Arabic Course | The Sheikh Academy",
    "seoDescription": "Speak Arabic from the first lesson: greetings, numbers, shopping, travel, phone calls and telling a story, one-to-one with a teacher. Two free lessons first.",
    "relatedNames": [
      "Arabic for Beginners",
      "Quranic Arabic",
      "Arabic Grammar"
    ],
    "relatedPosts": [
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  "arabic-grammar": {
    "promise": "Build sentences and see how a change in a word ending affects meaning.",
    "level": "A2 → B1",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who can read Arabic and wants to know why a sentence means what it means. It follows the classical curriculum used in seminaries — *al-Ajurrumiyya*, then *Qatr al-Nada* — taught in English, with the grammar of the Qur'an as the working material.",
      "It is not a conversation course and not a vocabulary course. It is the framework that makes both of them stick."
    ],
    "profiles": [
      "**The Qur'anic Arabic student** who wants the full system rather than the parts a verse needs.",
      "**The advanced reciter** who wants to understand the *i'rab* marks in a mushaf.",
      "**The student preparing for further study** in Arabic or Islamic sciences, who needs the classical texts."
    ],
    "prerequisites": [
      "Read and write Arabic script.",
      "A working vocabulary of a few hundred words helps; **Quranic Arabic** or **Arabic for Beginners** provides it."
    ],
    "outcomes": [
      "Explain what *i'rab* is and why the ending of a word carries meaning.",
      "Name the three kinds of word — *ism, fi'l, harf* — and the signs that identify each.",
      "Parse a nominal sentence and a verbal sentence: name every word's role and case.",
      "Use the *marfu'at*, *mansubat* and *majrurat* correctly, and explain each case's trigger.",
      "Handle *idafa*, the *kana* and *inna* families, and the conditional sentence.",
      "Conjugate sound and weak verbs in the past, present and imperative, and form the masdar and the participles.",
      "Parse verses of the Qur'an and a hadith, and read an unvocalised classical sentence with a dictionary."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Why grammar",
        "stage": "Stage one — al-Ajurrumiyya",
        "lessons": [
          "*I'rab*: the ending as a signal of the word's job",
          "A word's role before its meaning: \"the man hit the boy\" and its reverse",
          "How Arabic signals role with a vowel, where English uses word order"
        ],
        "checkpoint": "read two sentences that differ only in endings and explain the difference."
      },
      {
        "number": "02",
        "title": "The three kinds of word",
        "stage": "Stage one — al-Ajurrumiyya",
        "lessons": [
          "*Ism*, *fi'l*, *harf*: definitions and signs",
          "The signs of a noun: the definite article, tanween, a preposition before it",
          "The signs of a verb: the tense markers, the subject suffix",
          "The particles that do no work of their own"
        ],
        "checkpoint": "classify thirty words from a page of the mushaf."
      },
      {
        "number": "03",
        "title": "The marfu'at",
        "stage": "Stage one — al-Ajurrumiyya",
        "lessons": [
          "The *fa'il*: the doer",
          "The *mubtada'* and the *khabar*",
          "The *na'ib al-fa'il* in the passive"
        ],
        "checkpoint": "parse ten nominal sentences."
      },
      {
        "number": "04",
        "title": "The mansubat",
        "stage": "Stage one — al-Ajurrumiyya",
        "lessons": [
          "The *maf'ul bihi*: the object",
          "The *maf'ul mutlaq*, the *zarf*, the *hal*, the *tamyiz*",
          "The *khabar* of *kana* and the *ism* of *inna*"
        ],
        "checkpoint": "parse ten verbal sentences and name each object type."
      },
      {
        "number": "05",
        "title": "The majrurat",
        "stage": "Stage one — al-Ajurrumiyya",
        "lessons": [
          "After a preposition",
          "The *mudaf ilayh*",
          "*Idafa* in depth: definiteness, word order, what cannot be separated"
        ],
        "checkpoint": "build and parse fifteen *idafa* constructions."
      },
      {
        "number": "06",
        "title": "The two sentences",
        "stage": "Stage one — al-Ajurrumiyya",
        "lessons": [
          "The nominal sentence and its order",
          "The verbal sentence and the agreement between verb and subject",
          "The *kana* family and the *inna* family",
          "The conditional sentence"
        ],
        "checkpoint": "transform five sentences between the two patterns without changing the meaning."
      },
      {
        "number": "07",
        "title": "Sarf: the root and the form",
        "stage": "Stage two — Qatr al-Nada and sarf",
        "lessons": [
          "The root, the *wazn*, and the ten verb forms",
          "What each form adds: causation, reflexivity, seeking, participation",
          "The masdar, the active participle, the passive participle",
          "The weak verbs, and why they change shape"
        ],
        "checkpoint": "conjugate twenty verbs and name the form of each."
      },
      {
        "number": "08",
        "title": "Applied i'rab",
        "stage": "Stage two — Qatr al-Nada and sarf",
        "lessons": [
          "Parsing verses of the Qur'an",
          "Parsing a hadith",
          "Reading an unvocalised classical sentence with a dictionary"
        ],
        "checkpoint": "a full parse of one page, written, discussed in the lesson."
      }
    ],
    "assessment": [
      "**Every lesson:** you parse aloud; the teacher corrects the role, not only the case.",
      "**Every module:** the checkpoint above, written or oral."
    ],
    "faq": [
      {
        "q": "Do I have to memorise the Ajurrumiyya?",
        "a": "You will memorise the definitions and the lists of signs, which is the part that makes parsing possible. Memorising the whole matn is a tradition in seminaries, not a requirement here."
      },
      {
        "q": "Is this classical or modern grammar?",
        "a": "The classical framework — the one used to read the Qur'an and the classical texts — taught in English, with modern exercises."
      },
      {
        "q": "Do I need vocabulary first?",
        "a": "You need enough vocabulary to read the example sentences. If you are starting from zero, take **Arabic for Beginners** first and run this alongside **Quranic Arabic**."
      },
      {
        "q": "Will this make me speak better?",
        "a": "It makes you accurate, not fluent. Fluency comes from **Conversational Arabic**; the two work well together."
      }
    ],
    "seoTitle": "Arabic Grammar Course | The Sheikh Academy",
    "seoDescription": "Learn Arabic grammar properly: i'rab, the three cases, sentence structure and sarf, through al-Ajurrumiyya and the grammar of the Quran. One-to-one, taught in English.",
    "relatedNames": [
      "Quranic Arabic",
      "Arabic for Beginners",
      "Quranic Tafsir"
    ],
    "relatedPosts": [
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  "arabic-calligraphy": {
    "promise": "Practice pen strokes, letter shapes and spacing to develop a steady hand.",
    "level": "open, no Arabic required",
    "recommendedFrequency": 1,
    "whoFor": [
      "This course is for anyone who wants to write Arabic beautifully, whether or not they can read it. It is a skill course: the letters are learned as shapes first, and reading follows.",
      "Students arrive for different reasons — a love of the script, a wish to write a gift, a designer adding a hand, or a teacher who wants a better hand on the board. All of them need the same foundation: the pen, the proportion, and repetition."
    ],
    "profiles": [
      "**The complete beginner** with no Arabic, learning the letters as forms.",
      "**The Arabic student** who reads well and writes badly.",
      "**The designer or teacher** who wants a usable hand for work."
    ],
    "prerequisites": [
      "None. Materials are needed from the first lesson — see the FAQ."
    ],
    "outcomes": [
      "Cut, hold and control a *qalam*, and explain what the angle of the pen does to the stroke.",
      "Explain the *nuqta* system of proportion and measure a letter against it.",
      "Write all the letters of the chosen hand in isolated form, at a consistent size.",
      "Join letters correctly, including the ligatures that change a shape — *lam-alif* above all.",
      "Lay out a short phrase with correct spacing, baseline and margins.",
      "Name the three classical masters of the proportioned script and what each changed.",
      "Produce one finished piece, from draft to final."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Tools and posture",
        "stage": null,
        "lessons": [
          "The *qalam*: cutting the nib, the angle, the two edges",
          "Ink, paper and the surface underneath",
          "Sitting, the arm, the wrist, and how far the hand travels"
        ],
        "checkpoint": "cut a nib and produce ten identical strokes."
      },
      {
        "number": "02",
        "title": "The nuqta and proportion",
        "stage": null,
        "lessons": [
          "The dot as the unit of measure",
          "Letter heights and widths in dots",
          "Ibn Muqla, Ibn al-Bawwab and Yaqut al-Musta'simi, and the system they built"
        ],
        "checkpoint": "measure five letters and redraw them at the correct proportion."
      },
      {
        "number": "03",
        "title": "Letter families, part one",
        "stage": null,
        "lessons": [
          "Alif, ba, ta, tha",
          "Jim, ha, kha",
          "Isolated forms, drawn slowly and repeated"
        ],
        "checkpoint": "a page of each letter, consistent in size."
      },
      {
        "number": "04",
        "title": "Letter families, part two",
        "stage": null,
        "lessons": [
          "Dal, dhal, ra, zay",
          "Sin, shin, sad, dad"
        ],
        "checkpoint": "a page of each, and a comparison against the model."
      },
      {
        "number": "05",
        "title": "Letter families, part three",
        "stage": null,
        "lessons": [
          "Ta, za, 'ayn, ghayn",
          "Fa, qaf, kaf, lam",
          "Mim, nun, ha, waw, ya"
        ],
        "checkpoint": "the full alphabet, one page, one size."
      },
      {
        "number": "06",
        "title": "Joining and ligatures",
        "stage": null,
        "lessons": [
          "The joins that keep a shape and the joins that change one",
          "*Lam-alif* and the other obligatory ligatures",
          "Writing words, then a short phrase"
        ],
        "checkpoint": "write five words without a break in the flow."
      },
      {
        "number": "07",
        "title": "Composition",
        "stage": null,
        "lessons": [
          "The baseline, the margins, the space between words",
          "Balancing a phrase on the page",
          "A finished piece: draft, correction, final"
        ],
        "checkpoint": "one finished piece, signed and dated."
      }
    ],
    "assessment": [
      "**Every lesson:** your work from the week is reviewed stroke by stroke against the model, then the new letters are demonstrated and copied in the lesson.",
      "**Every module:** the checkpoint page."
    ],
    "faq": [
      {
        "q": "What materials do I need?",
        "a": "A calligraphy pen or a *qalam*, ink, and smooth paper. For the first two lessons a broad marker and plain paper are enough — do not buy a set before the teacher has seen your hand."
      },
      {
        "q": "Can calligraphy be taught online?",
        "a": "Yes, with a camera over the paper. The teacher needs to see your hand and the nib, and you need to see the demonstration from above. The academy will tell you how to set the camera before the first lesson."
      },
      {
        "q": "Do I need to read Arabic?",
        "a": "No. You will learn the letters as shapes and their names, and reading comes with them."
      },
      {
        "q": "Is this a religious art?",
        "a": "It is the art of the Arabic script. The course covers its history and the etiquette of writing Qur'anic text, but it does not require memorisation and it is open to anyone."
      },
      {
        "q": "How much practice between lessons?",
        "a": "Fifteen to twenty minutes a day, five days a week. Calligraphy is learned in the hand, not in the lesson."
      }
    ],
    "seoTitle": "Arabic Calligraphy Course | The Sheikh Academy",
    "seoDescription": "Learn Arabic calligraphy online, one-to-one: the qalam, the nuqta system of proportion, every letter, joining and a finished piece. No Arabic needed to start.",
    "relatedNames": [
      "Arabic for Beginners",
      "Arabic Grammar"
    ],
    "relatedPosts": [
      "the-role-of-arabic-in-understanding-islam"
    ]
  },
  "islamic-studies-program": {
    "promise": "Explore belief, worship and character through questions from daily life.",
    "level": "Stage 1 → Stage 2",
    "recommendedFrequency": 2,
    "whoFor": [
      "This is the map course. It covers the ground a Muslim needs in order to know what they do not yet know: what we believe, how we worship, where the Qur'an came from, how the Prophet's life is studied, what a hadith is, and how character is taught in the tradition. Each part is opened properly here and can be studied in depth afterwards.",
      "It is written for adults who came to the practice without a structured education in it, and for parents who are teaching children at home and want the framework before the detail."
    ],
    "profiles": [
      "**The new Muslim** building a foundation in the right order.",
      "**The adult raised in the practice** who can pray but cannot explain why.",
      "**The parent** who wants a map before teaching a child."
    ],
    "prerequisites": [
      "None. English is the language of instruction."
    ],
    "outcomes": [
      "Explain the six articles of faith and the five pillars, and how each pillar is practised.",
      "Describe how the Islamic sciences relate: *aqidah*, *fiqh*, *tafsir*, *hadith*, *seerah* and *akhlaq*.",
      "Perform *wudu* and a basic prayer correctly, and know where the detail is studied.",
      "Explain how the Qur'an was revealed, compiled and arranged, and use a translation with its etiquette.",
      "Place the main events of the Prophet's life in order.",
      "Read a hadith and say what it is, who reported it, and what it can and cannot establish.",
      "Check a religious claim you meet online against a source before repeating it."
    ],
    "modules": [
      {
        "number": "01",
        "title": "The foundations in one map",
        "stage": null,
        "lessons": [
          "The six articles of faith and the five pillars",
          "How the sciences fit together, and which one answers which question",
          "The difference between what every Muslim must know and what a specialist studies"
        ],
        "checkpoint": "draw the map and explain it aloud."
      },
      {
        "number": "02",
        "title": "Worship in practice",
        "stage": null,
        "lessons": [
          "Purification: what it is for, and when it is broken",
          "Prayer: the shape of a unit, and what is obligatory in it",
          "Fasting, zakat and hajj: what each requires, in outline"
        ],
        "checkpoint": "a walk-through of *wudu* and one prayer with the teacher."
      },
      {
        "number": "03",
        "title": "The Qur'an",
        "stage": null,
        "lessons": [
          "Revelation, and what \"revealed\" means",
          "How the text was collected and arranged",
          "The structure of a surah, and how to use a translation",
          "The etiquette of reading and handling the mushaf"
        ],
        "checkpoint": "read a page of a translation and describe the passage's argument."
      },
      {
        "number": "04",
        "title": "The Prophet's life",
        "stage": null,
        "lessons": [
          "Mecca before the mission",
          "The mission, the migration, and the community in Medina",
          "The farewell, and what was left behind"
        ],
        "checkpoint": "a timeline with ten events and their significance."
      },
      {
        "number": "05",
        "title": "Hadith and sunnah",
        "stage": null,
        "lessons": [
          "What a hadith is: chain and text",
          "How the collections were made",
          "Reading one hadith with a commentary"
        ],
        "checkpoint": "take one hadith, name its source, and summarise its meaning."
      },
      {
        "number": "06",
        "title": "Character and daily life",
        "stage": null,
        "lessons": [
          "Honesty, speech and the tongue",
          "Parents, family and neighbours",
          "Money, work and what belongs to whom"
        ],
        "checkpoint": "one text per topic, and one habit to change."
      },
      {
        "number": "07",
        "title": "Questions of the modern world",
        "stage": null,
        "lessons": [
          "How to ask a scholar, and how to weigh an answer",
          "Why a fatwa is tied to a situation",
          "Where a course like this stops, and a specialist begins"
        ],
        "checkpoint": "write one question properly, in the form a scholar can answer."
      }
    ],
    "assessment": [
      "**Every lesson:** you explain last week's material in your own words before new material begins.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "Is this course for new Muslims?",
        "a": "Yes, and for anyone who practises without having studied the foundations in order. It assumes no background."
      },
      {
        "q": "Do I need Arabic?",
        "a": "No. Sources are read in translation, with the Arabic quoted where a word matters."
      },
      {
        "q": "How does this relate to the other courses?",
        "a": "This is the map. **Islamic Beliefs**, **Fiqh of Worship**, **Hadith Studies**, **Prophetic Seerah** and **Quranic Tafsir** each take one part of the map and study it properly."
      },
      {
        "q": "Can I take this alongside Fiqh of Worship?",
        "a": "Yes, and many students do: this course gives the frame, and the fiqh course gives the practice."
      }
    ],
    "seoTitle": "Islamic Studies Program | The Sheikh Academy",
    "seoDescription": "A structured foundation in Islam: belief, worship, the Quran, the Prophet's life, hadith and character, taught one-to-one in English. Two free lessons first.",
    "relatedNames": [
      "Islamic Beliefs",
      "Fiqh of Worship",
      "Prophetic Seerah"
    ],
    "relatedPosts": [
      "the-importance-of-teaching-islam-to-non-arabic-speakers",
      "balancing-faith-and-modern-life-through-islamic-teachings"
    ]
  },
  "islamic-beliefs": {
    "promise": "Study the foundations of faith and discuss questions about Aqidah.",
    "level": "Stage 2",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who wants to know what Muslims believe and why, with the arguments rather than only the conclusions. It reads the classical creeds with a commentary and takes objections seriously.",
      "It is not a debating club and it is not a devotional reading circle. Students are expected to state a position, give its evidence, and say where their certainty ends."
    ],
    "profiles": [
      "**The student with questions** who has never had them addressed directly.",
      "**The parent** who is asked \"why\" by a child and wants a real answer.",
      "**The student going on to further study**, who needs the vocabulary and the texts."
    ],
    "prerequisites": [
      "None formally. **Islamic Studies Program** is a useful foundation but not required."
    ],
    "outcomes": [
      "Explain the three categories of *tawhid* and how they relate.",
      "State the six articles of faith and the evidence given for each.",
      "Describe how the classical schools of theology approached the divine attributes, and why they differed.",
      "Explain prophethood, the role of miracles, and the finality of the prophetic mission.",
      "Explain *qadar* alongside human responsibility, and describe the positions taken on it.",
      "Describe what the texts say about the hereafter, and where they are silent.",
      "Answer two common objections to belief with evidence, and without hostility."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Sources and method",
        "stage": null,
        "lessons": [
          "Revelation and reason, and the limits of each",
          "Certainty, probability and opinion in matters of belief",
          "How the early scholars argued, and what they refused to argue about"
        ],
        "checkpoint": "classify ten statements as certain, probable or opinion, and say why."
      },
      {
        "number": "02",
        "title": "Tawhid",
        "stage": null,
        "lessons": [
          "*Tawhid al-rububiyya*: lordship",
          "*Tawhid al-uluhiyya*: worship, and why it is the heart of the matter",
          "*Al-asma' wa al-sifat*: the names and attributes, and the rules for speaking about them",
          "*Shirk*: its categories, and the difference between the major and the minor"
        ],
        "checkpoint": "explain the three categories using three verses each."
      },
      {
        "number": "03",
        "title": "The pillars of faith",
        "stage": null,
        "lessons": [
          "Belief in Allah, and what it entails",
          "The angels, and the books",
          "The messengers, and why they were sent",
          "The last day",
          "*Qadar*, introduced"
        ],
        "checkpoint": "one paragraph of evidence for each pillar."
      },
      {
        "number": "04",
        "title": "Prophethood",
        "stage": null,
        "lessons": [
          "Why revelation needs a human carrier",
          "The attributes of a prophet",
          "Miracles and their function",
          "The finality of prophethood, and what it means for later claims"
        ],
        "checkpoint": "explain why a miracle is evidence, and to whom."
      },
      {
        "number": "05",
        "title": "Qadar and responsibility",
        "stage": null,
        "lessons": [
          "The texts on decree",
          "The positions of the schools, and what each was trying to protect",
          "How to hold decree and accountability together without losing one"
        ],
        "checkpoint": "answer the question \"if everything is decreed, why am I blamed?\" in writing."
      },
      {
        "number": "06",
        "title": "The hereafter",
        "stage": null,
        "lessons": [
          "Death, the grave and the questioning",
          "Resurrection and the gathering",
          "Judgement, the scale, and the bridge",
          "Paradise and hell: what is said, and what is not"
        ],
        "checkpoint": "a summary that separates the agreed from the disputed."
      },
      {
        "number": "07",
        "title": "Questions and objections",
        "stage": null,
        "lessons": [
          "The problem of suffering",
          "\"Why does God need worship?\"",
          "Science and revelation: where they meet and where they do not",
          "How to answer, and when to say \"I do not know\""
        ],
        "checkpoint": "a written answer to one objection, with sources."
      }
    ],
    "assessment": [
      "**Every lesson:** you state the position before the teacher explains it, so that gaps show early.",
      "**Every module:** the checkpoint above, written or oral."
    ],
    "faq": [
      {
        "q": "Is this course polemical?",
        "a": "No. It teaches the positions and their evidence, including the positions the academy does not hold, and it expects students to argue fairly."
      },
      {
        "q": "Do I need Arabic?",
        "a": "No. The creeds are read in translation with the Arabic alongside, and the key terms are taught in both."
      },
      {
        "q": "Will we compare Islam with other religions?",
        "a": "No. This is Islamic theology. Comparative religion is a separate field."
      },
      {
        "q": "Can I bring hard questions?",
        "a": "Yes. The last module exists for them, and \"I do not know\" is an acceptable answer in the room."
      },
      {
        "q": "Do I need to have taken Islamic Studies Program?",
        "a": "No, but it helps. If you are starting from very little, take that course first."
      }
    ],
    "seoTitle": "Islamic Beliefs (Aqidah) Course | The Sheikh Academy",
    "seoDescription": "Study Islamic belief with a teacher: tawhid, the pillars of faith, prophethood, qadar and the hereafter, read through the classical creeds. Questions are welcome.",
    "relatedNames": [
      "Islamic Studies Program",
      "Fiqh of Worship",
      "Hadith Studies"
    ],
    "relatedPosts": [
      "balancing-faith-and-modern-life-through-islamic-teachings"
    ]
  },
  "hadith-studies": {
    "promise": "Read selected sayings of the Prophet and discuss how to put them into practice.",
    "level": "Stage 2 → Stage 3",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who wants to know where a hadith comes from and whether it can be relied on. It teaches the science of the chain and the text — *mustalah al-hadith* — through the classical primer *Nukhbat al-Fikr* and its commentary, with practice on real reports.",
      "The second half of the course is practical: how to find a hadith, how to find its grading, and how to check a report before sharing it."
    ],
    "profiles": [
      "**The student who reads hadith** in translation and wants to know what a grading means.",
      "**The teacher or khutbah writer** who needs a reliable method and references.",
      "**The reader who shares what they find online**, and wants to stop sharing weak reports."
    ],
    "prerequisites": [
      "Read Arabic script. Translations are provided, but the terminology is Arabic.",
      "**Islamic Studies Program** or equivalent background in the basics."
    ],
    "outcomes": [
      "Define *sunnah*, *hadith*, *khabar* and *athar*, and distinguish chain from text.",
      "Describe how the hadith were preserved, collected and arranged, and name the six books and their methods.",
      "Explain the conditions of a sound chain: continuity, integrity, precision, and freedom from anomaly and hidden defect.",
      "Classify a report by number of chains and by strength, and say what each classification can and cannot establish.",
      "Find a hadith in a takhrij reference and compare the gradings given by different scholars.",
      "Read a hadith with a commentary and explain the ruling a scholar derived from it, and how.",
      "Recognise the signs of a fabricated report and check a viral hadith before repeating it."
    ],
    "modules": [
      {
        "number": "01",
        "title": "What a hadith is",
        "stage": null,
        "lessons": [
          "*Sunnah*, *hadith*, *khabar*, *athar*",
          "The chain (*isnad*) and the text (*matn*)",
          "Why the chain is part of the religion, and who said so"
        ],
        "checkpoint": "take three reports and separate chain from text."
      },
      {
        "number": "02",
        "title": "How the hadith were preserved",
        "stage": null,
        "lessons": [
          "Memorisation and the written record",
          "The early collections and the age of the written compilations",
          "The six books and the method of each",
          "The *Muwatta'* and the *Musnad*"
        ],
        "checkpoint": "a one-page comparison of two collections' methods."
      },
      {
        "number": "03",
        "title": "The science of the chain",
        "stage": null,
        "lessons": [
          "*'Ilm al-rijal*: the biographies and how they were compiled",
          "*Jarh wa ta'dil*: criticism and accreditation",
          "The five conditions of a sound report"
        ],
        "checkpoint": "look up two narrators and summarise what the critics said."
      },
      {
        "number": "04",
        "title": "Terminology",
        "stage": null,
        "lessons": [
          "*Sahih*, *hasan*, *da'if*, and the levels between",
          "*Mutawatir* and *ahad*, and what certainty each yields",
          "The hidden defect (*'illah*) and the anomalous report (*shadh*)",
          "What a grading means, and what it does not"
        ],
        "checkpoint": "classify ten reports with a reason for each."
      },
      {
        "number": "05",
        "title": "Takhrij in practice",
        "stage": null,
        "lessons": [
          "Finding a hadith by text or by topic",
          "Finding its gradings, and reading more than one",
          "Citing a hadith properly in a lesson or an article"
        ],
        "checkpoint": "a full takhrij of one hadith, with sources."
      },
      {
        "number": "06",
        "title": "Hadith and fiqh",
        "stage": null,
        "lessons": [
          "How a ruling is derived from a text",
          "The difference between what the text says and what a scholar infers",
          "Abrogation, and the reports that qualify others"
        ],
        "checkpoint": "one hadith, two scholars, two rulings — and why."
      },
      {
        "number": "07",
        "title": "Fabrication and the internet",
        "stage": null,
        "lessons": [
          "The signs of a fabricated report",
          "Why weak reports spread, and what they cost",
          "A checking routine you can use in two minutes"
        ],
        "checkpoint": "check three viral reports and report the verdicts."
      }
    ],
    "assessment": [
      "**Every lesson:** you bring a report and defend its classification.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "Do I need Arabic?",
        "a": "You need to read the script and handle the terminology. Texts are provided in translation with the Arabic alongside, and the key terms are learned in Arabic because the science is built on them."
      },
      {
        "q": "Will I be able to grade hadith myself at the end?",
        "a": "No. You will be able to read a grading, understand what it rests on, and weigh two scholars' verdicts. Independent grading needs years in the biographical and critical sciences."
      },
      {
        "q": "Which collections do you study?",
        "a": "The six books, with the *Muwatta'* and the *Musnad*, plus *Riyad al-Salihin* for practice."
      },
      {
        "q": "How do I check a hadith I see online?",
        "a": "That is the last module. You will leave with a routine: find the source, find the grading, check who graded it, and do not share what you cannot source."
      }
    ],
    "seoTitle": "Hadith Studies Course | The Sheikh Academy",
    "seoDescription": "Learn how hadith are preserved, classified and checked: isnad, narrator criticism, the six books, takhrij and how to spot a fabricated report. One-to-one, in English.",
    "relatedNames": [
      "Prophetic Seerah",
      "Islamic Beliefs",
      "Fiqh of Worship"
    ],
    "relatedPosts": [
      "the-importance-of-teaching-islam-to-non-arabic-speakers",
      "balancing-faith-and-modern-life-through-islamic-teachings"
    ]
  },
  "prophetic-seerah": {
    "promise": "Follow the life of Prophet Muhammad and reflect on the choices he made.",
    "level": "Stage 1 → Stage 2",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course follows the life of the Prophet Muhammad ﷺ in order, from the world he was born into to the community he left behind. It is a history course with a purpose: to understand why each decision was made, in the situation it was made in.",
      "Students are asked to read sources, not only listen to stories, and to notice the difference between what is established and what is repeated."
    ],
    "profiles": [
      "**The adult** who knows the stories but not the order or the reasons.",
      "**The parent** who wants to tell a child the life properly.",
      "**The student preparing to teach** who needs the sources and the chronology."
    ],
    "prerequisites": [
      "None. Reading a translation of the sources is part of the course."
    ],
    "outcomes": [
      "Narrate the life in order, with the key dates and places.",
      "Name the main sources and describe the reliability of each.",
      "Explain the Constitution of Medina and the treaty of Hudaybiyya, and what each achieved.",
      "Analyse a decision in its context rather than by its outcome.",
      "Distinguish an established report from a popular but weak story.",
      "Describe the Prophet's character through specific incidents, not general praise.",
      "Draw a lesson for a present situation without overreaching."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Sources and method",
        "stage": null,
        "lessons": [
          "Ibn Ishaq through Ibn Hisham, al-Waqidi, Ibn Sa'd, al-Tabari",
          "The difference between a historical report and a legal hadith",
          "How to weigh a report, and when to say \"the sources differ\""
        ],
        "checkpoint": "compare two sources on one event."
      },
      {
        "number": "02",
        "title": "Arabia before Islam",
        "stage": null,
        "lessons": [
          "The tribes and the town",
          "Mecca: the sanctuary, the trade, the year of the elephant",
          "The neighbouring empires, and the world the message entered"
        ],
        "checkpoint": "a map and a paragraph on Mecca's position in 570."
      },
      {
        "number": "03",
        "title": "Birth to prophethood",
        "stage": null,
        "lessons": [
          "Childhood, and the care of Halimah",
          "The first journey and the reputation that followed",
          "The rebuilding of the Ka'ba",
          "The retreat to Hira"
        ],
        "checkpoint": "the first forty years in ten lines."
      },
      {
        "number": "04",
        "title": "The Makkan mission",
        "stage": null,
        "lessons": [
          "The first revelation, and the pause after it",
          "The first Muslims and the years of quiet teaching",
          "Persecution, the boycott, and the migration to Abyssinia",
          "The Isra' and Mi'raj",
          "The pledges of Aqaba"
        ],
        "checkpoint": "a timeline of the Makkan period with the turning points marked."
      },
      {
        "number": "05",
        "title": "The Hijra and the Medinan state",
        "stage": null,
        "lessons": [
          "The migration and its planning",
          "The mosque, and the brotherhood between the migrants and the helpers",
          "The Constitution of Medina: what it granted and to whom",
          "The change of qibla"
        ],
        "checkpoint": "summarise the Constitution's main clauses."
      },
      {
        "number": "06",
        "title": "Treaties and expeditions",
        "stage": null,
        "lessons": [
          "Badr, and what it changed",
          "Uhud, and what it taught",
          "The Trench, and the cost of the siege",
          "Hudaybiyya, and why a concession became a victory",
          "The conquest of Mecca, Hunayn and Tabuk"
        ],
        "checkpoint": "analyse one treaty and one battle in their context."
      },
      {
        "number": "07",
        "title": "The farewell",
        "stage": null,
        "lessons": [
          "The farewell pilgrimage and the sermon",
          "The final days",
          "The household and the companions"
        ],
        "checkpoint": "the sermon's main points, in your own words."
      },
      {
        "number": "08",
        "title": "Reading the Seerah today",
        "stage": null,
        "lessons": [
          "Leadership, patience and community in the life",
          "The misreadings that turn the life into politics",
          "What a lesson can carry, and what it cannot"
        ],
        "checkpoint": "one present-day question, answered from a specific incident."
      }
    ],
    "assessment": [
      "**Every lesson:** you retell the previous session's events from memory before new material.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "Do I need Arabic?",
        "a": "No. The sources are read in translation, with the Arabic quoted where a phrase matters."
      },
      {
        "q": "Is this a history course or a religious one?",
        "a": "Both. The method is historical — sources, dates, context — and the purpose is guidance, which is why the course asks what a decision teaches, not only when it happened."
      },
      {
        "q": "Will you cover the battles in detail?",
        "a": "The major ones, with their causes, context and consequences. This is not a military history course, and tactics are not the point."
      },
      {
        "q": "Are the miracles covered?",
        "a": "Yes, as the sources report them, with the difference between what is established and what is repeated in popular retellings."
      },
      {
        "q": "How is this different from Islamic Studies Program?",
        "a": "That course gives the life in one module as part of a map. This one studies it as a subject, over a full course."
      },
      {
        "q": "Can my child take this?",
        "a": "The course is written for adults and older teenagers. For younger children, **Quran for Kids** and the family material in **Islamic Studies Program** are the better start."
      }
    ],
    "seoTitle": "Prophetic Seerah Course | The Sheikh Academy",
    "seoDescription": "Study the life of Prophet Muhammad in order, from the sources: Mecca, the Hijra, the Medinan state, the treaties, and the farewell. One-to-one, in English.",
    "relatedNames": [
      "Hadith Studies",
      "Islamic Studies Program",
      "Quranic Tafsir"
    ],
    "relatedPosts": [
      "balancing-faith-and-modern-life-through-islamic-teachings",
      "the-importance-of-teaching-islam-to-non-arabic-speakers"
    ]
  },
  "fiqh-of-worship": {
    "promise": "Work through the steps of purification, prayer and fasting with your teacher.",
    "level": "Stage 1 → Stage 2",
    "recommendedFrequency": 2,
    "whoFor": [
      "This course is for a student who wants to worship correctly and to know why each step is required. It works through purification, prayer, fasting, zakat and hajj in order, with the evidence for each ruling and the points where the schools differ.",
      "It is practical. You will perform *wudu* and a prayer in front of the teacher, and correct what is wrong."
    ],
    "profiles": [
      "**The adult who prays** but has never had the rules checked.",
      "**The new Muslim** learning to pray properly for the first time.",
      "**The parent** who needs to teach a child and wants to be sure of the rules."
    ],
    "prerequisites": [
      "None. A copy of the course text is useful but not required."
    ],
    "outcomes": [
      "Perform *wudu* and *ghusl* correctly, and explain what invalidates each.",
      "Identify the obligations and the *sunan* of the prayer, and correct the most common errors.",
      "Know the rules of the congregation, *jumu'a*, travel and illness, including praying seated.",
      "Explain what invalidates a fast, who is excused, and what is owed when a fast is missed.",
      "Calculate zakat on cash, gold and business stock at a basic level, and name the eight recipients.",
      "Describe the rites of hajj and umra in order, and what a pilgrim must know before going.",
      "Name where the four schools differ on a given act of worship, and why the difference exists."
    ],
    "modules": [
      {
        "number": "01",
        "title": "Sources and method",
        "stage": null,
        "lessons": [
          "Qur'an, sunnah, consensus and analogy",
          "How the four schools formed, and what following one means",
          "Why the schools differ, and why the difference is not a scandal"
        ],
        "checkpoint": "explain one difference between two schools and its cause."
      },
      {
        "number": "02",
        "title": "Purification",
        "stage": null,
        "lessons": [
          "*Wudu*: conditions, obligations, *sunan*, invalidators",
          "*Ghusl*: when it is required and how it is done",
          "*Tayammum*: when it replaces water",
          "Menstruation and post-natal bleeding: what is suspended and what resumes",
          "Impurities, and what to do about them in a home"
        ],
        "checkpoint": "perform *wudu* and *ghusl* in front of the teacher, explaining each step."
      },
      {
        "number": "03",
        "title": "Prayer",
        "stage": null,
        "lessons": [
          "The times, and the *adhan*",
          "The conditions before prayer",
          "The parts (*arkan*) and the *sunan*",
          "*Sujud al-sahw*: what to do when you make a mistake",
          "The congregation, *jumu'a*, travel and illness",
          "Praying seated or lying down"
        ],
        "checkpoint": "pray one complete prayer aloud with the teacher correcting."
      },
      {
        "number": "04",
        "title": "Fasting",
        "stage": null,
        "lessons": [
          "Ramadan: who must fast and who is excused",
          "What invalidates a fast and what does not",
          "Making up a fast, and *fidyah*",
          "*I'tikaf* and the night prayer"
        ],
        "checkpoint": "ten scenarios, answered with the ruling and the reason."
      },
      {
        "number": "05",
        "title": "Zakat",
        "stage": null,
        "lessons": [
          "*Nisab*, and the lunar year",
          "Zakat on cash, gold, silver, business stock and livestock",
          "The eight recipients",
          "*Zakat al-fitr*",
          "Common calculation errors"
        ],
        "checkpoint": "calculate zakat on three worked examples."
      },
      {
        "number": "06",
        "title": "Hajj and umra",
        "stage": null,
        "lessons": [
          "The rites in order",
          "The conditions and the *ihram*",
          "What a pilgrim must learn before going",
          "Common mistakes, and what they cost"
        ],
        "checkpoint": "a walk-through of the rites from memory."
      },
      {
        "number": "07",
        "title": "The practical clinic",
        "stage": null,
        "lessons": [
          "Your own questions, answered with evidence",
          "Where the schools differ on what you asked",
          "When to stop and ask a mufti"
        ],
        "checkpoint": "three questions you brought, answered and sourced."
      }
    ],
    "assessment": [
      "**Every lesson:** you perform what you learned last week, in front of the teacher.",
      "**Every module:** the checkpoint above."
    ],
    "faq": [
      {
        "q": "I am a new Muslim. Where do I start?",
        "a": "Here, for the practice, and **Islamic Studies Program** for the frame. Many students take both at once."
      },
      {
        "q": "Are women's rulings covered?",
        "a": "Yes: purification, prayer, fasting and hajj, including the rulings specific to women, and you may request a female teacher."
      },
      {
        "q": "Will this be enough to lead a congregation?",
        "a": "It covers what you need to pray correctly and to teach a family. Leading others and answering their questions needs more than one course."
      }
    ],
    "seoTitle": "Fiqh of Worship Course | The Sheikh Academy",
    "seoDescription": "Learn the fiqh of purification, prayer, fasting, zakat and hajj with a teacher who checks your practice, one-to-one and in English. Two free lessons first.",
    "relatedNames": [
      "Islamic Beliefs",
      "Islamic Studies Program",
      "Hadith Studies"
    ],
    "relatedPosts": [
      "balancing-faith-and-modern-life-through-islamic-teachings"
    ]
  }
};
