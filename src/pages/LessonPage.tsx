import { Link, useParams } from "react-router-dom";
import { BackButton } from "../components/BackButton";
import { courses } from "../data/courses";

export default function LessonPage() {
  const { id, lessonId } = useParams<{ id: string; lessonId: string }>();
  const course = courses.find((c) => c.id === id);
  const lesson = course?.lessons.find((l) => l.id === lessonId);

  if (!course || !lesson) {
    return (
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 20px" }}>
        <BackButton to="/courses" label="Courses" />
        <h1>Lesson not found</h1>
        <p style={{ color: "#6b6b63" }}>
          <Link to="/courses">Back to all courses</Link>
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 20px" }}>
      <BackButton to={`/courses/${course.id}`} label={course.title} />

      <p style={{ fontSize: 13, color: "#7a7a70", margin: 0 }}>{course.title}</p>
      <h1 style={{ margin: "4px 0 6px" }}>{lesson.title}</h1>
      <p style={{ color: "#6b6b63", marginTop: 0 }}>{lesson.duration} · video lesson</p>

      <div
        style={{
          aspectRatio: "16 / 9",
          borderRadius: 14,
          background: "#e8e5da",
          display: "grid",
          placeItems: "center",
          color: "#6b6b63",
          margin: "20px 0",
        }}
      >
        Lesson player goes here
      </div>

      <p style={{ color: "#4a4a44", lineHeight: 1.6 }}>
        Replace this block with your video embed, reading material or exercise
        for “{lesson.title}”.
      </p>
    </div>
  );
}
