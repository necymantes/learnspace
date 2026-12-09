import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 text-center">
      <h1 className="text-5xl font-semibold tracking-tight text-[#1f2a24]">
        404
      </h1>
      <p className="mt-3 text-[#5c6b60]">This page doesn't exist.</p>
      <Link
        to="/dashboard"
        className="mt-8 inline-block rounded-xl bg-[#4a6b4f] px-6 py-3 font-medium text-white hover:bg-[#3d5a42]"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
