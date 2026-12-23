import type { ProgramArt, SceneArt } from "./media";

export interface ContactInfo {
  email: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  youtube: string;
}

export interface CourseItem {
  title: string;
  slug: string;
}

export interface ProgramGroup {
  id: string;
  title: string;
  art: ProgramArt;
  courses: CourseItem[];
}

export interface FeaturedSlide {
  slug: string;
  art: SceneArt;
  tab: string;
  label: string;
  title: [string, string];
  copy: string;
  course: string;
}

export const contact: ContactInfo = {
  email: "thesheikhacademy@gmail.com",
  whatsapp: "https://wa.me/201080973305",
  facebook: "https://www.facebook.com/people/The-sheikh-academy/61572894801260/",
  instagram: "https://www.instagram.com/thesheikhacademy2/",
  youtube: "https://www.youtube.com/@ThesheikhAcademy",
};

export const programs: ProgramGroup[] = [
  {
    id: "quran",
    title: "Quran Studies",
    art: "quran",
    courses: [
      { title: "Quran Recitation", slug: "master-the-art-of-quran-recitation" },
      { title: "Quran for Kids", slug: "quran-for-kids" },
      { title: "Quran Memorization", slug: "memorize-the-quran-effectively" },
      { title: "Noorani Qaida for Adults", slug: "noorani-qaida-for-adults" },
      { title: "Quranic Tafsir", slug: "quranic-tafsir-made-simple" },
    ],
  },
  {
    id: "arabic",
    title: "Arabic Language",
    art: "arabic",
    courses: [
      { title: "Arabic for Beginners", slug: "arabic-for-beginners-course" },
      { title: "Quranic Arabic", slug: "quranic-arabic" },
      { title: "Conversational Arabic", slug: "conversational-arabic" },
      { title: "Arabic Grammar", slug: "arabic-grammar-made-easy-course" },
      { title: "Arabic Calligraphy", slug: "arabic-calligraphy-workshop-course" },
    ],
  },
  {
    id: "islam",
    title: "Islamic Studies",
    art: "islam",
    courses: [
      { title: "Islamic Studies Program", slug: "islamic-studies-program-course" },
      { title: "Islamic Beliefs", slug: "foundations-of-islamic-beliefs-course" },
      { title: "Hadith Studies", slug: "hadith-studies-course" },
      { title: "Prophetic Seerah", slug: "prophetic-seerah-course" },
      { title: "Fiqh of Worship", slug: "fiqh-of-worship-course" },
    ],
  },
];

const featuredBase: Omit<FeaturedSlide, "course">[] = [
  {
    slug: "master-the-art-of-quran-recitation",
    art: "hero",
    tab: "Tajweed",
    label: "Recitation & Tajweed",
    title: ["Learn the Quran", "with Confidence"],
    copy: "Recite aloud with a teacher who listens closely and helps you refine each sound and rule of Tajweed.",
  },
  {
    slug: "quran-for-kids",
    art: "kids",
    tab: "Kids",
    label: "Quran for Kids",
    title: ["Little Voices,", "First Surahs"],
    copy: "Help your child move from Arabic letters to short surahs with playful practice and a patient teacher.",
  },
  {
    slug: "memorize-the-quran-effectively",
    art: "quran",
    tab: "Hifz",
    label: "Hifz & Revision",
    title: ["Memorize the", "Quran by Heart"],
    copy: "Build a steady Hifz routine with guided repetition and a review plan that keeps earlier verses fresh.",
  },
  {
    slug: "arabic-for-beginners-course",
    art: "arabic",
    tab: "Beginners",
    label: "Arabic for Beginners",
    title: ["Your First", "Arabic Words"],
    copy: "Learn how letters join, practice their sounds and read your first Arabic sentences with a teacher.",
  },
  {
    slug: "quranic-arabic",
    art: "meaning",
    tab: "Quranic Arabic",
    label: "Quranic Arabic",
    title: ["Understand", "What You Recite"],
    copy: "Discover familiar words and sentence patterns in the surahs you recite every day.",
  },
  {
    slug: "islamic-studies-program-course",
    art: "islam",
    tab: "Islamic Studies",
    label: "Islamic Studies",
    title: ["Explore Islam", "in Everyday Life"],
    copy: "Explore faith, prayer and character through stories from the Seerah and questions from your own life.",
  },
  {
    slug: "noorani-qaida-for-adults",
    art: "qaida",
    tab: "Qaida",
    label: "Noorani Qaida for Adults",
    title: ["Start Reading", "Letter by Letter"],
    copy: "Start with Arabic letters and vowels, then join sounds to read Quranic words at your own pace.",
  },
  {
    slug: "conversational-arabic",
    art: "conversation",
    tab: "Conversation",
    label: "Conversational Arabic",
    title: ["Speak Arabic", "with Ease"],
    copy: "Practice greetings, tell stories and learn to respond naturally in everyday conversations.",
  },
];

