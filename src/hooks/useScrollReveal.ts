"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function useScrollReveal() {
  const pathname = usePathname();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Wait for hydration to finish before doing anything
  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observerRef.current = observer;

    function observeAll() {
      const els = document.querySelectorAll(
        ".fade-up:not(.visible), .fade-in:not(.visible), .slide-left:not(.visible), .slide-right:not(.visible)"
      );
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > 0 && rect.top < window.innerHeight) {
          el.classList.add("visible");
        } else {
          observer.observe(el);
        }
      });
    }

    // Delay to ensure React has finished rendering
    const timeout = setTimeout(() => {
      observeAll();

      const mutation = new MutationObserver(() => {
        observeAll();
      });
      mutation.observe(document.body, { childList: true, subtree: true });

      // Store for cleanup
      (observer as any)._mutation = mutation;
    }, 200);

    return () => {
      clearTimeout(timeout);
      (observer as any)._mutation?.disconnect();
      observer.disconnect();
    };
  }, [hydrated, pathname]);
}
