// Stable IDs are used by the booking form; pageSlug is the separate public route.
export type CoursePageRoute = { id: string; pageSlug: string; title: string; trackSlug: string; track: string; image: string; imageAlt: string };

export const coursePageRoutes: readonly CoursePageRoute[] = [
  {
    "id": "master-the-art-of-quran-recitation",
    "pageSlug": "quran-recitation",
    "title": "Quran Recitation",
    "trackSlug": "quran",
    "track": "Quran Studies",
    "image": "/media/course-quran-recitation.webp",
    "imageAlt": "An embossed green Quran, a wooden book stand and warm reading light"
  },
  {
    "id": "quran-for-kids",
    "pageSlug": "quran-for-kids",
    "title": "Quran for Kids",
    "trackSlug": "quran",
    "track": "Quran Studies",
    "image": "/media/course-quran-for-kids.webp",
    "imageAlt": "A child’s hands beside wooden blocks and a closed Quran"
  },
  {
    "id": "memorize-the-quran-effectively",
    "pageSlug": "quran-memorization",
    "title": "Quran Memorization",
    "trackSlug": "quran",
    "track": "Quran Studies",
    "image": "/media/course-quran-memorization.webp",
    "imageAlt": "A Quran, bookmark and neatly arranged study notes"
  },
  {
    "id": "noorani-qaida-for-adults",
    "pageSlug": "noorani-qaida-for-adults",
    "title": "Noorani Qaida for Adults",
    "trackSlug": "quran",
    "track": "Quran Studies",
    "image": "/media/course-noorani-qaida-for-adults.webp",
    "imageAlt": "An open Arabic letter primer, pencil and adult learner’s hands"
  },
  {
    "id": "quranic-tafsir-made-simple",
    "pageSlug": "quranic-tafsir",
    "title": "Quranic Tafsir",
    "trackSlug": "quran",
    "track": "Quran Studies",
    "image": "/media/course-quranic-tafsir.webp",
    "imageAlt": "Scholarly books and a notebook beside a Quran on a book stand"
  },
  {
    "id": "arabic-for-beginners-course",
    "pageSlug": "arabic-for-beginners",
    "title": "Arabic for Beginners",
    "trackSlug": "arabic",
    "track": "Arabic Language",
    "image": "/media/course-arabic-for-beginners.webp",
    "imageAlt": "Arabic letter flashcards, notebook and pencil"
  },
  {
    "id": "quranic-arabic",
    "pageSlug": "quranic-arabic",
    "title": "Quranic Arabic",
    "trackSlug": "arabic",
    "track": "Arabic Language",
    "image": "/media/course-quranic-arabic.webp",
    "imageAlt": "A green Quran alongside a notebook and fountain pen"
  },
  {
    "id": "conversational-arabic",
    "pageSlug": "conversational-arabic",
    "title": "Conversational Arabic",
    "trackSlug": "arabic",
    "track": "Arabic Language",
    "image": "/media/course-conversational-arabic.webp",
    "imageAlt": "Two people practising language across a table, with tea and a notebook"
  },
  {
    "id": "arabic-grammar-made-easy-course",
    "pageSlug": "arabic-grammar",
    "title": "Arabic Grammar",
    "trackSlug": "arabic",
    "track": "Arabic Language",
    "image": "/media/course-arabic-grammar.webp",
    "imageAlt": "Language study diagrams and a pen on cream paper"
  },
  {
    "id": "arabic-calligraphy-workshop-course",
    "pageSlug": "arabic-calligraphy",
    "title": "Arabic Calligraphy",
    "trackSlug": "arabic",
    "track": "Arabic Language",
    "image": "/media/course-arabic-calligraphy.webp",
    "imageAlt": "Reed calligraphy pens, inkpot and practice strokes on paper"
  },
  {
    "id": "islamic-studies-program-course",
    "pageSlug": "islamic-studies-program",
    "title": "Islamic Studies Program",
    "trackSlug": "islam",
    "track": "Islamic Studies",
    "image": "/media/course-islamic-studies-program.webp",
    "imageAlt": "A collection of Islamic study books and a notebook on a desk"
  },
  {
    "id": "foundations-of-islamic-beliefs-course",
    "pageSlug": "islamic-beliefs",
    "title": "Islamic Beliefs",
    "trackSlug": "islam",
    "track": "Islamic Studies",
    "image": "/media/course-islamic-beliefs.webp",
    "imageAlt": "A sunlit geometric mosque arch and a study book"
  },
  {
    "id": "hadith-studies-course",
    "pageSlug": "hadith-studies",
    "title": "Hadith Studies",
    "trackSlug": "islam",
    "track": "Islamic Studies",
    "image": "/media/course-hadith-studies.webp",
    "imageAlt": "Antique scholarly volumes and a brass magnifying glass"
  },
  {
    "id": "prophetic-seerah-course",
    "pageSlug": "prophetic-seerah",
    "title": "Prophetic Seerah",
    "trackSlug": "islam",
    "track": "Islamic Studies",
    "image": "/media/course-prophetic-seerah.webp",
    "imageAlt": "A sandy Arabian path with palm trees and traditional architecture in the distance"
  },
  {
    "id": "fiqh-of-worship-course",
    "pageSlug": "fiqh-of-worship",
    "title": "Fiqh of Worship",
    "trackSlug": "islam",
    "track": "Islamic Studies",
    "image": "/media/course-fiqh-of-worship.webp",
    "imageAlt": "A prayer mat, prayer beads and a water vessel near a stone arch"
  }
];

export function coursePageHref(id: string): string {
  const course = coursePageRoutes.find(item => item.id === id || item.pageSlug === id);
  return course ? `/courses/${course.pageSlug}/` : "/courses/";
}
