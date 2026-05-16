import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-navy-deep" style={{ paddingTop: 48, paddingBottom: 48 }}>
      <div className="max-w-6xl mx-auto px-8 md:px-12 lg:px-20">

        {/* ── Main row ── */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:items-start">

          {/* Left: logo + tagline */}
          <div>
            <Logo theme="dark" size={160} />
            <p
              className="font-body italic text-muted-blue mt-4"
              style={{ fontSize: 14 }}
            >
              Building the Future of Africa through Innovation
            </p>
          </div>

          {/* Right: contact details */}
          <address
            className="not-italic font-body text-white space-y-2"
            style={{ fontSize: 13 }}
          >
            <p>Accra, Ghana</p>
            <p>
              <a
                href="tel:+233242761279"
                className="hover:text-sunset-gold transition-colors duration-200 focus-visible:outline-sunset-gold focus-visible:outline-offset-2"
              >
                +233 242 761 279
              </a>
            </p>
            <p>
              <a
                href="mailto:hello@leoelholdings.com"
                className="hover:text-sunset-gold transition-colors duration-200 focus-visible:outline-sunset-gold focus-visible:outline-offset-2"
              >
                hello@leoelholdings.com
              </a>
            </p>
          </address>
        </div>

        {/* ── Gold rule ── */}
        <div className="mt-12 mb-6 h-px bg-sunset-gold" />

        {/* ── Copyright ── */}
        <p
          className="font-body text-center"
          style={{ fontSize: 12, color: 'rgba(168, 191, 218, 0.6)' }}
        >
          &copy; 2026 Leoel Holdings. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