export const featured: FeaturedSlide[] = featuredBase.map((scene) => ({
  ...scene,
  course: programs
    .flatMap((program) => program.courses)
    .find((course) => course.slug === scene.slug)!.title,
}));

export const steps: readonly (readonly [string, string])[] = [
  [
    "Fill in the Free Trial Form",
    "Share your course, tutor preference, and contact details so our team can match you with the right teacher.",
  ],
  [
    "Confirm Within 24 Hours",
    "Our academy team reaches out via WhatsApp, email, or phone to finalize a time in your time zone.",
  ],
  [
    "Join Live on Zoom",
    "Receive your private Zoom classroom link and join easily from your phone, tablet, or computer.",
  ],
  [
    "Enjoy 2 Free 30-Minute Classes",
    "Experience two complete trial lessons with personal feedback before choosing your weekly plan.",
  ],
];

export type PricingDuration = 30 | 45 | 60;

export interface PricingTierPrice {
  monthly: number;
  compareAt?: number;
  perClass: string;
}

export interface PricingPlan {
  id: "starter" | "regular" | "intensive" | "premium";
  name: string;
  classesPerWeek: number;
  popular?: boolean;
  saveLabel?: string;
  billingNote?: string;
  ctaLabel: string;
  prices: Record<PricingDuration, PricingTierPrice>;
  features: readonly string[];
}

export const pricingDurations: readonly PricingDuration[] = [30, 45, 60];

export const pricingPlans: readonly PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    classesPerWeek: 1,
    billingNote: "Flexible monthly billing",
    ctaLabel: "Choose Plan",
    prices: {
      30: { monthly: 16, perClass: "$4.00/class" },
      45: { monthly: 22, perClass: "$5.50/class" },
      60: { monthly: 28, perClass: "$7.00/class" },
    },
    features: [
      "Certified Azhari teacher",
      "Progress reports",
      "WhatsApp support",
      "Flexible rescheduling",
    ],
  },
  {
    id: "regular",
    name: "Regular",
    classesPerWeek: 2,
    popular: true,
    saveLabel: "SAVE 10%",
    ctaLabel: "Start Learning",
    prices: {
      30: { monthly: 32, compareAt: 36, perClass: "$4.00/class" },
      45: { monthly: 44, compareAt: 49, perClass: "$5.50/class" },
      60: { monthly: 56, compareAt: 62, perClass: "$7.00/class" },
    },
    features: [
      "Expert Azhari teacher",
      "Weekly reports",
      "Priority support",
      "Free study materials",
    ],
  },
  {
    id: "intensive",
    name: "Intensive",
    classesPerWeek: 3,
    saveLabel: "SAVE 15%",
    ctaLabel: "Choose Plan",
    prices: {
      30: { monthly: 48, compareAt: 56, perClass: "$4.00/class" },
      45: { monthly: 66, compareAt: 78, perClass: "$5.50/class" },
      60: { monthly: 84, compareAt: 99, perClass: "$7.00/class" },
    },
    features: [
      "Master Azhari teacher",
      "Detailed reports",
      "24/7 support",
      "Premium materials",
      "Recorded sessions",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    classesPerWeek: 4,
    saveLabel: "SAVE 20%",
    ctaLabel: "Choose Plan",
    prices: {
      30: { monthly: 64, compareAt: 80, perClass: "$4.00/class" },
      45: { monthly: 88, compareAt: 110, perClass: "$5.50/class" },
      60: { monthly: 112, compareAt: 140, perClass: "$7.00/class" },
    },
    features: [
      "Sheikh with Ijazah",
      "Daily feedback",
      "VIP support",
      "All materials included",
      "All sessions recorded",
      "Certificate included",
    ],
  },
];
export const faqs: readonly (readonly [string, string])[] = [
  [
    "What’s included in the free trial?",
    "You’ll have two free 30-minute online lessons. Meet your teacher, assess your level and agree on a study plan, schedule and suitable paid plan. No card or payment method is required, and there is no obligation to continue.",
  ],
  [
    "Do I need to speak Arabic?",
    "No. Our teachers explain each step in English. You can start with the Arabic alphabet or build on what you already know.",
  ],
  [
    "Can I choose a male or female teacher?",
    "Yes. Tell us your preference when arranging your trial and we’ll match you with an available teacher.",
  ],
  [
    "How do I join a class?",
    "Once you agree on a time with our team, we’ll share a Zoom link. Join from your phone, tablet or computer with a working microphone.",
  ],
  [
    "How much do classes cost after the trial?",
    `Our Starter plan begins at $${pricingPlans[0].prices[30].monthly} USD per month, for one 30-minute class each week. Other plans depend on class length and frequency. See our pricing page for all plans.`,
  ],
  ["How do I pay for lessons?", "Payment arrangements are agreed directly with The Sheikh Academy. No payments or card details are collected through this website."],
  ["Can I change my class schedule?", "Yes. Agree the days and times with your teacher during the free lessons. Reschedule lessons by coordinating in advance with your teacher, subject to availability."],
  ["Can I cancel and request a refund?", "During your first paid month, you may request a refund for the unused portion of your plan after the value of lessons already delivered is deducted. After the first month, voluntary refunds are not available under this policy, without limiting any mandatory consumer rights. Contact the academy to arrange cancellation."],
];

