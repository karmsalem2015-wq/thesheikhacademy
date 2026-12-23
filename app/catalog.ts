import type { SceneArt } from "./media";
import type { ProgramGroup } from "./content";
import type { ArticleItem } from "./articles";
import { coursePageHref } from "./courses/course-routes";

type Detail = { art: Exclude<SceneArt,"hero">; description: string };
export const courseDetails: Record<string, Detail> = {
  "master-the-art-of-quran-recitation": { art:"meaning", description:"Read aloud with a teacher and refine pronunciation, pauses and Tajweed." },
  "quran-for-kids": { art:"kids", description:"Build confidence with Arabic letters, short surahs and guided repetition." },
  "memorize-the-quran-effectively": { art:"quran", description:"Develop a Hifz routine that balances new verses with regular revision." },
  "noorani-qaida-for-adults": { art:"qaida", description:"Learn to join letters and read vowel marks as you sound out Quranic words." },
  "quranic-tafsir-made-simple": { art:"islam", description:"Study the meaning and context of Quranic passages with a teacher." },
  "arabic-for-beginners-course": { art:"qaida", description:"Start with the alphabet and learn to read and write simple sentences." },
  "quranic-arabic": { art:"meaning", description:"Recognize words and patterns in the surahs you recite in prayer." },
  "conversational-arabic": { art:"conversation", description:"Practice introductions, ask questions and tell stories in everyday Arabic." },
  "arabic-grammar-made-easy-course": { art:"quran", description:"Build sentences and see how a change in a word ending affects meaning." },
  "arabic-calligraphy-workshop-course": { art:"arabic", description:"Practice pen strokes, letter shapes and spacing to develop a steady hand." },
  "islamic-studies-program-course": { art:"islam", description:"Explore belief, worship and character through questions from daily life." },
  "foundations-of-islamic-beliefs-course": { art:"conversation", description:"Study the foundations of faith and discuss questions about Aqidah." },
  "hadith-studies-course": { art:"quran", description:"Read selected sayings of the Prophet and discuss how to put them into practice." },
  "prophetic-seerah-course": { art:"kids", description:"Follow the life of Prophet Muhammad and reflect on the choices he made." },
  "fiqh-of-worship-course": { art:"meaning", description:"Work through the steps of purification, prayer and fasting with your teacher." },
};

export type MenuGroup = {
  title: string;
  href: string;
  links: { title: string; href: string; art: SceneArt }[];
};

export function courseGroups(programs: readonly ProgramGroup[]): MenuGroup[] {
  return programs.map(p => ({
    title:p.title, href:`/courses/${p.id}/`,
    links:p.courses.map(c => ({
      title:c.title, href:coursePageHref(c.slug), art:courseDetails[c.slug]?.art ?? p.art,
    })),
  }));
}

export const topicSlug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export function articleGroups(articles: readonly ArticleItem[]): MenuGroup[] {
  return Array.from(new Set(articles.map(a => a.category)), title => ({
    title, href:`/blogs/${topicSlug(title)}/`,
    links:articles.filter(a => a.category === title).map(a => ({
      title:a.title, href:`/${a.slug}/`, art:a.art,
    })),
  }));
}
