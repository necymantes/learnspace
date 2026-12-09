import { Link, useParams } from "react-router-dom";
import { BackButton } from "../components/BackButton";
import { courses } from "../data/courses";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <>
        <BackButton to="/courses" label="Courses" />
        <h1>Course not found</h1>
        <p style={{ color: "#6b6b63" }}>
          That course doesn't exist. <Link to="/courses">See all courses</Link>.
        </p>
      </>
    );
  }

  const total = course.lessons.length;
  const done = course.lessons.filter((l) => l.completed).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <>
      <BackButton to="/courses" label="Courses" />

      <h1 style={{ margin: "0 0 6px" }}>{course.title}</h1>
      <p style={{ color: "#6b6b63", marginTop: 0 }}>{course.description}</p>

      <div style={{ margin: "18px 0 26px" }}>
        <div style={{ fontSize: 13, color: "#7a7a70", marginBottom: 6 }}>
          {done} of {total} lessons · {percent}% complete
        </div>
        <div
          style={{ height: 8, borderRadius: 999, background: "#e8e5da" }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            style={{
              width: `${percent}%`,
              height: "100%",
              borderRadius: 999,
              background: "#5c7048",
            }}
          />
        </div>
      </div>

      <h2 style={{ fontSize: 18, marginBottom: 12 }}>Lessons</h2>
      <ol style={{ listStyle: "none", padding: 0, display: "grid", gap: 10 }}>
        {course.lessons.map((lesson, i) => (
          <li
            key={lesson.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              border: "1px solid #e3e0d6",
              borderRadius: 12,
              padding: "14px 16px",
              background: lesson.completed ? "#f4f7ef" : "#fffdf8",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 26,
                height: 26,
                flexShrink: 0,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: 13,
                background: lesson.completed ? "#5c7048" : "#e8e5da",
                color: lesson.completed ? "#fff" : "#5f5f57",
              }}
            >
              {lesson.completed ? "✓" : i + 1}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500 }}>{lesson.title}</div>
              <div style={{ fontSize: 13, color: "#7a7a70" }}>
                Lesson {i + 1} · {lesson.duration}
              </div>
            </div>
            <Link
              to={`/courses/${course.id}/lessons/${lesson.id}`}
              style={{ fontSize: 14, color: "#5c7048", fontWeight: 500 }}
            >
              {lesson.completed ? "Review" : "Start"} →
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
