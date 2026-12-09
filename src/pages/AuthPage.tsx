import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

type Mode = "signup" | "signin";

function mapError(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code: unknown }).code)
      : "";

  switch (code) {
    case "auth/invalid-email":
      return "That email address doesn't look right.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Email or password is incorrect.";
    case "auth/email-already-in-use":
      return "An account with that email already exists.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a minute, then try again.";
    case "auth/configuration-not-found":
      return "Email/password sign-in isn't enabled for this project yet.";
    default:
      return "Something went wrong. Please try again.";
  }
}

const inputClass =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition focus:border-[#5f7a52] focus:outline-none focus:ring-2 focus:ring-[#5f7a52]/25";

const labelClass = "block text-sm font-medium text-stone-700 mb-2";

export default function AuthPage() {
  const { user, loading, signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isSignup = mode === "signup";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isSignup) {
        await signUp(name.trim(), email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(mapError(err));
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#f7f6f1]">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md mx-auto">
          <div className="mb-8 flex items-center gap-2">
             <span aria-hidden className="text-[#5c7048] text-3xl">
  ✳
</span>
            <span className="text-xl font-semibold tracking-tight text-stone-900">
              LearnSpace
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl leading-tight text-stone-900">
            Create an account and make learning a part of your everyday.
          </h1>

          <div className="mt-8 rounded-2xl bg-stone-200/60 p-1.5 grid grid-cols-2 gap-1">
            {(["signup", "signin"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  mode === m
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-500 hover:text-stone-700"
                }`}
              >
                {m === "signup" ? "Create account" : "Sign in"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {isSignup && (
              <div>
                <label htmlFor="name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Alex Morgan"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="alex@gmail.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="••••••••"
                  className={`${inputClass} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wide text-stone-500 hover:text-stone-800"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#5f7a52] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#526b47] focus:outline-none focus:ring-2 focus:ring-[#5f7a52]/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Please wait…"
                : isSignup
                  ? "Create your account"
                  : "Sign in"}
              {!submitting && <span aria-hidden>→</span>}
            </button>

            <p className="text-center text-xs text-stone-500">
              By continuing, you agree to our{" "}
              <a href="/terms" className="underline hover:text-stone-700">
                Terms
              </a>{" "}
              and{" "}
              <a href="/privacy" className="underline hover:text-stone-700">
                Privacy Policy
              </a>
              .
            </p>
          </form>
        </div>
      </div>

      <div className="relative hidden lg:flex flex-col justify-center overflow-hidden bg-[#7d9470] px-16 py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#8ba37e]/60"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-24 h-[28rem] w-[28rem] rounded-full bg-[#93aa86]/50"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-56 -left-24 h-[40rem] w-[40rem] rounded-full bg-[#879e79]/50"
        />

        <div className="relative max-w-lg">
          <span className="font-serif text-6xl leading-none text-[#4f6a45]">
            &ldquo;
          </span>
          <blockquote className="mt-2 font-serif text-4xl xl:text-5xl leading-[1.15] text-[#2f3d2a]">
            The beautiful thing about learning is that nobody can take it away
            from you.
          </blockquote>
          <p className="mt-6 text-sm font-medium text-[#3d4f36]">B.B. King</p>
        </div>

        <div className="relative mt-16 flex items-center gap-3 text-sm text-[#3d4f36]">
          <span>Learn something new.</span>
          <span aria-hidden className="text-[#e8ecdf]">
            ✳
          </span>
          <span>Become someone new.</span>
        </div>
      </div>
    </div>
  );
}

