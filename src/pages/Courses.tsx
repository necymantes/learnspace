import { Link } from "react-router-dom";
import { courses } from "../data/courses";

export default function Courses() {
  return (
    <>
      <h1 style={{ margin: "0 0 4px", fontSize: 26 }}>My courses</h1>
      <p style={{ color: "#6b6b63", marginTop: 0 }}>
        {courses.length} courses · pick one to see its lessons
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
          marginTop: 24,
        }}
      >
        {courses.map((course) => {
          const done = course.lessons.filter((l) => l.completed).length;
          const percent = Math.round((done / course.lessons.length) * 100);
          return (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              style={{
                border: "1px solid #e3e0d6",
                borderRadius: 16,
                background: "#fffdf8",
                padding: 20,
                textDecoration: "none",
                color: "inherit",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 0.4,
                  color: "#5c7048",
                  background: "#eef2e6",
                  padding: "4px 10px",
                  borderRadius: 999,
                }}
              >
                {course.level.toUpperCase()}
              </span>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#2f3a2b" }}>
                {course.title}
              </div>
              <div style={{ fontSize: 13, color: "#6b6b63", lineHeight: 1.5 }}>
                {course.description}
              </div>
              <div style={{ height: 6, borderRadius: 999, background: "#e8e5da", marginTop: "auto" }}>
                <div
                  style={{
                    width: `${percent}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: "#5c7048",
                  }}
                />
              </div>
              <div style={{ fontSize: 12, color: "#8a8a80" }}>
                {done}/{course.lessons.length} lessons · {percent}%
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}


