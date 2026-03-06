import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import illustration from "../assets/task-illustration.jpg";

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 py-10 sm:px-6 lg:px-8">

        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center">

          {/* LEFT SIDE */}
          <div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Manage Your Tasks
              <span className="block">Smarter.</span>
            </h1>

            <p className="mt-5 max-w-md text-sm text-neutral-600 sm:text-base">
              Organize work, track progress, and stay productive with a clean
              task management dashboard built for modern teams.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center rounded-full border border-black bg-black px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
              >
                Get Started
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center rounded-full border border-neutral-300 px-5 py-2 text-xs font-medium uppercase tracking-wide text-neutral-800 transition hover:border-black hover:text-black"
              >
                Login
              </Link>
            </div>

          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="flex items-center justify-center">
            <img
              src={illustration}
              alt="Task Manager Illustration"
              className="w-full max-w-[480px] object-contain"
            />
          </div>

        </section>

        {/* Features */}
        <section
          id="features"
          className="grid gap-8 border-t border-neutral-200 pt-10 md:grid-cols-3"
        >
          <div className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Features
            </h2>
            <p className="max-w-xs text-sm text-neutral-600">
              Everything you need to keep tasks organized across projects and
              teams in a single, focused workspace.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-tight">
              Minimal dashboard
            </h3>
            <p className="text-sm text-neutral-600">
              A clean black-and-white interface keeps attention on work, not the
              UI. Cards, shadows, and subtle motion create a calm experience.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-tight">
              Real-time status
            </h3>
            <p className="text-sm text-neutral-600">
              See pending and completed work at a glance. Filter, update, and
              complete tasks with just a couple of clicks.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section
          id="pricing"
          className="rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-8 text-center shadow-sm sm:px-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Get started in minutes
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            A single workspace for all your tasks.
          </h2>

          <p className="mt-3 text-sm text-neutral-600">
            Free to start. No credit card required. Upgrade only when your team
            is ready.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center rounded-full border border-black bg-black px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
            >
              Create free account
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center rounded-full border border-neutral-300 px-5 py-2 text-xs font-medium uppercase tracking-wide text-neutral-800 transition hover:border-black hover:text-black"
            >
              Login
            </Link>
          </div>
        </section>

      </main>

      <footer
        id="contact"
        className="border-t border-neutral-200 py-6 text-center text-[11px] text-neutral-500"
      >
        <p>
          Task Manager — Minimal task management for focused teams.
        </p>
      </footer>
    </div>
  );
}