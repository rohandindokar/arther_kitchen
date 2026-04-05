"use client";

import { Suspense, useState, useRef, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { menuData } from "@/data/menu";
import { OrnamentDivider, SectionLabel } from "@/components/Ornament";

function TagBadge({ tag }: { tag: string }) {
  const styles: Record<string, string> = {
    V: "bg-green-800/80 text-green-100",
    VG: "bg-green-700/80 text-green-100",
    GF: "bg-amber-700/80 text-amber-100",
  };
  return (
    <span
      className={`inline-flex items-center justify-center w-[22px] h-[22px] rounded-full text-[10px] font-bold ${
        styles[tag] || "bg-gray-500 text-white"
      }`}
    >
      {tag}
    </span>
  );
}

export default function MenuPage() {
  return (
    <Suspense>
      <MenuContent />
    </Suspense>
  );
}

function MenuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCat = searchParams.get("cat") || menuData[0].id;
  const validCat = menuData.find((c) => c.id === initialCat) ? initialCat : menuData[0].id;

  const [activeCategory, setActiveCategory] = useState(validCat);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  const rawItems = menuData.find((c) => c.id === activeCategory)?.items ?? [];

  const filteredItems = useMemo(() => {
    let items = rawItems;
    if (vegOnly) {
      items = items.filter((i) => i.tags?.includes("V") || i.tags?.includes("VG"));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [rawItems, vegOnly, search]);

  const switchCategory = useCallback(
    (id: string) => {
      if (id === activeCategory) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveCategory(id);
        setIsTransitioning(false);
        router.replace(`/menu?cat=${id}`, { scroll: false });
        contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }, 250);
    },
    [activeCategory, router]
  );

  // Scroll-reveal for menu items
  useEffect(() => {
    const els = document.querySelectorAll(".menu-item-row");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory, vegOnly, search]);

  return (
    <div className="min-h-screen parchment-bg" style={{ paddingTop: '10rem' }}>
      {/* Header */}
      <div className="flex flex-col items-center w-full" style={{ paddingBottom: '7rem' }}>
        <SectionLabel>Culinary Delights</SectionLabel>
        <OrnamentDivider className="my-5" />
        <h1 className="font-heading text-[2rem] md:text-[2.5rem] font-light text-maroon-dark tracking-wide text-center">
          Our Menu
        </h1>
        <p className="font-body text-brown-light/60 text-sm max-w-lg mt-4 leading-relaxed text-center">
          Each dish is named after legendary figures from history, reflecting the
          grandeur of European culinary tradition.
        </p>
      </div>

      {/* Menu Layout */}
      <div className="section-container flex flex-col lg:flex-row gap-16 lg:gap-24" style={{ paddingBottom: '10rem' }}>
        {/* Sidebar */}
        <aside className="lg:w-56 shrink-0">
          <nav className="lg:sticky lg:top-28">
            {/* Search */}
            <div className="mb-8">
              <label htmlFor="menu-search" className="sr-only">Search menu</label>
              <div className="relative">
                <svg
                  className="absolute text-brown-light/30 pointer-events-none"
                  style={{ left: '16px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px' }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  id="menu-search"
                  type="text"
                  placeholder="Search dishes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full font-body bg-cream-dark/30 border border-gold/15 placeholder:text-brown-light/30 placeholder:italic focus:border-maroon focus:outline-none transition-colors duration-300"
                  style={{ paddingLeft: '48px', paddingRight: '16px', paddingTop: '14px', paddingBottom: '14px', fontSize: '14px' }}
                />
              </div>
            </div>

            {/* Veg filter */}
            <label className="flex items-center gap-2.5 mb-5 cursor-pointer group px-1">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="w-4 h-4 rounded border-gold/30 text-green-700 focus:ring-green-700/20 accent-green-700"
              />
              <span className="font-body uppercase text-brown-light/60 group-hover:text-brown-light transition-colors" style={{ fontSize: '12px', letterSpacing: '0.15em' }}>
                Vegetarian Only
              </span>
            </label>

            {/* Categories */}
            <ul className="flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-none">
              {menuData.map((cat) => {
                const count = vegOnly
                  ? cat.items.filter((i) => i.tags?.includes("V") || i.tags?.includes("VG")).length
                  : cat.items.length;
                return (
                  <li key={cat.id}>
                    <button
                      onClick={() => switchCategory(cat.id)}
                      className={`whitespace-nowrap w-full text-left font-body uppercase tracking-[0.15em] transition-[background-color,color,border-color] duration-300 border-l-[3px] flex items-center justify-between gap-2 ${
                        activeCategory === cat.id
                          ? "border-maroon bg-maroon text-cream font-medium"
                          : "border-transparent text-brown-light/60 hover:text-brown-light hover:border-gold/40 hover:bg-cream-dark/30"
                      }`}
                      style={{ padding: '9px 12px', fontSize: '13px' }}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`tabular-nums ${
                          activeCategory === cat.id ? "text-cream/50" : "text-brown-light/30"
                        }`}
                        style={{ fontSize: '12px' }}
                      >
                        {count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Legend */}
            <div className="hidden lg:block mt-10 pt-6 border-t border-gold/15">
              <p className="text-[10px] uppercase tracking-[0.25em] text-brown-light/40 mb-4 font-body font-medium">
                Dietary
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs font-body text-brown-light/50">
                  <TagBadge tag="V" />
                  <span>Vegetarian</span>
                </div>
              </div>
            </div>
          </nav>
        </aside>

        {/* Menu Items */}
        <div className="flex-1 min-w-0">
          <div
            ref={contentRef}
            className={`menu-card p-10 md:p-16 decorative-frame transition-opacity duration-250 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            {/* Category heading */}
            <div className="mb-10 text-center">
              <h2 className="font-heading text-[1.375rem] md:text-[1.75rem] font-light text-maroon-dark tracking-wide divider-ornament">
                {menuData.find((c) => c.id === activeCategory)?.label}
              </h2>
            </div>

            {/* Items */}
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-body text-brown-light/40 text-sm italic">
                  {search
                    ? `No dishes found for "${search}"`
                    : "No dishes match your filters."}
                </p>
                {(search || vegOnly) && (
                  <button
                    onClick={() => { setSearch(""); setVegOnly(false); }}
                    className="mt-4 font-body text-xs text-maroon uppercase tracking-[0.2em] underline underline-offset-2 hover:text-maroon-dark transition-colors"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '10px' }}>
                {filteredItems.map((item, idx) => (
                  <div
                    key={`${activeCategory}-${idx}`}
                    className="menu-item-row fade-up group border border-gold/10 bg-white/40 hover:bg-white/70 transition-colors duration-300"
                    style={{ padding: '1.5rem 1.75rem', transitionDelay: `${idx * 30}ms` }}
                  >
                    {/* Name + tags + price */}
                    <div className="flex items-baseline gap-3">
                      <span className="shrink-0 font-heading text-lg md:text-xl text-ink/80 group-hover:text-maroon transition-colors duration-300">
                        {item.name}
                      </span>
                      {item.tags?.map((tag) => (
                        <span key={tag} className="shrink-0 align-middle">
                          <TagBadge tag={tag} />
                        </span>
                      ))}
                      <span className="flex-1 min-w-8 border-b border-dotted border-gold/20 translate-y-[-3px] hidden sm:block" />
                      <span className="shrink-0 font-body text-sm text-maroon/70 font-medium tabular-nums whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    {/* Description */}
                    {item.description && (
                      <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                        <p className="font-body text-xs text-brown-light/50 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
