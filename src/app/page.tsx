import Image from "next/image";
import Link from "next/link";
import {
  OrnamentDivider,
  SectionLabel,
  SectionHeading,
} from "@/components/Ornament";

const highlights = [
  {
    title: "Since 1997",
    text: "Over two decades of culinary excellence, serving the finest European cuisine with unwavering passion.",
  },
  {
    title: "Fresh Produce",
    text: "Only the finest ingredients, sourced fresh daily and prepared by artisans who treat each dish as a masterpiece.",
  },
  {
    title: "Served with Love",
    text: "Warm hospitality rooted in tradition — every guest is treated like family at our table.",
  },
];

const testimonials = [
  {
    quote:
      "Everything from starter to main course is sumptuous. Dishes are nominally priced.",
    author: "Nilesh Agrawal",
  },
  {
    quote:
      "Warm ambience with mind-blowing food. The steak was cooked to absolute perfection. Everything was delicious!",
    author: "Trisha Mondal",
  },
  {
    quote:
      "Proper value for money. Everything cooked to perfection.",
    author: "Zabahiya Khan",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ==========================================
          HERO — full-screen, cinematic
          ========================================== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Elegant fine dining table setting"
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Layered overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/25 to-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/30 via-transparent to-ink/30" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="hero-reveal hero-reveal-1 font-body text-gold-light/80 text-xs md:text-sm uppercase tracking-[0.25em] mb-8">
            European Fine Dining
          </p>

          <h1 className="hero-reveal hero-reveal-2 font-heading text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] font-light text-cream leading-[1.1] mb-8 tracking-wide text-balance">
            A Tradition
            <br />
            <span className="italic font-normal">of Taste</span>
          </h1>

          <p className="hero-reveal hero-reveal-3 font-body text-cream/60 text-base md:text-lg max-w-md mx-auto mb-16 italic leading-relaxed">
            &ldquo;Good food is one of the finest pleasures of life&rdquo;
          </p>

          <div className="hero-reveal hero-reveal-4 flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="/reservations"
              className="group relative bg-gold/90 hover:bg-gold text-ink px-16 py-6 text-sm uppercase tracking-[0.25em] font-body font-semibold transition-[background-color,color,border-color,transform] duration-500 overflow-hidden"
            >
              <span className="relative z-10">Book a Table</span>
              <span className="absolute inset-0 bg-gold-light scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
            <Link
              href="/menu"
              className="group relative border border-cream/25 text-cream/80 hover:text-cream hover:border-cream/50 px-16 py-6 text-sm uppercase tracking-[0.25em] font-body transition-[background-color,color,border-color,transform] duration-500 overflow-hidden"
            >
              <span className="relative z-10">Explore Our Menu</span>
              <span className="absolute inset-0 bg-cream/15 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-cream/30 text-[10px] uppercase tracking-[0.25em] font-body">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-cream/30 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ==========================================
          HERITAGE — asymmetric, dramatic
          ========================================== */}
      <section className="bg-cream overflow-hidden" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="section-container">
          <div className="text-center mb-20 fade-up">
            <SectionLabel>Our Story</SectionLabel>
            <OrnamentDivider className="my-5 max-w-xs mx-auto" />
            <SectionHeading>Heritage</SectionHeading>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="lg:col-span-5 fade-up">
              <div className="relative max-w-sm mx-auto">
                <div className="decorative-frame">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                      alt="Our Founder"
                      fill
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                </div>
                <p className="text-center mt-6 font-heading text-xl italic text-maroon/80 font-light">
                  Our Founder
                </p>
              </div>
            </div>

            {/* Text */}
            <div className="lg:col-span-7 fade-up text-center lg:text-left">
              <p className="font-heading text-xl md:text-[1.35rem] leading-snug text-brown italic font-light mb-8">
                Arthur&apos;s Theme is more than just a restaurant; it is a
                culinary legacy crafted from decades of passion for European
                cuisine.
              </p>
              <div className="space-y-6 text-base font-body leading-loose text-brown-light/80">
                <p>
                  Founded in 1997, our journey began in Koregaon Park, Pune with a
                  simple vision: to bring the authentic flavors of the old world to
                  the discerning palates of today.
                </p>
                <p>
                  We believe in the power of food to bring people together,
                  creating memories around the table. Every dish we serve is a
                  testament to our dedication and the rich heritage we uphold.
                </p>
                <p>
                  From our kitchens to your table, we use only the freshest
                  produce, prepared with passion and served with warmth. Our
                  concept has grown from a single beloved restaurant to multiple
                  locations across Pune and Goa.
                </p>
              </div>
              <div className="mt-10">
                <Link
                  href="/visit"
                  className="group inline-flex items-center gap-3 font-body text-xs uppercase tracking-[0.2em] text-maroon hover:text-maroon-dark transition-colors"
                >
                  <span className="border-b border-gold/50 pb-0.5 group-hover:border-gold transition-colors">
                    Visit Us
                  </span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          HIGHLIGHTS — dark band, refined
          ========================================== */}
      <section className="relative bg-ink overflow-hidden" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.06),transparent_70%)]" />

        <div className="relative section-container">
          <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-20 lg:gap-24">
            {highlights.map((h, idx) => (
              <div
                key={h.title}
                className={`text-center fade-up delay-${idx + 1}`}
              >
                <span className="inline-block font-heading text-[3rem] font-light text-gold/20 leading-none mb-3">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-xl font-light text-cream tracking-wide mb-4">
                  {h.title}
                </h3>
                <p className="font-body text-cream/40 text-sm leading-loose">
                  {h.text}
                </p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          MENU PREVIEW — parchment, card grid
          ========================================== */}
      <section className="parchment-bg" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="section-container text-center">
          <div className="fade-up flex flex-col items-center">
            <SectionLabel>Culinary Delights</SectionLabel>
            <OrnamentDivider className="my-5 max-w-xs mx-auto" />
            <SectionHeading>Our Menu</SectionHeading>
            <div className="max-w-xl mx-auto mt-6 text-center">
              <p className="font-body text-brown-light/70 text-base leading-relaxed inline-block">
                From delicate starters and hearty mains to indulgent desserts, our
                menu celebrates the best of European cuisine with a touch of
                artistry.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
            {[
              {
                img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
                label: "Starters",
                sub: "26 dishes",
                cat: "starters",
              },
              {
                img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
                label: "Mains",
                sub: "60+ dishes",
                cat: "chicken",
              },
              {
                img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
                label: "Pizzas & Pasta",
                sub: "17 dishes",
                cat: "pizzas",
              },
              {
                img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
                label: "Desserts",
                sub: "11 dishes",
                cat: "desserts",
              },
            ].map((item, idx) => (
              <Link
                href={`/menu?cat=${item.cat}`}
                key={item.label}
                className={`group relative aspect-[3/4] overflow-hidden fade-up delay-${idx + 1}`}
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                {/* Corner accents */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <h3 className="font-heading text-xl font-light text-cream tracking-wide">
                    {item.label}
                  </h3>
                  <p className="font-body text-cream/40 text-xs uppercase tracking-[0.2em] mt-1">
                    {item.sub}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="fade-up" style={{ marginTop: '4rem' }}>
            <Link
              href="/menu"
              className="inline-block border border-maroon/30 text-maroon hover:bg-maroon hover:text-cream px-14 py-6 text-sm uppercase tracking-[0.25em] font-body transition-[background-color,color,border-color,transform] duration-500"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          TESTIMONIALS — editorial, center-anchored
          ========================================== */}
      <section className="bg-cream" style={{ paddingTop: '10rem', paddingBottom: '8rem' }}>
        <div className="section-container">
          <div className="text-center mb-20 fade-up">
            <SectionLabel>What Our Guests Say</SectionLabel>
            <OrnamentDivider className="my-5 max-w-xs mx-auto" />
            <SectionHeading>Testimonials</SectionHeading>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 items-stretch lg:px-6">
            {testimonials.map((t, idx) => (
              <div
                key={t.author}
                className={`fade-up delay-${idx + 1} flex flex-col`}
              >
                <div
                  className={`relative flex flex-col flex-1 text-center ${
                    idx === 1
                      ? "bg-maroon-dark text-cream"
                      : "bg-white border border-gold/10"
                  }`}
                  style={{ padding: '3.5rem 2.5rem' }}
                >
                  {/* Decorative quote */}
                  <span
                    className={`block font-heading text-[3rem] leading-none mb-6 ${
                      idx === 1 ? "text-gold/40" : "text-gold/25"
                    }`}
                  >
                    &ldquo;
                  </span>
                  <p
                    className={`font-body italic leading-relaxed mb-12 ${
                      idx === 1
                        ? "text-cream/80 text-base"
                        : "text-brown-light/70 text-base"
                    }`}
                  >
                    {t.quote}
                  </p>
                  <div
                    className={`mt-auto flex items-center justify-center gap-3 ${
                      idx === 1 ? "text-gold-light" : "text-maroon"
                    }`}
                  >
                    <span className="w-8 h-px bg-current opacity-40" />
                    <span className="font-body text-xs uppercase tracking-[0.2em] font-medium">
                      {t.author}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          CTA — cinematic parallax band
          ========================================== */}
      <section className="relative overflow-hidden" style={{ paddingTop: '14rem', paddingBottom: '14rem' }}>
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Restaurant interior"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-ink/40" />

        <div className="relative z-10 flex flex-col items-center justify-center w-full text-center fade-up">
          <SectionLabel>An Invitation</SectionLabel>
          <h2 className="font-heading text-[1.5rem] md:text-[2rem] font-light text-cream mt-5 mb-6 tracking-wide leading-tight text-center">
            Reserve Your Table
          </h2>
          <p className="font-body text-cream/50 max-w-md text-center mb-16 text-base leading-relaxed">
            Experience the finest European cuisine. Create unforgettable memories
            at Arthur&apos;s Theme.
          </p>
          <Link
            href="/reservations"
            className="inline-block bg-gold/90 hover:bg-gold text-ink px-16 py-6 text-sm uppercase tracking-[0.25em] font-body font-semibold transition-[background-color] duration-500"
          >
            Book a Table
          </Link>
        </div>
      </section>
    </>
  );
}
