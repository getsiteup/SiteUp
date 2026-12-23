import { Container } from './Container'

const highlights = [
  'Quote request form',
  'Before-and-after sliders',
  'A page for each service',
  'Call button that stays on screen on phones',
] as const

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 bg-neutral-800 py-16 md:py-20 lg:scroll-mt-24"
      aria-label="Sample work"
    >
      <Container>
        <div className="mx-auto max-w-3xl rounded-2xl border border-neutral-700 bg-neutral-900/60 p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-medium text-blue-400">Sample work</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl">
            Sample landscaper website
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-neutral-400">
            A five-page site built for a made-up landscaping company, so you can see what you'd get.
            We're onboarding our first clients now, and their real results will go here.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-neutral-200">
                <svg
                  className="mt-1 h-4 w-4 shrink-0 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href="/sample-landscaper/index.html"
            className="mt-8 inline-flex items-center rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            See the sample site
          </a>
        </div>
      </Container>
    </section>
  )
}
