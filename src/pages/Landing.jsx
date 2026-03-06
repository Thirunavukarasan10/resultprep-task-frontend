import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-[ minmax(0,1.1fr)_minmax(0,1fr) ] md:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Task Manager SaaS
            </p>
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

            <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] text-neutral-500">
              <span>Fast onboarding</span>
              <span className="h-3 w-px bg-neutral-300" />
              <span>No design clutter</span>
              <span className="h-3 w-px bg-neutral-300" />
              <span>Built for focus</span>
            </div>
          </div>

          {/* Hero illustration / dashboard preview */}
          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] border border-dashed border-neutral-200" />
            <div className="relative space-y-3 rounded-[1.75rem] border border-neutral-200 bg-white p-4 shadow-[0_18px_60px_rgba(0,0,0,0.08)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-neutral-900" />
                  <span className="h-2 w-2 rounded-full bg-neutral-500" />
                  <span className="h-2 w-2 rounded-full bg-neutral-300" />
                </div>
                <span className="rounded-full border border-neutral-200 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-500">
                  Task board
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <div className="col-span-2 space-y-3">
                  <div className="rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-3">
                    <p className="text-xs font-medium text-neutral-500">
                      Inbox
                    </p>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-2 py-1.5 text-[11px]">
                        <span>Outline launch checklist</span>
                        <span className="h-1.5 w-8 rounded-full bg-neutral-900" />
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-2 py-1.5 text-[11px]">
                        <span>Review design system</span>
                        <span className="h-1.5 w-5 rounded-full bg-neutral-400" />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-1 rounded-2xl border border-neutral-200 px-3 py-3">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                        Pending
                      </p>
                      <p className="mt-1 text-xl font-semibold tracking-tight">
                        7
                      </p>
                    </div>
                    <div className="flex-1 rounded-2xl border border-neutral-200 px-3 py-3">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                        Completed
                      </p>
                      <p className="mt-1 text-xl font-semibold tracking-tight">
                        24
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-3">
                  <div className="space-y-2">
                    <div className="h-2 w-16 rounded-full bg-neutral-300" />
                    <div className="h-2 w-12 rounded-full bg-neutral-200" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 rounded-full bg-neutral-900" />
                    <div className="h-1 rounded-full bg-neutral-400" />
                    <div className="h-1 rounded-full bg-neutral-300" />
                  </div>
                  <div className="mt-3 rounded-2xl border border-neutral-200 bg-white px-2 py-2 text-[11px]">
                    <p className="font-medium">Focus session</p>
                    <p className="mt-1 text-neutral-500">
                      3 tasks scheduled today.
                    </p>
                  </div>
                </div>
              </div>
            </div>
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
          TaskFlow &mdash; Minimal task management for focused teams.
        </p>
      </footer>
    </div>
  );
}