export interface ClassSession {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  art: SceneArt;
  course: string;
  summary: string;
  highlights: readonly string[];
  poster?: string;
  recording?: {
    webm: string;
    duration: string;
    facebookId?: string;
  };
}

export const classSessions: readonly ClassSession[] = [
  {
    id: "recitation-tajweed",
    title: "Quran Recitation with Sheikh Muhammad Othman Al-Tawil",
    shortTitle: "Correcting a Recitation",
    category: "Tajweed",
    recording: { webm: "/videos/recitation-tajweed.webm", duration: "1:38" },
    art: "hero",
    course: "Quran Recitation",
    summary:
      "Follow along as Sheikh Muhammad listens to a student recite Surah Al-Baqarah. Hear the student pause, take a correction and repeat the phrase.",
    highlights: ["One-to-One", "Tajweed", "English Guidance"],
  },
  {
    id: "kids-first-surahs",
    title: "A Young Learner Recites Surah An-Nasr",
    shortTitle: "Reciting Surah An-Nasr",
    category: "Quran for Kids",
    recording: {
      webm: "/videos/young-reciters.webm",
      duration: "0:31",
      facebookId: "1809718279562300",
    },
    art: "kids",
    course: "Quran for Kids",
    summary:
      "Listen to a child recite all three verses of Surah An-Nasr in a group lesson. Follow the pauses between verses and try reciting it together at home.",
    highlights: ["Short Surahs", "Group Lesson", "Arabic"],
  },
  {
    id: "arabic-reading",
    title: "At the Zoo with an Arabic Teacher",
    shortTitle: "Arabic at the Zoo",
    category: "Arabic Language",
    recording: {
      webm: "/videos/arabic-vocabulary.webm",
      duration: "1:30",
      facebookId: "1836974556866848",
    },
    art: "arabic",
    course: "Arabic for Beginners",
    summary:
      "Read the Arabic words for animals with a student and teacher. Use the pictures to connect each word with its meaning, then repeat it aloud.",
    highlights: ["Vocabulary", "Reading", "Arabic & English"],
  },
  {
    id: "prophetic-seerah",
    title: "The Prophet’s Childhood in the Care of Halimah",
    shortTitle: "A Lesson in Seerah",
    category: "Islamic Studies",
    recording: {
      webm: "/videos/prophetic-seerah.webm",
      duration: "1:38",
      facebookId: "709058798672067",
    },
    art: "islam",
    course: "Prophetic Seerah",
    summary:
      "Follow the Arabic text as the teacher reads from Halimah’s account of caring for the Prophet Muhammad ﷺ and explains the story in everyday Arabic.",
    highlights: ["Prophetic Seerah", "Guided Reading", "Arabic"],
  },
  {
    id: "recitation-practice",
    title: "Guided Recitation from Surah Al-Baqarah",
    shortTitle: "Surah Al-Baqarah",
    category: "Quran Practice",
    recording: {
      webm: "/videos/recitation-practice.webm",
      duration: "1:17",
      facebookId: "1466272608530613",
    },
    art: "meaning",
    course: "Quran Recitation",
    summary:
      "Listen to verses 128 and 129 of Surah Al-Baqarah and follow the teacher’s marks on the page. Pause after a phrase to practice its sounds and rhythm.",
    highlights: ["Read Along", "Pronunciation", "Arabic"],
  },
  {
    id: "hifz-revision",
    title: "How a Hifz and Revision Lesson Works",
    shortTitle: "Hifz Lesson Outline",
    category: "Memorization",
    art: "quran",
    course: "Quran Memorization",
    summary:
      "Recite yesterday’s passage from memory, revisit the lines where you paused, then learn a new verse and connect it to the previous one.",
    highlights: ["Guided Repetition", "Retention Plan", "Verse-by-Verse"],
  },
];
