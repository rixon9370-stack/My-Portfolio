import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BRANDS = [
  { name: 'LuLu Mall', logo: '/assets/brands/lulu-mall.png' },
  { name: 'Amana Toyota', logo: '/assets/brands/amana-toyota.png' },
  { name: 'Odyssia', logo: '/assets/brands/odyssia.png' },
  { name: 'Rajakumari Group', logo: '/assets/brands/rajakumari-group.png' },
  { name: 'Nesto', logo: '/assets/brands/nesto.png' },
  { name: 'Nahdi Mandi', logo: '/assets/brands/nahdi-mandi.png' },
];

export default function BrandsGrid() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.brand-card-anim');
    if (!cards || !cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
          stagger: 0.07,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full mt-24 md:mt-32" aria-label="Brands I've created for">
      <span className="block font-body text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-6 text-center px-4">
        Brands I've created for
      </span>

      {/* Static evenly spaced row with hairline rules above and below */}
      <div className="w-full border-y border-white/15 py-8 sm:py-10 select-none">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-center justify-items-center">
          {BRANDS.map((b) => (
            <div
              key={b.name}
              className="brand-card-anim w-full max-w-[148px] sm:max-w-[156px]"
            >
              <div
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.92)' }}
                className="flex items-center justify-center w-full h-[66px] sm:h-[72px] px-2.5 py-1.5 rounded-[10px] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:!bg-white shadow-sm"
              >
                <img
                  src={b.logo}
                  alt={b.name}
                  loading="lazy"
                  className="max-h-[58px] sm:max-h-[64px] max-w-[94%] w-auto h-auto object-contain block mx-auto select-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
