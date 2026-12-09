import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { courses } from "../data/courses";

export default function Profile() {
  const { user, logout } = useAuth();
  const [saved, setSaved] = useState(false);

  const name = user?.displayName ?? "Learner";
  const email = user?.email ?? "—";
  const initials = name
    .split(" ")
    .map((w) => w.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const totalLessons = courses.reduce((n, c) => n + c.lessons.length, 0);
  const doneLessons = courses.reduce(
    (n, c) => n + c.lessons.filter((l) => l.completed).length,
    0
  );
  const inProgress = courses.filter(
    (c) => c.lessons.some((l) => l.completed) &&
      !c.lessons.every((l) => l.completed)
  ).length;

  const stats = [
    { label: "Courses enrolled", value: String(courses.length), sub: `${inProgress} in progress` },
    { label: "Lessons completed", value: String(doneLessons), sub: `of ${totalLessons} total` },
    { label: "Study streak", value: "6 days", sub: "Keep it going 🔥" },
  ];

  return (
    <>
      <h1 style={{ margin: "0 0 20px", fontSize: 26 }}>Profile</h1>

      {/* Header card */}
      <div
        style={{
          border: "1px solid #e3e0d6",
          borderRadius: 18,
          background: "linear-gradient(135deg, #fffdf8, #eef2e6)",
          padding: "26px 24px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
          marginBottom: 28,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            flexShrink: 0,
            borderRadius: "50%",
            background: "#5c7048",
            color: "#fff",
            display: "grid",
            placeItems: "center",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          {initials}
        </div>

        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#2f3a2b" }}>
            {name}
          </div>
          <div style={{ fontSize: 14, color: "#6b6b63", marginTop: 2 }}>
            {email}
          </div>
          <span
            style={{
              display: "inline-block",
              marginTop: 10,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 0.4,
              color: "#5c7048",
              background: "#e3ebd8",
              padding: "4px 10px",
              borderRadius: 999,
            }}
          >
            LEARNER
          </span>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: 14,
          marginBottom: 32,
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

      {/* Account details */}
      <h2 style={{ fontSize: 16, color: "#7a7a70", marginBottom: 12 }}>
        Account details
      </h2>
      <div
        style={{
          border: "1px solid #e3e0d6",
          borderRadius: 16,
          background: "#fffdf8",
          padding: 22,
          marginBottom: 28,
        }}
      >
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            <div style={{ fontSize: 13, color: "#7a7a70", marginBottom: 4 }}>Name</div>
            <div style={{ fontSize: 16, color: "#2f3a2b" }}>{name}</div>
          </div>
          <div>
            <div style={{ fontSize: 13, color: "#7a7a70", marginBottom: 4 }}>Email</div>
            <div style={{ fontSize: 16, color: "#2f3a2b" }}>{email}</div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
          }}
          style={{
            marginTop: 20,
            padding: "10px 18px",
            borderRadius: 999,
            border: "1px solid #5c7048",
            background: "#fff",
            color: "#5c7048",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {saved ? "Saved ✓" : "Edit profile"}
        </button>
      </div>

      {/* Sign out */}
      <div
        style={{
          border: "1px solid #e3e0d6",
          borderRadius: 16,
          background: "#fffdf8",
          padding: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div style={{ fontWeight: 600, color: "#2f3a2b" }}>Sign out</div>
          <div style={{ fontSize: 13, color: "#7a7a70", marginTop: 2 }}>
            You can sign back in anytime.
          </div>
        </div>
        <button
          type="button"
          onClick={() => logout()}
          style={{
            padding: "10px 18px",
            borderRadius: 999,
            border: "1px solid #e3e0d6",
            background: "#fff",
            color: "#6b6b63",
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          Sign out
        </button>
      </div>
    </>
  );
}
