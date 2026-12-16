
import Link from "next/link";

const features = [
  {
    icon: "▦",
    title: "Inventory Management",
    description:
      "Track available stock, monitor inventory movements, and identify low-stock products before they affect orders.",
    tag: "STOCK CONTROL",
  },
  {
    icon: "♙",
    title: "Customer Management",
    description:
      "Keep customer profiles, GSTIN, contact details, credit limits, outstanding balances, and purchase history together.",
    tag: "CUSTOMER RELATIONSHIPS",
  },
  {
    icon: "⇄",
    title: "Orders & Sales",
    description:
      "Create customer orders, manage order statuses, and connect every sale with the products and customers involved.",
    tag: "SALES OPERATIONS",
  },
  {
    icon: "▤",
    title: "Invoices & Payments",
    description:
      "Generate invoices, record collections, track due payments, and understand what your customers still owe.",
    tag: "FINANCIAL CONTROL",
  },
  {
    icon: "⌁",
    title: "Business Analytics",
    description:
      "Get visibility into revenue, collections, outstanding amounts, recent transactions, and order activity.",
    tag: "BUSINESS INSIGHTS",
  },
  {
    icon: "♧",
    title: "Team Management",
    description:
      "Manage employees and control access through administrator, manager, employee, and viewer roles.",
    tag: "TEAM & ACCESS",
  },
];

