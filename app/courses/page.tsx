import InnerPage from "../inner-page";
import CourseList from "./course-list";

export const metadata = {
  title: "Online Courses | The Sheikh Academy",
  description: "Search Quran, Arabic and Islamic studies courses for children and adults and choose a free trial lesson.",
};
export const revalidate = 86400;

export default function Courses() {
  return <InnerPage page="courses"><CourseList /></InnerPage>;
}
