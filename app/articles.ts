import type { SceneArt } from "./media";

export const siteOrigin = "https://thesheikhacademy.com";

export interface ArticleItem {
  slug: string;
  title: string;
  originalDate: string;
  category: string;
  art: Exclude<SceneArt, "hero">;
  excerpt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
}

// Original permalinks, titles and dates are recorded in planning/legacy-articles.json.
// These are new editions based on the subjects of the archived posts.
export const articles: readonly ArticleItem[] = [
  {
    slug: "the-quran-light-of-life-and-guide-for-humanity",
    title: "The Quran: Light of Life and Guide for Humanity",
    originalDate: "2025-01-21",
    category: "Quran Studies",
    art: "meaning",
    excerpt: "Follow one verse from your morning reading into a real decision.",
    intro: "Imagine reading about honesty in the morning and discovering an error in your favor on a receipt that afternoon. The moment you decide whether to speak up is a moment to remember what you read.",
    sections: [
      {
        heading: "What do we ask for in Al-Fatihah?",
        paragraphs: [
          "In the opening chapter of the Quran, we ask Allah to guide us along the straight path. We return to that request in prayer, even on days when we think we know exactly what to do. It gives us a reason to look again at familiar choices.",
          "Take the receipt. We might tell ourselves that the shop will barely notice the difference. A better question is whether we would have pointed out the mistake if we had paid too much.",
        ],
      },
      {
        heading: "Read the verses around it",
        paragraphs: [
          "Start with a short passage. Read it aloud, look at a translation you understand and see who is being addressed. Read a little further to find out what happens next. A sentence that sounds simple on its own often carries more meaning in its setting.",
          "If a word or an instruction puzzles you, write down the verse number. A teacher can help you distinguish the meaning of the passage from your own first impression.",
        ],
      },
      {
        heading: "Return to the same passage tonight",
        paragraphs: [
          "Keep a bookmark where you began. Before bed, reread the passage and recall one choice you made during the day. What did you notice in the words this time? Bring that observation to your next lesson, alongside any question you still have.",
        ],
      },
    ],
  },
  {
    slug: "balancing-faith-and-modern-life-through-islamic-teachings",
    title: "Balancing Faith and Modern Life Through Islamic Teachings",
    originalDate: "2025-01-15",
    category: "Islamic Studies",
    art: "islam",
    excerpt: "Make room for prayer, family and study in a busy week.",
    intro: "A timetable looks tidy until a meeting runs late, the school calls and a journey takes twice as long as expected. How can we protect time for worship when the shape of the day keeps changing?",
    sections: [
      {
        heading: "Plan around a real day",
        paragraphs: [
          "Look at yesterday’s calendar. Mark the times you were travelling, working or caring for someone. Now look at the prayer times in your area. Where did you feel rushed? Choose one point of friction to address before tomorrow.",
          "For a student, that might mean finding a quiet place near the lecture hall. For someone working shifts, it could mean speaking to a colleague about covering a short break. Check the times again as the seasons change.",
        ],
      },
      {
        heading: "Let everyday duties carry intention",
        paragraphs: [
          "Faith also shapes the way we use the hours between prayers. When a colleague makes a mistake, we can correct it privately. When a parent calls, we can put down the screen and give the conversation our attention.",
          "Try choosing one family routine, such as the walk home from school. Give each person a turn to share something they are grateful for. Children often notice details that adults have walked past for years.",
        ],
      },
      {
        heading: "Give your study a place to return to",
        paragraphs: [
          "Keep your Quran or lesson notes beside the chair where you usually sit after prayer. On a crowded day, review a familiar verse there. On a quieter day, stay with it longer. At the end of the week, keep the routine that actually worked.",
        ],
      },
    ],
  },
  {
    slug: "the-role-of-arabic-in-understanding-islam",
    title: "The Role of Arabic in Understanding Islam",
    originalDate: "2025-01-15",
    category: "Arabic Language",
    art: "arabic",
    excerpt: "Hear the difference a single Arabic ending makes in prayer.",
    intro: "You may already know more Arabic than you think. If you recite Al-Fatihah, you have heard the ending that turns a request for guidance into a prayer for all of us.",
    sections: [
      {
        heading: "Listen for the word “us”",
        paragraphs: [
          "In the sixth verse of Al-Fatihah, the word ihdina means “guide us.” Listen for the final sound, na. It tells you that the speaker is asking for guidance together with others. Next time you pray alone, notice that you still make this request in the plural.",
          "A translation gives you the meaning immediately. Recognizing the sound lets you follow that meaning while the Arabic is being recited, even when you have no translation in front of you.",
        ],
      },
      {
        heading: "Notice related words",
        paragraphs: [
          "Listen to the beginning of Al-Fatihah and notice how often you hear Ar-Rahman and Ar-Rahim. Both names are connected with mercy. Ask your teacher how the two forms differ and why an English translation may use different words for each.",
          "Recognizing a family of words is a useful clue. To understand a particular word, look at its form, the sentence around it and the explanation of the passage.",
        ],
      },
      {
        heading: "Build a notebook around what you recite",
        paragraphs: [
          "Choose one familiar verse each week. Write the Arabic, a translation and one question about a word. At your next lesson, ask your teacher to read the verse slowly. Then close the notebook and listen for the word again at a natural pace.",
        ],
      },
    ],
  },
  {
    slug: "the-importance-of-teaching-islam-to-non-arabic-speakers",
    title: "The Importance of Teaching Islam to Non-Arabic Speakers",
    originalDate: "2025-01-15",
    category: "Islamic Studies",
    art: "kids",
    excerpt: "How a familiar language helps students ask better questions.",
    intro: "A child can recite a whole surah and still hesitate when asked what it means. An adult who has just begun to pray may have a different question about the very same words. Both deserve a lesson they can follow from the start.",
    sections: [
      {
        heading: "Begin with a question the learner can answer",
        paragraphs: [
          "Before introducing the Arabic word amanah, ask what you would do if a friend left a favorite book in your care. A young learner might describe keeping it safe and returning it on time. An adult might mention protecting information shared in confidence.",
          "Now introduce the idea of a trust and its Arabic name. The learner has a concrete experience to connect with the term and a reason to remember it.",
        ],
      },
      {
        heading: "Make room for Arabic from the beginning",
        paragraphs: [
          "Explain a short passage in the student’s strongest language. Then recite it in Arabic, pausing to point out one familiar word. Give the learner time to listen before asking them to repeat it.",
          "Some questions need a little privacy. A new Muslim may feel uncomfortable asking how to begin a prayer in a group where everyone else seems to know. Offering a quiet moment after class can make that first question much easier.",
        ],
      },
      {
        heading: "Ask for an example in return",
        paragraphs: [
          "Close the lesson by asking the student to describe another example of amanah in their own words. If they tell you about looking after a younger sibling or keeping a promise, ask what would make that responsibility difficult. Their answer gives you a starting point for the next class.",
        ],
      },
    ],
  },
  {
    slug: "the-benefits-of-memorizing-the-quran",
    title: "The Benefits of Memorizing the Quran",
    originalDate: "2025-01-15",
    category: "Memorization",
    art: "quran",
    excerpt: "How a few lines of Hifz can shape prayer and family time.",
    intro: "There is a quiet moment in Hifz when a verse you used to follow with your finger comes to mind in prayer. You remember where to pause, what comes next and perhaps the meaning your teacher explained.",
    sections: [
      {
        heading: "A passage you can carry with you",
        paragraphs: [
          "Memorizing even a short surah gives you something to recite away from your desk. You can revisit it on a walk or while waiting for a lesson. Learning its meaning alongside its sounds gives you more to reflect on each time you return to it.",
          "Choose a surah you already hear often. Ask your teacher to listen before you begin repeating it on your own, so that you can practise the sounds accurately from the start.",
        ],
      },
      {
        heading: "Learning how to work through a pause",
        paragraphs: [
          "Suppose you can recite two verses separately but lose your place when you put them together. Practise the end of the first verse and the beginning of the next as a pair, following your teacher’s guidance on where to stop and start.",
          "That small change teaches a useful habit. When something feels difficult, locate the exact point that needs attention. Tomorrow, try the transition from memory before you open the page.",
        ],
      },
      {
        heading: "A shared routine at home",
        paragraphs: [
          "Take turns reciting and listening. A parent can ask a child to follow along and point to the place where the parent paused. Swapping roles makes revision a shared activity and lets children see that adults go back over familiar verses too.",
          "Leave time for earlier passages in every session. The verse you can still recite comfortably a month later is worth celebrating.",
        ],
      },
    ],
  },
  {
    slug: "the-role-of-the-quran-in-transforming-lives",
    title: "The Role of the Quran in Transforming Lives",
    originalDate: "2025-01-15",
    category: "Quran Studies",
    art: "conversation",
    excerpt: "What one verse can teach us before we pass on a message.",
    intro: "A message arrives in the family chat. It makes a serious claim about someone you know. You are about to forward it when you remember a verse you studied a few days earlier. What happens in that pause?",
    sections: [
      {
        heading: "Give a verse time to change a habit",
        paragraphs: [
          "Surah Al-Hujurat, verse 6, warns believers about acting on an unreliable report and harming people through ignorance. Read the verse with its explanation. Then think about how quickly a claim can travel through a group of people who trust each other.",
          "In the family chat, the first step might be to leave the message where it is. Who witnessed the event? Does the person who sent it know where the story began? Would sharing it serve a useful purpose?",
        ],
      },
      {
        heading: "Notice the effect on other people",
        paragraphs: [
          "Imagine that you already passed the story on and later discovered it was wrong. A private apology may matter to the person involved. The people who received the original claim also need to hear the correction. Decide how to put the record right without spreading the story further.",
          "Discuss the example at home. A child might recognize the same problem in a playground rumor. Someone else might think of an unfair comment made about a colleague.",
        ],
      },
      {
        heading: "Take one question back to class",
        paragraphs: [
          "For a week, notice the moments when you feel a strong urge to repeat something you have heard. At your next lesson, bring a question about how to respond, leaving out names and personal details. A familiar verse can take on fresh meaning when you have tried to live by it.",
        ],
      },
    ],
  },
];
