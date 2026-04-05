import Image from "next/image";
import Link from "next/link";
import { OrnamentDivider, SectionLabel } from "@/components/Ornament";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", alt: "Fine dining table setting", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", alt: "Grilled meat dish", span: "" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Gourmet plated dish", span: "" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", alt: "Wood-fired pizza", span: "" },
  { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80", alt: "Dessert selection", span: "" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", alt: "Restaurant interior ambiance", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Steak dinner", span: "" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", alt: "Restaurant bar area", span: "" },
  { src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80", alt: "Pasta dish", span: "" },
  { src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&q=80", alt: "Wine and dining", span: "" },
  { src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80", alt: "Grilled salmon", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80", alt: "Chocolate dessert", span: "" },
];

const locations = [
  {
    name: "Koregaon Park, Pune",
    address: "Vrindavan Apartment, Lane 6, Koregaon Park, Pune",
    phone: "020 26152710, 66032710",
    phoneHref: "tel:02026152710",
    email: "arthurstheme333@gmail.com",
    flagship: true,
  },
  {
    name: "Baner, Pune",
    address: "25, Balewadi High Street, Baner-Balewadi Link Road, Baner, Pune",
    phone: "020 65332710",
    phoneHref: "tel:02065332710",
    email: "arthurstheme@gmail.com",
    flagship: false,
  },
  {
    name: "Candolim, Goa",
    address: "The Acacia Hotel and Spa, Sequeira Vaddo, Main Candolim Road, Candolim, Goa",
    phone: "9146032710, 9689508020",
    phoneHref: "tel:9146032710",
    email: "arthurstheme@gmail.com",
    flagship: false,
  },
];

const faqItems = [
  {
    q: "What is the dress code?",
    a: "Smart casual. We kindly request that guests avoid sportswear, flip-flops, and beachwear.",
  },
  {
    q: "Do you accommodate dietary restrictions?",
    a: "Absolutely. Our kitchen can cater to vegetarian, vegan, gluten-free, and other dietary needs. Please inform us when booking.",
  },
  {
    q: "Can I modify or cancel my reservation?",
    a: "Yes. Please call the respective location at least 4 hours before your reservation time to modify or cancel.",
  },
  {
    q: "Is there parking available?",
    a: "Complimentary valet parking is available at all locations.",
  },
  {
    q: "Do you take walk-ins?",
    a: "Walk-ins are welcome subject to availability, but we recommend reservations for the best experience.",
  },
];

export default function VisitPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Restaurant interior"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/20 via-transparent to-ink/20" />
        <div className="relative z-10 text-center section-container">
          <SectionLabel>Experience Arthur&apos;s Theme</SectionLabel>
          <OrnamentDivider className="my-4 max-w-[200px] mx-auto" />
          <h1 className="font-heading text-[1.75rem] md:text-[2.25rem] font-light text-cream tracking-wide">
            Visit <span className="italic">&amp; Gallery</span>
          </h1>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ink overflow-hidden" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="section-container">
          <div className="flex flex-col items-center mb-14 fade-up">
            <SectionLabel>A Visual Feast</SectionLabel>
            <h2 className="font-heading text-[1.625rem] md:text-[2.125rem] font-light text-cream tracking-wide mt-4 text-center">
              Gallery
            </h2>
            <p className="font-body text-cream/30 text-sm mt-3 max-w-md leading-relaxed text-center">
              Glimpses of our dining spaces, signature dishes, and the moments
              that make every visit memorable.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[240px]">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`gallery-item relative rounded-sm group fade-up delay-${Math.min(idx % 4 + 1, 4)} ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute top-2 left-2 w-5 h-5 border-t border-l border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <div className="absolute bottom-2 right-2 w-5 h-5 border-b border-r border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-cream overflow-hidden" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="flex flex-col items-center w-full fade-up" style={{ padding: '0 2rem' }}>
          <span className="block font-heading text-[3rem] md:text-[4rem] leading-none text-gold/20 -mb-8 md:-mb-12" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="font-heading text-[1.25rem] md:text-[1.5rem] text-brown italic font-light leading-[1.8] tracking-wide max-w-2xl text-center">
            Arthur&apos;s Theme is an absolute gem! The ambiance and food took us
            straight to Europe. The steak was cooked to perfection.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="w-10 h-px bg-gold/40" aria-hidden="true" />
            <cite className="font-body text-maroon/70 text-xs uppercase tracking-[0.25em] not-italic font-medium">
              Trisha Mondal
            </cite>
            <span className="w-10 h-px bg-gold/40" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="parchment-bg" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="section-container">
          <div className="text-center mb-16 fade-up">
            <SectionLabel>Find Us</SectionLabel>
            <OrnamentDivider className="my-5 max-w-xs mx-auto" />
            <h2 className="font-heading text-[1.625rem] md:text-[2.125rem] font-light text-maroon-dark tracking-wide">
              Our Locations
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {locations.map((loc, idx) => (
              <div
                key={loc.name}
                className={`fade-up delay-${idx + 1} ${loc.flagship ? "decorative-frame" : ""}`}
              >
                <div
                  className={`h-full p-10 md:p-12 text-center ${
                    loc.flagship ? "bg-white shadow-md" : "bg-white/60 border border-gold/10"
                  }`}
                >
                  {loc.flagship && (
                    <span className="inline-block font-body text-[10px] uppercase tracking-[0.25em] text-gold-dark bg-gold/10 px-3 py-1 mb-4 font-medium">
                      Flagship &middot; Since 1997
                    </span>
                  )}
                  <h3 className="font-heading text-xl font-light text-maroon tracking-wide mb-5">
                    {loc.name}
                  </h3>
                  <div className="space-y-3 text-sm font-body text-brown-light/70">
                    <p>{loc.address}</p>
                    <p>
                      <a href={loc.phoneHref} className="hover:text-maroon transition-colors duration-300">
                        {loc.phone}
                      </a>
                    </p>
                    <p>
                      <a href={`mailto:${loc.email}`} className="hover:text-maroon transition-colors duration-300">
                        {loc.email}
                      </a>
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-gold/10">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-gold-dark mb-1 font-body font-medium">
                      Hours
                    </p>
                    <p className="font-body text-sm text-brown-light/60">
                      Mon &ndash; Sun: 11:30 AM &ndash; 11:30 PM
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Good to Know / FAQ */}
      <section className="bg-cream" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="flex flex-col items-center w-full" style={{ padding: '0 2rem' }}>
          <div className="w-full max-w-3xl">
          <div className="flex flex-col items-center mb-14 fade-up">
            <SectionLabel>Before You Visit</SectionLabel>
            <OrnamentDivider className="my-5" />
            <h2 className="font-heading text-[1.625rem] md:text-[2.125rem] font-light text-maroon-dark tracking-wide text-center">
              Good to Know
            </h2>
          </div>

          <div className="space-y-0 fade-up">
            {faqItems.map((item, idx) => (
              <div
                key={idx}
                className="py-8 border-b border-gold/10 first:border-t first:border-gold/10 text-center"
              >
                <h3 className="font-heading text-lg text-ink/80 font-medium tracking-wide">
                  {item.q}
                </h3>
                <p className="font-body text-sm text-brown-light/60 leading-loose mt-4">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative bg-ink overflow-hidden" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.04),transparent_70%)]" />
        <div className="relative flex justify-center w-full" style={{ padding: '0 2rem' }}>
          <div className="w-full max-w-4xl">
          <div className="grid sm:grid-cols-3 gap-10 text-center">
            {[
              { label: "Free WiFi", desc: "High-speed connectivity" },
              { label: "Home Delivery", desc: "Across all locations" },
              { label: "Valet Parking", desc: "Complimentary service" },
            ].map((svc) => (
              <div key={svc.label} className="flex flex-col items-center">
                <span className="block w-8 h-px bg-gold/30 mb-4" aria-hidden="true" />
                <p className="font-heading text-lg font-light text-cream tracking-wide">
                  {svc.label}
                </p>
                <p className="font-body text-cream/30 text-xs mt-1.5 tracking-wide">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="flex flex-col items-center w-full fade-up" style={{ padding: '0 2rem' }}>
        <h2 className="font-heading text-[1.625rem] md:text-[2.125rem] font-light text-maroon-dark tracking-wide mb-4 text-center">
          Ready to Dine?
        </h2>
        <p className="font-body text-brown-light/50 text-sm mb-14 max-w-sm leading-relaxed text-center">
          Reserve your table and experience European fine dining at its best.
        </p>
        <Link
          href="/reservations"
          className="inline-block bg-maroon hover:bg-maroon-dark text-cream px-14 py-5 text-xs uppercase tracking-[0.25em] font-body font-medium transition-[background-color] duration-500"
        >
          Book a Table
        </Link>
        </div>
      </section>
    </div>
  );
}
