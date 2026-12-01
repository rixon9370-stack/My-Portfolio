import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Brand Discovery',
    desc: 'Every project begins with the brand itself, its goals, audience, competitors, and tone, before a single frame is made.',
  },
  {
    num: '02',
    title: 'Brief',
    desc: 'Project goals, aesthetic references, target platforms, and delivery schedule are locked in upfront.',
  },
  {
    num: '03',
    title: 'Concept & Script',
    desc: "The concept and script take shape, built around the brand's voice and the message it needs to send.",
  },
  {
    num: '04',
    title: 'AI Generation',
    desc: 'Prompting and direction come from Claude and ChatGPT. Images are generated with Midjourney and Gemini, video with Kling, Seedance, and Veo, and audio and music with ElevenLabs and Suno.',
  },
  {
    num: '05',
    title: 'Edit',
    desc: 'Pacing, color grading, and sound design are shaped to match the tone of the brand.',
  },
  {
    num: '06',
    title: 'Review & Delivery',
    desc: 'The cut is reviewed and revised, then final files are exported and optimized for the intended platform.',
  },
];

const TOOLS = [
  'ChatGPT',
  'Claude',
  'Midjourney',
  'Gemini',
  'Kling',
  'Seedance',
  'Veo',
  'ElevenLabs',
  'Suno',
];

const COL_CLASSES = [
  'col-start-1',
  'col-start-2',
  'col-start-3',
  'col-start-4',
  'col-start-5',
  'col-start-6',
];

