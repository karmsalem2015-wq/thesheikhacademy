import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage from "../../inner-page";
import { getSiteSharedData } from "../../site-data";
import CourseList from "../course-list";
import { coursePageRoutes } from "../course-routes";
import { coursePageContent } from "../course-content";
import CourseSingle, { courseOrigin } from "../course-single";

export const revalidate = 86400;
export const dynamicParams = false;
type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  const { programs } = await getSiteSharedData();
  return [...programs.map(p => ({ category: p.id })), ...coursePageRoutes.map(course => ({ category: course.pageSlug }))];
}

async function getPage(params: Props["params"]) {
  const { category } = await params;
  const course = coursePageRoutes.find(item => item.pageSlug === category);
  if (course) return { course, details: coursePageContent[course.pageSlug] } as const;
  const { programs } = await getSiteSharedData();
  const group = programs.find(p => p.id === category);
  if (group) return { group } as const;
  return notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage(params);
  if ("course" in page && page.course) {
    const { course, details } = page;
    const url = courseOrigin + "/courses/" + course.pageSlug + "/";
    return {
      title: details.seoTitle,
      description: details.seoDescription,
      alternates: { canonical: url },
      openGraph: { type: "article", title: details.seoTitle, description: details.seoDescription, url, siteName: "The Sheikh Academy", images: [{ url: courseOrigin + course.image, alt: course.imageAlt }] },
      twitter: { card: "summary_large_image", title: details.seoTitle, description: details.seoDescription, images: [courseOrigin + course.image] },
    };
  }
  const group = page.group!;
  const title = group.title + " Courses | The Sheikh Academy";
  const descriptions: Record<string,string> = {
    quran: "Explore recitation, memorization and understanding of the Quran with guided one-to-one lessons for children and adults.",
    arabic: "Develop your Arabic reading, speaking, grammar and writing skills one practical step at a time. Explore five online courses.",
    islam: "Explore Islamic beliefs, worship, Hadith and Seerah through structured one-to-one study. Two free trial lessons first.",
  };
  const description = descriptions[group.id] ?? title;
  const url = courseOrigin + "/courses/" + group.id + "/";
  const image = courseOrigin + "/media/" + group.art + "-1200.webp";
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", siteName: "The Sheikh Academy", images: [image] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
}

export default async function Category({ params }: Props) {
  const page = await getPage(params);
  if ("course" in page && page.course) {
    return <InnerPage page="courses"><CourseSingle course={page.course} details={page.details} /></InnerPage>;
  }
  return <InnerPage page="courses"><CourseList category={page.group!.id} /></InnerPage>;
}
