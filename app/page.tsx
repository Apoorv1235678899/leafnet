import Link from "next/link";

const features = [
  {
    icon: (
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    label: "AI Vision",
    title: "Understand visible symptoms",
    description:
      "Gemini analyzes visual patterns such as discoloration, lesions, tissue changes, and symptom distribution.",
  },
  {
    icon: (
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M3 12h4l3-8 4 16 3-8h4" />
      </svg>
    ),
    label: "Diagnostic Analysis",
    title: "More than a single guess",
    description:
      "LeafNet considers alternative possibilities and provides a confidence estimate instead of presenting every result as certain.",
  },
  {
    icon: (
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M12 3v18" />
        <path d="M3 12h18" />
        <path d="M5.6 5.6l12.8 12.8" />
        <path d="M18.4 5.6 5.6 18.4" />
      </svg>
    ),
    label: "Plant Health",
    title: "From symptoms to action",
    description:
      "Get practical treatment guidance alongside the visual observations and possible conditions identified from the image.",
  },
];

const steps = [
  {
    number: "01",
    title: "Capture",
    description: "Take a clear photo of the affected part of your plant.",
  },
  {
    number: "02",
    title: "Analyze",
    description: "Upload the image and let LeafNet examine the visible symptoms.",
  },
  {
    number: "03",
    title: "Understand",
    description:
      "Review the diagnosis, confidence, possible alternatives, and treatment guidance.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Hero */}
      <section className="relative">
        {/* Background decoration */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-green-100/60 blur-3xl" />

          <div className="absolute right-[-120px] top-40 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />

          <div className="absolute left-[-120px] top-72 h-72 w-72 rounded-full bg-lime-100/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Hero copy */}
            <div className="text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50/80 px-3.5 py-1.5 text-xs font-medium text-green-700 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                Powered by Google Gemini
              </div>

              <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
                Understand
                <br />
                <span className="text-gradient">your plant.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-500 sm:text-lg lg:mx-0">
                Upload a photo of an affected plant and get an AI-assisted
                analysis of its visible symptoms, possible conditions,
                severity, and treatment options.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/upload"
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-200 transition-all hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-xl"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                  >
                    <path d="M12 16V4" />
                    <path d="m7 9 5-5 5 5" />
                    <path d="M4 20h16" />
                  </svg>
                  Start Diagnosis
                </Link>

                <Link
                  href="/history"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
                >
                  View History
                  <span aria-hidden>→</span>
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400 lg:justify-start">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  Image-based analysis
                </span>

                <span className="hidden h-3 w-px bg-slate-200 sm:block" />

                <span>Structured diagnosis</span>

                <span className="hidden h-3 w-px bg-slate-200 sm:block" />

                <span>Diagnosis history</span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-md lg:ml-auto">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/70">
                <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-green-50 via-white to-emerald-50">
                  {/* Botanical illustration */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative h-64 w-64">
                      <div className="absolute left-1/2 top-8 h-52 w-1 -translate-x-1/2 rotate-[18deg] rounded-full bg-green-700/80" />

                      <div className="absolute left-16 top-16 h-20 w-32 -rotate-[32deg] rounded-[100%_0_100%_0] bg-green-500/80" />

                      <div className="absolute right-8 top-24 h-20 w-32 rotate-[28deg] rounded-[0_100%_0_100%] bg-emerald-600/80" />

                      <div className="absolute left-12 top-36 h-16 w-28 -rotate-[12deg] rounded-[100%_0_100%_0] bg-green-600/70" />

                      <div className="absolute right-10 top-40 h-16 w-28 rotate-[15deg] rounded-[0_100%_0_100%] bg-lime-500/70" />

                      <div className="absolute left-1/2 bottom-0 h-20 w-24 -translate-x-1/2 rounded-t-full bg-green-800/80" />
                    </div>
                  </div>

                  {/* Analysis card */}
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                          Example analysis
                        </p>
                        <p className="mt-1 text-sm font-semibold text-slate-900">
                          Visible leaf symptoms detected
                        </p>
                      </div>

                      <div className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700">
                        AI Vision
                      </div>
                    </div>

                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[82%] rounded-full bg-green-500" />
                    </div>

                    <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                      <span>Confidence</span>
                      <span className="font-semibold text-slate-600">
                        82%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating label */}
              <div className="absolute -left-4 top-12 hidden rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-lg sm:flex sm:items-center sm:gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Symptom analysis
              </div>

              <div className="absolute -right-4 bottom-28 hidden rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-lg sm:block">
                Plant health
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
              How LeafNet works
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              From a photo to a clearer picture of plant health.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-lg hover:shadow-green-50"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-3xl font-semibold text-green-600">
                    {step.number}
                  </span>

                  <span className="text-xl text-slate-300 transition-colors group-hover:text-green-400">
                    →
                  </span>
                </div>

                <h3 className="mt-8 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
              Why LeafNet
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Designed around the diagnosis process.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500">
              LeafNet doesn't just return a disease name. It organizes the
              visual evidence into information that is easier to understand
              and act on.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-200/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600 transition-colors group-hover:bg-green-100">
                  {feature.icon}
                </div>

                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-green-600">
                  {feature.label}
                </p>

                <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M12 21c4.5-3.5 8-7.2 8-11.5A4.5 4.5 0 0 0 15.5 5c-1.5 0-2.8.7-3.5 1.8A4.2 4.2 0 0 0 8.5 5 4.5 4.5 0 0 0 4 9.5C4 13.8 7.5 17.5 12 21Z" />
            </svg>
          </div>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Give your plant a closer look.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-500">
            Upload a photo and explore what its visible symptoms might be
            telling you.
          </p>

          <Link
            href="/upload"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-200 transition-all hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-xl"
          >
            Analyze a Plant
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}