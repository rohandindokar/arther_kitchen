import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/60">
      {/* Gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Main Footer */}
      <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-center" style={{ paddingTop: '8rem', paddingBottom: '6rem' }}>
        {/* Brand */}
        <div className="flex flex-col items-center">
          <Link href="/" className="group inline-block">
            <span className="font-heading text-[2rem] font-semibold italic tracking-wide text-cream">
              Arthur&apos;s
            </span>
            <span className="font-heading text-[2rem] font-light italic tracking-wide text-gold/70">
              {" "}Theme
            </span>
          </Link>
          <p className="font-body text-sm leading-loose text-cream/40 mt-6 md:mt-8">
            Good food is one of the finest pleasures of life. European fine
            dining since 1997.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            {["WiFi", "Valet", "Delivery"].map((s) => (
              <span
                key={s}
                className="font-body text-xs uppercase tracking-[0.2em] text-gold/50 border border-gold/20 px-3 py-1.5"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Locations */}
        <div>
          <FooterHeading>Locations</FooterHeading>
          <div className="space-y-8">
            {[
              {
                name: "Koregaon Park, Pune",
                detail: "Vrindavan Apartment, Lane 6",
                phone: "020 26152710",
                phoneHref: "tel:02026152710",
              },
              {
                name: "Baner, Pune",
                detail: "25, Balewadi High Street",
                phone: "020 65332710",
                phoneHref: "tel:02065332710",
              },
              {
                name: "Candolim, Goa",
                detail: "The Acacia Hotel & Spa",
                phone: "9146032710",
                phoneHref: "tel:9146032710",
              },
            ].map((loc) => (
              <div key={loc.name}>
                <p className="font-body text-base text-cream/80 font-medium mb-1">
                  {loc.name}
                </p>
                <p className="font-body text-sm text-cream/40 mb-1 leading-relaxed">
                  {loc.detail}
                </p>
                <a
                  href={loc.phoneHref}
                  className="font-body text-sm text-cream/40 hover:text-gold transition-colors duration-300"
                >
                  {loc.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Hours & Contact */}
        <div>
          <FooterHeading>Hours</FooterHeading>
          <div className="space-y-3 text-base font-body">
            <p className="text-cream/50">Monday &ndash; Sunday</p>
            <p className="text-cream/80 font-medium leading-relaxed">11:30 AM &ndash; 11:30 PM</p>
          </div>

          <div className="mt-12">
            <FooterHeading>Contact</FooterHeading>
            <a
              href="mailto:arthurstheme@gmail.com"
              className="font-body text-base text-cream/50 hover:text-gold transition-colors duration-300"
            >
              arthurstheme@gmail.com
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <FooterHeading>Explore</FooterHeading>
          <ul className="space-y-5">
            {[
              { href: "/", label: "Home" },
              { href: "/menu", label: "Our Menu" },
              { href: "/visit", label: "Visit & Gallery" },
              { href: "/reservations", label: "Reservations" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body text-base text-cream/50 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="section-container py-6 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <p className="font-body text-sm text-cream/30 tracking-wide" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} Arthur&apos;s Theme. All rights
            reserved.
          </p>
          <span className="hidden md:inline text-cream/20">&middot;</span>
          <p className="font-body text-sm text-cream/30 tracking-wide italic">
            European Fine Dining Since 1997
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-heading text-[0.95rem] font-light text-gold/60 tracking-wide mb-5">
      {children}
    </h4>
  );
}
