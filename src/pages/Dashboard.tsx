import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { courses } from "../data/courses";

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.displayName?.split(" ")[0] ?? "there";
  const current = courses[1];
  const done = current.lessons.filter((l) => l.completed).length;
  const percent = Math.round((done / current.lessons.length) * 100);

  const stats = [
    { label: "Courses enrolled", value: "3", sub: "1 in progress" },
    { label: "Lessons completed", value: "14", sub: "of 39 total" },
    { label: "Study streak", value: "6 days", sub: "Keep it going 🔥" },
  ];

  return (
    <>
      <h1 style={{ margin: "0 0 4px", fontSize: 26 }}>Welcome back, {firstName} 👋</h1>
      <p style={{ color: "#6b6b63", marginTop: 0 }}>
        You're on a 6-day streak. Pick up where you left off.
      </p>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 14,
          margin: "24px 0 32px",
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              border: "1px solid #e3e0d6",
              borderRadius: 14,
              background: "#fffdf8",
              padding: 18,
            }}
          >
            <div style={{ fontSize: 13, color: "#7a7a70" }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: "#2f3a2b", margin: "4px 0" }}>
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: "#8a8a80" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Continue learning */}
      <h2 style={{ fontSize: 16, color: "#7a7a70", marginBottom: 10 }}>
        Continue learning
      </h2>
      <div
        style={{
          border: "1px solid #e3e0d6",
          borderRadius: 16,
          background: "linear-gradient(135deg, #fffdf8, #f1f4ea)",
          padding: 22,
          marginBottom: 32,
        }}
      >
        <div style={{ fontSize: 12, color: "#5c7048", fontWeight: 600, marginBottom: 6 }}>
          IN PROGRESS
        </div>
        <Link
          to={`/courses/${current.id}`}
          style={{ fontSize: 20, fontWeight: 700, color: "#2f3a2b", textDecoration: "none" }}
        >
          {current.title}
        </Link>
        <p style={{ margin: "6px 0 14px", color: "#6b6b63" }}>
          Lesson {done + 1} · {current.lessons[done]?.title} · {percent}% complete
        </p>
        <div
          style={{ height: 8, borderRadius: 999, background: "#e3e0d6", marginBottom: 16 }}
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
        <Link
          to={`/courses/${current.id}`}
          style={{
            display: "inline-block",
            padding: "10px 18px",
            borderRadius: 999,
            background: "#5c7048",
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Resume lesson →
        </Link>
      </div>

      {/* My courses */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2 style={{ fontSize: 16, color: "#7a7a70", marginBottom: 10 }}>My courses</h2>
        <Link to="/courses" style={{ fontSize: 14, color: "#5c7048", fontWeight: 500 }}>
          View all →
        </Link>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 14,
        }}
      >
        {courses.map((c) => (
          <Link
            key={c.id}
            to={`/courses/${c.id}`}
            style={{
              border: "1px solid #e3e0d6",
              borderRadius: 14,
              background: "#fffdf8",
              padding: 18,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 600, color: "#2f3a2b" }}>
              {c.title}
            </div>
            <div style={{ fontSize: 13, color: "#7a7a70", marginTop: 6 }}>
              {c.lessons.length} lessons · {c.level}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
