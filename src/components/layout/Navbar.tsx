import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';

import { navLinks } from '../../data/profile';
import { useTheme } from '../../context/ThemeContext';
import { MobileMenu } from './MobileMenu';
import { ProjectDialog } from './ProjectDialog';

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y < 100) {
        setActive('#home');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(`#${(e.target as HTMLElement).id}`);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => obs.observe(section));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 h-16 transition-[background-color,border-color,backdrop-filter] duration-200 md:h-[72px]"
        style={{
          background:
            scrolled || menuOpen
              ? 'color-mix(in srgb, var(--bg) 82%, transparent)'
              : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled || menuOpen ? 'blur(16px)' : 'none',
          borderBottom:
            scrolled || menuOpen ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="whitespace-nowrap shrink-0 text-lg font-semibold tracking-tight transition-opacity duration-200 hover:opacity-75 md:text-xl"
            style={{ color: 'var(--text)' }}
          >
            Abdelkarim<span style={{ color: '#e5b800' }}>.</span>
          </a>

          {/* Zone 2: Clean typographic navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="group relative whitespace-nowrap shrink-0 py-2 text-sm font-medium transition-colors duration-150"
                  style={{
                    color: isActive ? 'var(--text)' : 'var(--muted)',
                  }}
                >
                  <span className="transition-colors duration-150 group-hover:text-text">
                    {l.label}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] rounded-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle + Primary action (desktop) / Menu button (mobile) */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={toggle}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="hidden md:grid h-10 w-10 place-items-center rounded-full border transition-colors duration-150 hover:opacity-80 active:scale-95"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text)',
                background: 'transparent',
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setProjectOpen(true)}
              className="group hidden md:inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px active:scale-[0.98]"
              style={{
                background: '#ffdf55',
                color: '#170d27',
              }}
            >
              <span>Start a project</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <MobileMenu
              open={menuOpen}
              setOpen={setMenuOpen}
              active={active}
              onStartProject={() => setProjectOpen(true)}
            />
          </div>
        </div>

        {/* Subtle reading progress hairline when scrolled */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1.5px] origin-left"
          style={{
            scaleX: progressScale,
            opacity: scrolled && !menuOpen ? 0.85 : 0,
            background: 'var(--accent)',
          }}
        />
      </header>

      <ProjectDialog
        open={projectOpen}
        onClose={() => setProjectOpen(false)}
      />
    </>
  );
}
