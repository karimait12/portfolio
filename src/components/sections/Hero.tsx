import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from '../../data/profile';

const ACCENT_YELLOW = '#FBBF24';
const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function HandDrawnUnderline({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 26"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-[0.06em] left-[-1%] h-[0.22em] w-[102%] select-none overflow-visible"
    >
      <motion.path
        d="M 4 17 C 78 9, 174 6, 268 11 C 328 14, 376 11, 416 7"
        fill="none"
        stroke={ACCENT_YELLOW}
        strokeWidth="7"
        strokeLinecap="round"
        initial={reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.46, ease: EASE_EDITORIAL }}
      />
      <motion.path
        d="M 18 22 C 110 16, 224 14, 338 17 C 368 18, 392 16, 408 14"
        fill="none"
        stroke={ACCENT_YELLOW}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeOpacity="0.6"
        initial={reduceMotion ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: 0.55, delay: 0.58, ease: EASE_EDITORIAL }}
      />
    </svg>
  );
}

function BrutalistMarks({ reduceMotion }: { reduceMotion: boolean }) {
  const anim = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.4, delay, ease: EASE_EDITORIAL },
  });

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Top-right geometric yellow plus / cross mark */}
      <motion.svg
        {...anim(0.32)}
        viewBox="0 0 24 24"
        className="absolute -top-2 right-[6%] h-4 w-4 sm:-top-3 sm:right-[10%] sm:h-5 sm:w-5 md:right-[14%]"
      >
        <path
          d="M12 2v20M2 12h20"
          stroke={ACCENT_YELLOW}
          strokeWidth="3.2"
          strokeLinecap="square"
        />
      </motion.svg>

      {/* Upper-left angled registration slash */}
      <motion.svg
        {...anim(0.38)}
        viewBox="0 0 28 28"
        className="absolute top-[22%] left-[3%] h-5 w-5 sm:left-[8%] sm:h-6 sm:w-6 md:left-[12%]"
      >
        <path
          d="M6 22L22 6"
          stroke={ACCENT_YELLOW}
          strokeWidth="3.2"
          strokeLinecap="square"
        />
      </motion.svg>

      {/* Right-side compact yellow square block */}
      <motion.span
        {...anim(0.42)}
        className="absolute top-[48%] right-[4%] h-2.5 w-2.5 rotate-12 sm:right-[9%] sm:h-3 sm:w-3 md:right-[12%]"
        style={{ background: ACCENT_YELLOW }}
      />

      {/* Bottom-left editorial corner bracket */}
      <motion.svg
        {...anim(0.48)}
        viewBox="0 0 24 24"
        className="absolute -bottom-3 left-[6%] h-4 w-4 sm:-bottom-4 sm:left-[11%] sm:h-5 sm:w-5 md:left-[15%]"
      >
        <path
          d="M4 6v14h14"
          fill="none"
          stroke={ACCENT_YELLOW}
          strokeWidth="3"
          strokeLinecap="square"
        />
      </motion.svg>
    </div>
  );
}

function EditorialHeadline({ reduceMotion }: { reduceMotion: boolean }) {
  const lineAnim = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.62, delay, ease: EASE_EDITORIAL },
  });

  return (
    <div className="relative mx-auto inline-flex w-full max-w-4xl flex-col items-center px-2 py-3 sm:px-4 sm:py-4">
      <BrutalistMarks reduceMotion={reduceMotion} />

      <h1 className="relative flex flex-col items-center font-display uppercase leading-[0.9] tracking-[-0.015em] select-text">
        <span className="sr-only">Abdelkarim Ait Yahia — </span>

        {/* Line 1: BUILDING — oversized, bold, black, subtly angled */}
        <motion.span
          {...lineAnim(0.06)}
          className="block -skew-x-[6deg] -rotate-[1.2deg] text-[clamp(3rem,12vw,6.75rem)]"
          style={{ color: 'var(--text)' }}
        >
          BUILDING
        </motion.span>

        {/* Line 2: DIGITAL — crisp white inside solid black block with yellow border & offset shadow */}
        <motion.span
          {...lineAnim(0.18)}
          className="relative z-10 -my-[0.04em] block -skew-x-[6deg] rotate-[1.1deg]"
        >
          <span
            className="inline-block border-2 px-4 py-1 sm:px-6 sm:py-1.5 text-[clamp(2.8rem,11vw,6.2rem)] leading-[0.92] shadow-[5px_5px_0px_#FBBF24] sm:shadow-[8px_8px_0px_#FBBF24]"
            style={{
              background: '#0A0A0A',
              color: '#FFFFFF',
              borderColor: ACCENT_YELLOW,
            }}
          >
            DIGITAL
          </span>
        </motion.span>

        {/* Line 3: PRODUCTS. — oversized black with yellow period & hand-drawn yellow underline */}
        <motion.span
          {...lineAnim(0.3)}
          className="relative mt-[0.04em] inline-block -skew-x-[6deg] -rotate-[0.9deg] pb-2 text-[clamp(3.2rem,13vw,7.4rem)]"
          style={{ color: 'var(--text)' }}
        >
          <span className="relative inline-block">
            PRODUCTS
            <span style={{ color: ACCENT_YELLOW }}>.</span>
            <HandDrawnUnderline reduceMotion={reduceMotion} />
          </span>
        </motion.span>
      </h1>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pt-28 pb-14 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <motion.p
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="text-xs font-medium tracking-wide text-muted sm:text-sm"
        >
          {profile.role} · Morocco
        </motion.p>

        <div className="mt-4 sm:mt-5">
          <EditorialHeadline reduceMotion={Boolean(reduceMotion)} />
        </div>

        <motion.p
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: EASE_EDITORIAL }}
          className="mx-auto mt-5 max-w-[34ch] text-[15px] leading-relaxed text-muted sm:mt-6 sm:max-w-lg sm:text-base"
        >
          {profile.bio}
        </motion.p>

        <motion.div
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46, ease: EASE_EDITORIAL }}
          className="mx-auto mt-8 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-3.5"
        >
          <a
            href="#projects"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px active:scale-[0.98]"
            style={{ background: 'var(--accent)', color: 'var(--accent-contrast)' }}
          >
            <span>See my work</span>
            <ArrowDown size={15} />
          </a>
          <a
            href="#pricing"
            className="inline-flex h-12 items-center justify-center rounded-full border px-7 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:opacity-80 active:scale-[0.98]"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--surface)',
              color: 'var(--text)',
            }}
          >
            See prices
          </a>
        </motion.div>
      </div>
    </section>
  );
}
