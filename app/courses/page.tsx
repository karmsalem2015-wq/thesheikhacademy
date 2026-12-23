import type { Metadata } from "next";
import InnerPage from "../inner-page";
import CourseList from "./course-list";
import { coursePageRoutes } from "./course-routes";

const origin = "https://thesheikhacademy.com";
const title = "Online Courses | The Sheikh Academy";
const description = "Explore Quran, Arabic and Islamic studies courses for children and adults, with one-to-one lessons and two free trial classes.";
const url = origin + "/courses/";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [origin + "/media/hero-960.webp"] },
  twitter: { card: "summary_large_image", title, description, images: [origin + "/media/hero-960.webp"] },
};
export const revalidate = 86400;

export default function Courses() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: coursePageRoutes.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: course.title,
      url: origin + "/courses/" + course.pageSlug + "/",
    })),
  };
  return <InnerPage page="courses">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, "\\u003c") }} />
    <CourseList />
  </InnerPage>;
}
