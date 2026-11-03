import Image from 'next/image'
import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="campaign-page">
      <section className="campaign-content" aria-labelledby="campaign-heading">

        <div className="campaign-intro">
          <Link
            className="campaign-logo-link"
            href="/"
            aria-label="On Rocky Mount's Terms home"
          >
            <Image
              className="campaign-logo"
              src="/ormt-logo.svg"
              alt="On Rocky Mount's Terms"
              width={240}
              height={96}
              priority
            />
          </Link>

          <p className="campaign-tagline">
            Every limit monitored. Every promise enforced.
          </p>

          <h1 id="campaign-heading">
            Rocky Mount can grow and get a fair deal.
          </h1>

          <p className="campaign-description">
            On Rocky Mount’s Terms is a public scorecard that measures any major
            development against five standards: developer pays, local jobs,
            monitored environmental limits, community voice, and protection for
            the city’s grid and ratepayers.
          </p>
        </div>

        <div className="campaign-signup">
          <p className="campaign-signup-copy">
            Our full site is coming soon. Sign up and we’ll tell you when it’s
            live, and when public hearings are scheduled.
          </p>

          <div className="signup-form">
            <button
              className="signup-trigger"
              type="button"
              data-tally-open="dbE9AD"
            >
              Sign up for updates
            </button>
          </div>
        </div>

      </section>

      <footer className="campaign-footer">
        <p>
          A public education and advocacy campaign by Garvey Labs, measured
          against the Grid-Positive standards. Funded by Carolinas Gateway
          Partnership.
        </p>
      </footer>
    </main>
  )
}