export default function WorkflowSection() {
  const sectionRef = useRef(null);
  const desktopRef = useRef(null);
  const timelineLineRef = useRef(null);
  const dotRefs = useRef([]);
  const stepRefs = useRef([]);
  const mobileRef = useRef(null);
  const mobileLineRef = useRef(null);
  const toolsRef = useRef(null);

  useEffect(() => {
    let mm;
    const ctx = gsap.context(() => {
      // ===== Desktop horizontal timeline (lg+) =====
      mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        // Set initial states
        gsap.set(timelineLineRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(dotRefs.current, { scale: 0 });
        gsap.set(stepRefs.current, { opacity: 0, y: 20 });

        // Master scroll-scrubbed timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: desktopRef.current,
            start: 'top 70%',
            end: 'bottom 40%',
            scrub: 1,
          },
        });

        // Line draws from left to right
        tl.to(timelineLineRef.current, {
          scaleX: 1,
          duration: 1,
          ease: 'none',
        });

        // Each dot pops and text fades in as line reaches that position
        dotRefs.current.forEach((dot, i) => {
          const position = (i + 0.5) / STEPS.length; // proportional position
          tl.to(
            dot,
            { scale: 1, duration: 0.08, ease: 'back.out(2)' },
            position
          );
          tl.to(
            stepRefs.current[i],
            { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' },
            position
          );
        });
      });

      // ===== Mobile vertical timeline (<lg) =====
      mm.add('(max-width: 1023px)', () => {
        // Scrubbed vertical line draws down with scroll
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: mobileRef.current,
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 1,
            },
          }
        );

        // Reveal each mobile step cleanly as it enters the viewport
        const mobileSteps = mobileRef.current.querySelectorAll('.mobile-step');
        mobileSteps.forEach((step) => {
          gsap.from(step, {
            x: -20,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      // ===== Tools I Use stagger-fade =====
      gsap.from(toolsRef.current.querySelectorAll('.tool-item'), {
        opacity: 0,
        y: 15,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: toolsRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="workflow" className="w-full pt-28 md:pt-36">
      <div className="max-w-7xl mx-auto px-2 sm:px-6">
        {/* Header - Consistent with site display style */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold uppercase tracking-tight leading-none text-white mb-4">
            Workflow
          </h2>
          <p className="font-body text-base sm:text-lg max-w-2xl mx-auto text-white/70">
            Every project begins with the brand itself, its goals, audience, competitors, and tone, before a single frame is made.
          </p>
        </div>

        {/* Desktop: Horizontal connected timeline with staggered top/bottom steps (lg+) */}
        <div ref={desktopRef} className="hidden lg:block mb-24">
          <div className="grid grid-cols-6 items-stretch">
            {/* Continuous horizontal hairline through Row 2 */}
            <div
              ref={timelineLineRef}
              className="col-start-1 col-end-7 row-start-2 self-center h-px w-full bg-white/20 pointer-events-none"
              aria-hidden="true"
            />

            {STEPS.map((s, idx) => {
              const isAbove = idx % 2 === 0; // 01, 03, 05 above; 02, 04, 06 below
              const colClass = COL_CLASSES[idx];
              // Center-only spread on inner columns so outer columns 01 & 06 keep stems dead-center over dots
              const spreadClass =
                idx === 0 || idx === STEPS.length - 1
                  ? 'px-1'
                  : '-mx-5 xl:-mx-6';

              return (
                <React.Fragment key={s.num}>
                  {/* Dot sitting directly on the center timeline track */}
                  <div
                    ref={(el) => (dotRefs.current[idx] = el)}
                    className={`${colClass} row-start-2 self-center justify-self-center relative z-10 flex items-center justify-center py-2.5`}
                    aria-hidden="true"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-white ring-4 ring-[#0a0a0c]" />
                  </div>

                  {/* Step content placed alternating above (Row 1) or below (Row 3) */}
                  <div
                    ref={(el) => (stepRefs.current[idx] = el)}
                    className={`${colClass} ${
                      isAbove ? 'row-start-1 self-end' : 'row-start-3 self-start'
                    } flex flex-col items-center text-center ${spreadClass}`}
                  >
                    {!isAbove && (
                      <span className="w-px h-5 bg-white/20 mb-3 block" aria-hidden="true" />
                    )}

                    <span className="font-display text-sm font-bold tracking-[0.18em] text-white/45 mb-1.5">
                      {s.num}
                    </span>
                    <h3 className="font-display text-xl xl:text-2xl font-bold uppercase tracking-tight text-white mb-2 leading-tight">
                      {s.title}
                    </h3>
                    <p className="font-body text-xs xl:text-[13px] text-white/75 leading-relaxed">
                      {s.desc}
                    </p>

                    {isAbove && (
                      <span className="w-px h-5 bg-white/20 mt-3 block" aria-hidden="true" />
                    )}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Vertical connected timeline (< lg) */}
        <div ref={mobileRef} className="lg:hidden relative max-w-xl mx-auto mb-20 pl-8 sm:pl-10">
          {/* Continuous vertical hairline */}
          <div
            ref={mobileLineRef}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-white/20 pointer-events-none"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {STEPS.map((s) => (
              <div key={s.num} className="relative text-left mobile-step">
                {/* Small dot sitting on the vertical line */}
                <span
                  className="absolute -left-[29.5px] sm:-left-[37.5px] top-2 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-[#0a0a0c]"
                  aria-hidden="true"
                />

                <span className="block font-display text-xs font-bold tracking-[0.18em] text-white/45 mb-1">
                  {s.num}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white mb-2 leading-tight">
                  {s.title}
                </h3>
                <p className="font-body text-sm text-white/75 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools I Use — plain large typographic stream separated by diagonal slashes */}
        <div ref={toolsRef} className="text-center pt-8">
          <span className="block font-body text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-8">
            Tools I Use
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-3 max-w-5xl mx-auto">
            {TOOLS.map((tool, idx) => (
              <span
                key={tool}
                className="tool-item inline-flex items-center gap-x-4 sm:gap-x-6 whitespace-nowrap"
              >
                <span className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold uppercase tracking-tight text-white/85 hover:text-white transition-colors duration-200">
                  {tool}
                </span>
                {idx < TOOLS.length - 1 && (
                  <span
                    className="font-body text-xl sm:text-3xl font-extralight text-white/25 select-none"
                    aria-hidden="true"
                  >
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