const steps = [
  {
    number: "01",
    title: "Set up your business",
    description:
      "Add your customers, products, employees, and opening inventory.",
  },
  {
    number: "02",
    title: "Manage daily operations",
    description:
      "Create orders, update stock, generate invoices, and record payments.",
  },
  {
    number: "03",
    title: "Stay in control",
    description:
      "Review collections, outstanding balances, sales, and inventory from one dashboard.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFBF9] text-[#17251F]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-[#E8ECE8] bg-[#FAFBF9]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174B39] text-xl font-bold text-white">
              O
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight">
                OpsFlow<span className="text-[#398568]">.</span>
              </p>
              <p className="text-[9px] font-medium tracking-[0.2em] text-gray-500">
                BUSINESS OPERATIONS
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-medium text-gray-600 md:flex">
            <a href="#features" className="hover:text-[#174B39]">
              Features
            </a>
            <a href="#workflow" className="hover:text-[#174B39]">
              How it works
            </a>
            <a href="#industries" className="hover:text-[#174B39]">
              Who it's for
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-sm font-semibold text-[#174B39] sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-[#174B39] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#23654D]"
            >
              Get Started →
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-20 pt-20 lg:px-10 lg:pt-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#DCEDE2] opacity-60 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D9E8DD] bg-[#EFF6F0] px-4 py-2 text-xs font-semibold tracking-wide text-[#28674C]">
                <span className="h-2 w-2 rounded-full bg-[#3D9A69]" />
                BUSINESS MANAGEMENT, SIMPLIFIED
              </div>

              <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px]">
                Your entire business.
                <span className="block text-[#398568]">
                  One connected system.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-[#69766E] sm:text-lg">
                Manage inventory, customers, sales, invoices, and payments
                without juggling spreadsheets and disconnected records.
                Everything your business needs, working together.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/login"
                  className="rounded-xl bg-[#174B39] px-8 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-[#174B39]/15 transition hover:-translate-y-1 hover:bg-[#23654D]"
                >
                  Get Started with OpsFlow →
                </Link>

                <a
                  href="#features"
                  className="rounded-xl border border-[#DDE4DD] bg-white px-8 py-4 text-center text-sm font-semibold text-[#263B30] transition hover:border-[#398568]"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#78847C]">
                <span>✓ Connected business workflows</span>
                <span>✓ Role-based access</span>
                <span>✓ Centralized records</span>
              </div>
            </div>

            {/* DASHBOARD PREVIEW */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-3xl bg-[#DCEDE2] opacity-50 blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl border border-[#E1E8E1] bg-white shadow-2xl shadow-[#1C4933]/10">
                {/* Dashboard header */}
                <div className="flex items-center justify-between border-b border-[#EDF0ED] px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#174B39] text-sm font-bold text-white">
                      O
                    </div>
                    <span className="text-sm font-bold">OpsFlow</span>
                  </div>
                  <span className="rounded-full bg-[#EDF7EF] px-3 py-1.5 text-[10px] font-semibold text-[#398568]">
                    ● SAMPLE WORKSPACE
                  </span>
                </div>

                <div className="flex">
                  {/* Sidebar */}
                  <div className="hidden w-40 shrink-0 border-r border-[#EDF0ED] bg-[#FCFDFC] p-4 sm:block">
                    <p className="mb-5 text-[9px] font-bold tracking-widest text-gray-400">
                      WORKSPACE
                    </p>
                    {[
                      "▦ Overview",
                      "♙ Customers",
                      "▤ Products",
                      "▥ Inventory",
                      "⇄ Orders",
                      "▧ Invoices",
                      "₹ Payments",
                    ].map((item, index) => (
                      <div
                        key={item}
                        className={`mb-2 rounded-lg px-2 py-2.5 text-[10px] font-medium ${
                          index === 0
                            ? "bg-[#EAF3EC] text-[#23654D]"
                            : "text-gray-500"
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Dashboard content */}
                  <div className="min-w-0 flex-1 bg-[#FAFBF9] p-4 sm:p-5">
                    <div className="mb-5">
                      <p className="text-[10px] text-gray-500">
                        BUSINESS OVERVIEW
                      </p>
                      <h3 className="mt-1 text-lg font-bold">
                        Dashboard
                      </h3>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Your business at a glance
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {
                          label: "Total Revenue",
                          value: "₹8,45,000",
                          color: "text-[#23654D]",
                        },
                        {
                          label: "Outstanding",
                          value: "₹1,24,500",
                          color: "text-orange-600",
                        },
                        {
                          label: "Total Orders",
                          value: "128",
                          color: "text-blue-700",
                        },
                        {
                          label: "Collections",
                          value: "₹6,20,500",
                          color: "text-[#23654D]",
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-[#E8ECE8] bg-white p-3 sm:p-4"
                        >
                          <p className="text-[9px] text-gray-500 sm:text-[10px]">
                            {item.label}
                          </p>
                          <p
                            className={`mt-2 text-base font-bold sm:text-xl ${item.color}`}
                          >
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Chart */}
                    <div className="mt-4 rounded-xl border border-[#E8ECE8] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold">
                          Revenue Overview
                        </p>
                        <span className="text-[9px] text-gray-400">
                          Last 7 months
                        </span>
                      </div>

                      <div className="mt-6 flex h-28 items-end gap-2">
                        {[42, 65, 52, 80, 58, 90, 73, 100, 82, 94, 68, 88].map(
                          (height, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-t-sm bg-[#398568]"
                              style={{ height: `${height}%`, opacity: 0.45 + i * 0.04 }}
                            />
                          )
                        )}
                      </div>
                    </div>

                    {/* Activity */}
                    <div className="mt-4 rounded-xl border border-[#E8ECE8] bg-white p-4">
                      <p className="mb-4 text-xs font-semibold">
                        Recent Activity
                      </p>
                      {[
                        ["New order received", "ORD-1024", "Processing"],
                        ["Payment recorded", "INV-0082", "Completed"],
                        ["Stock updated", "Cement 50kg", "Updated"],
                      ].map((item) => (
                        <div
                          key={item[1]}
                          className="flex items-center justify-between border-t border-[#F0F2F0] py-3 first:border-0"
                        >
                          <div>
                            <p className="text-[10px] font-semibold">
                              {item[0]}
                            </p>
                            <p className="mt-1 text-[9px] text-gray-400">
                              {item[1]}
                            </p>
                          </div>
                          <span className="text-[9px] font-medium text-[#398568]">
                            {item[2]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] text-gray-400">
                Illustrative dashboard preview · Sample business data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-[#E7ECE7] bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-5 text-sm font-medium text-[#617068]">
          <span>Inventory Control</span>
          <span className="hidden text-[#CBD5CD] sm:block">✳</span>
          <span>Customer Management</span>
          <span className="hidden text-[#CBD5CD] sm:block">✳</span>
          <span>Sales & Orders</span>
          <span className="hidden text-[#CBD5CD] sm:block">✳</span>
          <span>Invoices & Payments</span>
          <span className="hidden text-[#CBD5CD] sm:block">✳</span>
          <span>Business Analytics</span>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#398568]">
              ONE PLATFORM. CONNECTED OPERATIONS.
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Stop managing your business in pieces.
            </h2>
            <p className="mt-5 leading-8 text-[#748078]">
              Your inventory, customers, orders, and finances are all
              connected. OpsFlow brings them into one practical workflow.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-[#E6ECE6] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A8CDB4] hover:shadow-xl hover:shadow-[#174B39]/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3EC] text-2xl text-[#28674C]">
                  {feature.icon}
                </div>
                <p className="mt-7 text-[9px] font-bold tracking-[0.15em] text-[#398568]">
                  {feature.tag}
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#758078]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECTED WORKFLOW */}
      <section id="workflow" className="bg-[#EDF3ED] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#398568]">
                BUILT AROUND REAL BUSINESS WORKFLOWS
              </p>
              <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                Every transaction tells a connected story.
              </h2>
              <p className="mt-6 leading-8 text-[#69766E]">
                An order affects inventory. An invoice connects to a sale.
                A payment reduces what a customer owes. OpsFlow keeps these
                relationships together instead of making you reconcile
                everything manually.
              </p>

              <Link
                href="/login"
                className="mt-8 inline-flex rounded-xl bg-[#174B39] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#23654D]"
              >
                Explore OpsFlow →
              </Link>
            </div>

            <div className="rounded-2xl border border-[#DCE6DC] bg-white p-6 shadow-sm sm:p-8">
              <p className="mb-7 text-xs font-bold tracking-widest text-gray-400">
                HOW YOUR BUSINESS CONNECTS
              </p>

              {[
                {
                  icon: "♙",
                  title: "Customer",
                  desc: "Customer places an order",
                },
                {
                  icon: "⇄",
                  title: "Sales Order",
                  desc: "Products and quantities are recorded",
                },
                {
                  icon: "▥",
                  title: "Inventory",
                  desc: "Stock is updated through the order workflow",
                },
                {
                  icon: "▤",
                  title: "Invoice",
                  desc: "A bill is associated with the order",
                },
                {
                  icon: "₹",
                  title: "Payment",
                  desc: "Collections update outstanding balances",
                },
              ].map((item, i) => (
                <div key={item.title} className="relative flex gap-4 pb-7 last:pb-0">
                  {i !== 4 && (
                    <div className="absolute left-[19px] top-11 h-full w-px bg-[#C9DCCB]" />
                  )}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EC] font-bold text-[#28674C]">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-[#7A867D]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#398568]">
            MADE FOR EVERYDAY OPERATIONS
          </p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight">
            Built for businesses that move goods.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#748078]">
            From managing stock in a warehouse to tracking customer credit
            and daily collections, OpsFlow is designed around distributor
            workflows.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: "▥",
                title: "Steel & Cement",
                desc: "Track materials, stock availability, customer orders, and outstanding credit.",
              },
              {
                icon: "▦",
                title: "Hardware Distributors",
                desc: "Organize product catalogues, inventory, repeat customers, and sales.",
              },
              {
                icon: "▧",
                title: "Small Distributors",
                desc: "Bring purchasing, sales, invoices, and collections into one workflow.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E6ECE6] bg-white p-8 text-left transition hover:shadow-lg"
              >
                <span className="text-3xl text-[#398568]">{item.icon}</span>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#758078]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GETTING STARTED */}
      <section className="border-y border-[#E6ECE6] bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#398568]">
              GET STARTED
            </p>
            <h2 className="mt-5 text-4xl font-bold">
              Simple to get started. Built to scale.
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <p className="text-4xl font-bold text-[#B7D2BE]">
                  {step.number}
                </p>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#758078]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#174B39] px-7 py-16 text-center text-white sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[50px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#398568]/30 blur-3xl" />

          <div className="relative">
            <p className="text-xs font-bold tracking-[0.2em] text-[#A8D4B7]">
              TAKE CONTROL OF YOUR OPERATIONS
            </p>
            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Spend less time managing records. More time growing your business.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#C2D7CA]">
              Bring your business operations together with OpsFlow.
              Your customers, stock, sales, and finances in one place.
            </p>

            <Link
              href="/login"
              className="mt-9 inline-flex rounded-xl bg-white px-8 py-4 text-sm font-bold text-[#174B39] transition hover:-translate-y-1 hover:bg-[#EAF3EC]"
            >
              Get Started with OpsFlow →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E6ECE6] bg-white px-6 py-9 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Link href="/" className="text-xl font-bold">
            OpsFlow<span className="text-[#398568]">.</span>
          </Link>

          <p className="text-center text-xs text-[#87928A]">
            © 2026 OpsFlow. Simplifying business operations.
          </p>

          <div className="flex gap-6 text-xs font-medium text-[#69766E]">
            <a
              href="https://github.com/harshbarai2516/opsflow"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#174B39]"
            >
              GitHub
            </a>
            <Link href="/login" className="hover:text-[#174B39]">
              Login →
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
