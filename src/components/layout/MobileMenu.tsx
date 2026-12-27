import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks } from '../../data/profile';
import { useTheme } from '../../context/ThemeContext';

type MobileMenuProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  active: string;
  onStartProject: () => void;
};

export function MobileMenu({ open, setOpen, active, onStartProject }: MobileMenuProps) {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, setOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="grid h-11 w-11 place-items-center rounded-full border transition-colors duration-200 active:scale-95"
        style={{
          borderColor: open ? 'var(--accent)' : 'var(--border)',
          background: open ? 'var(--surface-2)' : 'transparent',
          color: 'var(--text)',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -45, scale: 0.85 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.85 }}
            transition={{ duration: 0.15 }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-40 backdrop-blur-sm"
              style={{ background: 'rgba(0, 0, 0, 0.35)' }}
              aria-hidden="true"
            />

            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-16 z-50 border-b px-6 pt-4 pb-6 shadow-xl"
              style={{
                background: 'color-mix(in srgb, var(--surface) 96%, transparent)',
                borderColor: 'var(--border)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
            >
              <nav aria-label="Mobile menu" className="flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
                {navLinks.map((l) => {
                  const isActive = active === l.href;
                  return (
                    <a
                      key={l.href}
                      href={l.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[48px] items-center justify-between text-base font-medium transition-colors"
                      style={{
                        color: isActive ? 'var(--text)' : 'var(--muted)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <span>{l.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-6 rounded-full"
                          style={{ background: 'var(--accent)' }}
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div
                className="mt-5 flex items-center gap-3 border-t pt-5"
                style={{ borderColor: 'var(--border)' }}
              >
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors active:scale-95"
                  style={{
                    borderColor: 'var(--border)',
                    background: 'var(--surface-2)',
                    color: 'var(--text)',
                  }}
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onStartProject();
                  }}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-semibold whitespace-nowrap transition-transform active:scale-[0.98]"
                  style={{
                    background: '#ffdf55',
                    color: '#170d27',
                  }}
                >
                  <span>Start a project</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
