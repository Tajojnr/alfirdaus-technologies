import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pt-24">
      <div className="islamic-grid pointer-events-none absolute inset-0" />

      <div className="site-container relative py-24">
        <div className="max-w-4xl">
          <div className="eyebrow">
            404
          </div>

          <h1 className="page-title mt-7 text-cream">
            This page
            <span className="text-metal block italic">
              is not here.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-cream/45">
            The page may have moved or the address may be incorrect.
          </p>

          <Link
            to="/"
            className="gold-gradient mt-9 inline-flex min-h-14 items-center rounded-full px-8 text-sm font-bold text-ink"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  )
}

export default NotFound