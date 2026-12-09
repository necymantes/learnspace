import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/* ---------- Icons (inline SVG, stroke = currentColor) ---------- */
type IconProps = { size?: number };

const iconBase = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

function HomeIcon({ size = 18 }: IconProps) {
  return (
    <svg {...iconBase(size)}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </svg>
  );
}

function BookIcon({ size = 18 }: IconProps) {
  return (
    <svg {...iconBase(size)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" />
      <path d="M8 7.5h8" />
    </svg>
  );
}

function UserIcon({ size = 18 }: IconProps) {
  return (
    <svg {...iconBase(size)}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

function FlameIcon({ size = 16 }: IconProps) {
  return (
    <svg {...iconBase(size)}>
      <path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-2 1-3.4 1-3.4s.4 2 1.6 2.6C10.4 9.4 12 6.6 12 3z" />
    </svg>
  );
}

function LogoutIcon({ size = 16 }: IconProps) {
  return (
    <svg {...iconBase(size)}>
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
      <path d="M10 8l-4 4 4 4" />
      <path d="M6 12h9" />
    </svg>
  );
}

function SparkIcon({ size = 12 }: IconProps) {
  return (
    <svg {...iconBase(size)} strokeWidth={1.6}>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </svg>
  );
}

/* ---------- Nav ---------- */
const nav = [
  { to: "/dashboard", label: "Dashboard", Icon: HomeIcon },
  { to: "/courses", label: "Courses", Icon: BookIcon },
  { to: "/profile", label: "Profile", Icon: UserIcon },
];

export default function AppLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const firstName = user?.displayName?.split(" ")[0] ?? "there";

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth", { replace: true });
    } catch (err) {
      console.error("Sign out failed", err);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f7f6f1" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          flexShrink: 0,
          borderRight: "1px solid #e3e0d6",
          background: "#fffdf8",
          padding: "24px 16px",
          display: "flex",
          flexDirection: "column",
        }}
      >
       <Link
  to="/dashboard"
  style={{
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontSize: 20,
    fontWeight: 700,
    color: "#2f3a2b",
    textDecoration: "none",
    padding: "0 10px 24px",
  }}
>
  <span style={{ color: "#5c7048", display: "inline-flex", lineHeight: 1 }}>
    <SparkIcon size={22} />
  </span>
  LearnSpace
</Link>


        <nav style={{ display: "grid", gap: 4 }}>
          {nav.map((item) => {
            const active =
              pathname === item.to || pathname.startsWith(item.to + "/");
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 12px",
                  borderRadius: 10,
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: active ? 600 : 400,
                  color: active ? "#2f3a2b" : "#6b6b63",
                  background: active ? "#eef2e6" : "transparent",
                }}
              >
                <item.Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 24 }}>
          <div style={{ fontSize: 13, color: "#7a7a70", padding: "0 12px 10px" }}>
            Signed in as {firstName}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #e3e0d6",
              background: "#fff",
              color: "#6b6b63",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            <LogoutIcon />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <header
          style={{
            height: 64,
            borderBottom: "1px solid #e3e0d6",
            background: "#fffdf8",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 12,
            padding: "0 28px",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 14,
              color: "#6b6b63",
            }}
          >
            <span style={{ color: "#c08a4a", display: "inline-flex" }}>
              <FlameIcon />
            </span>
            6-day streak
          </span>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "#5c7048",
              color: "#fff",
              display: "grid",
              placeItems: "center",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {firstName.charAt(0).toUpperCase()}
          </div>
        </header>

        <main style={{ padding: "32px 28px", maxWidth: 1000 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
