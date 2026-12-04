
import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "⌘",
    title: "Code Intelligence",
    description:
      "Understand complex codebases faster. Get meaningful insights into architecture, dependencies, and code quality.",
  },
  {
    number: "02",
    icon: "◈",
    title: "AI-Powered Analysis",
    description:
      "Use intelligent analysis to identify bottlenecks, technical debt, and potential improvements in your projects.",
  },
  {
    number: "03",
    icon: "⟁",
    title: "Developer Insights",
    description:
      "Turn project activity and code metrics into actionable insights that help engineering teams make better decisions.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080B12] text-white">
      {/* Navbar */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-bold">
            D
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Dev<span className="text-blue-500">Intel</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm text-gray-400 md:flex">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#how-it-works" className="transition hover:text-white">
            How it works
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </div>

        <Link
          href="/login"
          className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium transition hover:border-blue-500 hover:bg-blue-500/10"
        >
          Login <span className="ml-1">↗</span>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-20 text-center lg:px-10 lg:pt-28">
        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="relative z-10 mb-8 flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
          INTELLIGENCE FOR MODERN ENGINEERING
        </div>

        <h1 className="relative z-10 max-w-5xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Understand your code.
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Engineer smarter.
          </span>
        </h1>

        <p className="relative z-10 mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
          A smarter way to understand, analyze, and improve your software
          projects. Turn complex codebases into clear, actionable
          engineering intelligence.
        </p>

        <div className="relative z-10 mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/login"
            className="rounded-xl bg-blue-600 px-8 py-4 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Get Started <span className="ml-2">→</span>
          </Link>

          <a
            href="#features"
            className="rounded-xl border border-white/15 px-8 py-4 text-sm font-semibold text-gray-300 transition hover:border-white/40 hover:bg-white/5"
          >
            Explore Platform
          </a>
        </div>

        <div className="relative z-10 mt-16 flex items-center gap-6 text-xs text-gray-500">
          <span>AI-POWERED</span>
          <span className="h-1 w-1 rounded-full bg-gray-600" />
          <span>ENGINEERING INSIGHTS</span>
          <span className="h-1 w-1 rounded-full bg-gray-600" />
          <span>BUILT FOR DEVELOPERS</span>
        </div>

        {/* Dashboard Preview */}
        <div className="relative z-10 mt-20 w-full max-w-5xl">
          <div className="rounded-2xl border border-white/10 bg-[#111722] p-2 shadow-2xl shadow-blue-950/40 sm:p-4">
            <div className="overflow-hidden rounded-xl border border-white/5 bg-[#0B1019]">
              {/* Window header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-gray-500">
                  devintel / project-overview
                </span>
                <span className="text-xs text-blue-400">● Live</span>
              </div>

              <div className="grid gap-5 p-5 text-left md:grid-cols-3">
                {/* Sidebar */}
                <div className="hidden space-y-5 border-r border-white/5 pr-5 md:block">
                  <p className="text-xs font-semibold text-gray-500">
                    WORKSPACE
                  </p>
                  <div className="space-y-4 text-sm text-gray-400">
                    <p className="text-blue-400">▦ Overview</p>
                    <p>⌘ Code Analysis</p>
                    <p>◈ AI Insights</p>
                    <p>⌁ Dependencies</p>
                    <p>⚙ Settings</p>
                  </div>
                </div>

                {/* Main dashboard */}
                <div className="space-y-5 md:col-span-2">
                  <div>
                    <p className="text-xs text-gray-500">
                      PROJECT OVERVIEW
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">
                      Engineering Dashboard
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      ["Files Analyzed", "1,284", "+12.4%"],
                      ["Code Quality", "92/100", "Excellent"],
                      ["Dependencies", "48", "Tracked"],
                    ].map((item) => (
                      <div
                        key={item[0]}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <p className="text-xs text-gray-500">{item[0]}</p>
                        <p className="mt-3 text-2xl font-semibold">
                          {item[1]}
                        </p>
                        <p className="mt-1 text-xs text-green-400">
                          {item[2]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">
                        Code Quality Overview
                      </p>
                      <span className="text-xs text-blue-400">
                        Last 7 days
                      </span>
                    </div>

                    <div className="mt-7 flex h-28 items-end gap-3">
                      {[40, 65, 48, 78, 60, 90, 72, 95, 68, 85, 100, 80].map(
                        (height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-700 to-blue-400 opacity-80 transition hover:opacity-100"
                            style={{ height: `${height}%` }}
                          />
                        )
                      )}
                    </div>
                    <div className="mt-3 flex justify-between text-[10px] text-gray-600">
                      <span>MON</span>
                      <span>TUE</span>
                      <span>WED</span>
                      <span>THU</span>
                      <span>FRI</span>
                      <span>SAT</span>
                      <span>SUN</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-300">
                      ◈ AI Engineering Insight
                    </div>
                    <p className="mt-2 text-xs leading-6 text-gray-400">
                      Your project architecture shows opportunities for
                      dependency optimization and improved modularity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-600">
            Illustrative dashboard preview
          </p>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-white/5 bg-[#0B1019] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              PLATFORM CAPABILITIES
            </p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything your codebase needs.
              <span className="text-gray-500">
                {" "}All in one place.
              </span>
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              Move beyond writing code. Get the intelligence needed to
              understand what you build and how to make it better.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-2xl border border-white/10 bg-[#111722] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl text-blue-400">
                    {feature.icon}
                  </span>
                  <span className="text-xs text-gray-600">
                    {feature.number}
                  </span>
                </div>
                <h3 className="mt-9 text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
                <div className="mt-7 text-sm text-blue-400 transition group-hover:translate-x-2">
                  Explore capability →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            SIMPLE WORKFLOW
          </p>
          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            From code to clarity.
          </h2>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              ["01", "Connect your project", "Bring your codebase into your workspace."],
              ["02", "Analyze with intelligence", "Let the platform uncover patterns and insights."],
              ["03", "Make smarter decisions", "Use actionable intelligence to improve your engineering."],
            ].map((step) => (
              <div key={step[0]} className="relative">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-lg font-bold text-blue-400">
                  {step[0]}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{step[1]}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-400">
                  {step[2]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="px-6 pb-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950 via-[#111C35] to-[#111722] px-6 py-16 text-center sm:px-12">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              BUILD WITH INTELLIGENCE
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold sm:text-5xl">
              Your next engineering breakthrough starts here.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400">
              Get a deeper understanding of your projects and make every
              engineering decision count.
            </p>
            <Link
              href="/login"
              className="mt-9 inline-flex items-center rounded-xl bg-blue-600 px-8 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Get Started Now <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 sm:flex-row">
          <Link href="/" className="font-semibold text-white">
            Dev<span className="text-blue-500">Intel</span>
          </Link>
          <p>© 2026 Developer Intelligence Platform. All rights reserved.</p>
          <Link href="/login" className="transition hover:text-white">
            Login →
          </Link>
        </div>
      </footer>
    </main>
  );
}
