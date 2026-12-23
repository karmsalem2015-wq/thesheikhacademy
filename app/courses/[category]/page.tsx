import { notFound } from "next/navigation";
import InnerPage from "../../inner-page";
import { getSiteSharedData } from "../../site-data";
import CourseList from "../course-list";

export const revalidate = 86400;
export const dynamicParams = false;
type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  const { programs } = await getSiteSharedData();
  return programs.map(p => ({ category: p.id }));
}

async function getCategory(params: Props["params"]) {
  const { category } = await params;
  const { programs } = await getSiteSharedData();
  return programs.find(p => p.id === category) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const group = await getCategory(params);
  return { title: group.title + " Courses | The Sheikh Academy", description: group.courses.map(c => c.title).join(", ") };
}

export default async function Category({ params }: Props) {
  const group = await getCategory(params);
  return <InnerPage page="courses"><CourseList category={group.id} /></InnerPage>;
}
