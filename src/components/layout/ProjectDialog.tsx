
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';

type ProjectDialogProps = {
  open: boolean;
  onClose: () => void;
};

const plans = ['Start', 'Business', 'Growth', 'Final Boss', 'Not sure'];

const websiteTypes = [
  'Business website',
  'Portfolio',
  'E-commerce',
  'Landing page',
  'Web application',
  'Blog / News',
  'Other',
];

export function ProjectDialog({ open, onClose }: ProjectDialogProps) {
  const [plan, setPlan] = useState('Not sure');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, loading]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    if (!data.phone && !data.email) {
      setError('Please provide your phone number or email.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          plan,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Request failed.');
      }

      setSuccess(true);
      form.reset();
      setPlan('Not sure');

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    if (loading) return;

    setSuccess(false);
    setError('');
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !loading) {
              handleClose();
            }
          }}
          style={{
            background: 'rgba(20, 10, 35, 0.72)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative my-auto w-full max-w-[650px] overflow-hidden rounded-[32px] bg-white text-[#171025] shadow-2xl"
          >
            <div className="max-h-[90dvh] overflow-y-auto p-6 sm:p-10">

              {/* Header */}
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                    ZA WA9 STUDIO · NEW PROJECT
                  </p>

                  <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                    LET'S BUILD{' '}
                    <span className="font-serif font-normal italic text-violet-600">
                      your
                    </span>{' '}
                    SITE
                  </h2>

                  <p className="mt-4 max-w-md text-sm leading-7 text-[#777187] sm:text-base">
                    Tell me a little about your business. I'll look at it
                    and get back to you with next steps.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  disabled={loading}
                  aria-label="Close dialog"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f5f1fc] transition hover:bg-[#eae1fa] disabled:opacity-50"
                >
                  <X size={21} />
                </button>
              </div>

              {success ? (
                <div className="py-12 text-center">
                  <CheckCircle2
                    className="mx-auto mb-4 text-green-500"
                    size={52}
                  />

                  <h3 className="text-2xl font-bold">
                    Request received!
                  </h3>

                  <p className="mt-3 text-[#777187]">
                    Thank you! I'll get back to you soon.
                  </p>

                  <button
                    onClick={handleClose}
                    className="mt-7 rounded-full bg-[#ffdf55] px-8 py-3 font-bold"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Your name
                    </label>

                    <input
                      name="name"
                      required
                      maxLength={100}
                      placeholder="Your full name"
                      className="project-input"
                    />
                  </div>

                  {/* Business */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Business name
                    </label>

                    <input
                      name="business"
                      maxLength={150}
                      placeholder="Optional"
                      className="project-input"
                    />
                  </div>

                  {/* Contact */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        WhatsApp / phone
                      </label>

                      <input
                        name="phone"
                        type="tel"
                        maxLength={40}
                        placeholder="+212 6... or +44 7..."
                        className="project-input"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Email
                      </label>

                      <input
                        name="email"
                        type="email"
                        maxLength={254}
                        placeholder="you@business.com"
                        className="project-input"
                      />
                    </div>
                  </div>

                  <p className="-mt-2 text-xs text-[#9690a5]">
                    Phone or email, at least one, so I can reply.
                  </p>

                  {/* Plans */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold">
                      Plan
                    </label>

                    <div className="flex flex-wrap gap-2">
                      {plans.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setPlan(item)}
                          aria-pressed={plan === item}
                          className={`rounded-full border px-5 py-3 text-sm font-bold transition-all ${
                            plan === item
                              ? 'border-[#170d27] bg-[#170d27] text-[#ffdf55]'
                              : 'border-[#e8e2f2] bg-white text-[#170d27] hover:border-violet-400'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Website Type */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Type of website
                    </label>

                    <select
                      name="websiteType"
                      className="project-input"
                      defaultValue="Business website"
                    >
                      {websiteTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Country */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Country
                    </label>

                    <input
                      name="country"
                      defaultValue="Morocco"
                      required
                      maxLength={100}
                      className="project-input"
                    />
                  </div>

                  {/* Project */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Your project
                    </label>

                    <textarea
                      name="project"
                      required
                      maxLength={5000}
                      rows={4}
                      placeholder="What do you sell, who are your clients, any site you like..."
                      className="project-input resize-y"
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
                    >
                      {error}
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffdf55] px-6 py-5 font-bold text-[#170d27] shadow-[0_6px_0_#d4ad20] transition hover:-translate-y-0.5 hover:shadow-[0_8px_0_#d4ad20] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? 'Sending...' : 'Send my request'}

                    {!loading && <ArrowUpRight size={19} />}
                  </button>

                  <p className="pt-2 text-center text-sm text-[#777187]">
                    Prefer to chat?{' '}

                    <a
                      href="https://wa.me/YOUR_PHONE_NUMBER"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-violet-600 hover:underline"
                    >
                      Message me on WhatsApp
                    </a>
                  </p>

                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
