
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

type ProjectDialogProps = {
  open: boolean;
  onClose: () => void;
};

const plans = [
  'Start',
  'Business',
  'Growth',
  'Final Boss',
  'Not sure',
];

const websiteTypes = [
  'Business website',
  'Portfolio',
  'E-commerce',
  'Landing page',
  'Web application',
  'Blog / News',
  'Other',
];

export function ProjectDialog({
  open,
  onClose,
}: ProjectDialogProps) {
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

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setError('');

    const form = e.currentTarget;
    const data = Object.fromEntries(
      new FormData(form).entries()
    );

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

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setSuccess(true);
      form.reset();
      setPlan('Not sure');
    } catch {
      setError(
        'Something went wrong. Please try again or contact me on WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="project-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !loading
            ) {
              onClose();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="project-modal"
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.98,
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="project-modal-inner">

              {/* Header */}
              <div className="project-header">
                <div>
                  <span className="project-eyebrow">
                    <span className="project-dot" />
                    NEW PROJECT / 001
                  </span>

                  <h2
                    id="project-title"
                    className="project-heading"
                  >
                    LET'S BUILD
                    <br />
                    <span>YOUR NEXT IDEA.</span>
                  </h2>

                  <p className="project-description">
                    Have a project in mind? Tell me about it.
                    Let's make something great together.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  aria-label="Close dialog"
                  className="project-close"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="project-divider" />

              {success ? (
                <motion.div
                  className="project-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle2 size={42} />

                  <h3>REQUEST RECEIVED.</h3>

                  <p>
                    Thanks for reaching out.
                    I'll get back to you as soon as possible.
                  </p>

                  <button
                    type="button"
                    className="project-submit"
                    onClick={() => {
                      setSuccess(false);
                      onClose();
                    }}
                  >
                    Back to portfolio
                    <ArrowUpRight size={17} />
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="project-form"
                >

                  {/* Personal information */}
                  <div className="project-section-label">
                    <span>01</span>
                    PERSONAL INFORMATION
                  </div>

                  <div className="project-field">
                    <label htmlFor="project-name">
                      Your name *
                    </label>
                    <input
                      id="project-name"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="project-input"
                    />
                  </div>

                  <div className="project-field">
                    <label htmlFor="project-business">
                      Business name
                    </label>
                    <input
                      id="project-business"
                      name="business"
                      placeholder="Your business (optional)"
                      className="project-input"
                    />
                  </div>

                  <div className="project-grid">
                    <div className="project-field">
                      <label htmlFor="project-phone">
                        WhatsApp / Phone
                      </label>
                      <input
                        id="project-phone"
                        name="phone"
                        type="tel"
                        placeholder="+212 6..."
                        className="project-input"
                      />
                    </div>

                    <div className="project-field">
                      <label htmlFor="project-email">
                        Email
                      </label>
                      <input
                        id="project-email"
                        name="email"
                        type="email"
                        placeholder="you@email.com"
                        className="project-input"
                      />
                    </div>
                  </div>

                  <p className="project-hint">
                    Phone or email, at least one, so I can reply.
                  </p>

                  {/* Project details */}
                  <div className="project-section-label">
                    <span>02</span>
                    PROJECT DETAILS
                  </div>

                  <div className="project-field">
                    <label>Choose your plan</label>

                    <div className="project-plans">
                      {plans.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setPlan(item)}
                          aria-pressed={plan === item}
                          className={`project-plan ${
                            plan === item ? 'selected' : ''
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="project-grid">
                    <div className="project-field">
                      <label htmlFor="project-type">
                        Website type
                      </label>
                      <select
                        id="project-type"
                        name="websiteType"
                        defaultValue="Business website"
                        className="project-input"
                      >
                        {websiteTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="project-field">
                      <label htmlFor="project-country">
                        Country
                      </label>
                      <input
                        id="project-country"
                        name="country"
                        defaultValue="Morocco"
                        required
                        className="project-input"
                      />
                    </div>
                  </div>

                  <div className="project-field">
                    <label htmlFor="project-description-input">
                      Tell me about your project *
                    </label>
                    <textarea
                      id="project-description-input"
                      name="project"
                      required
                      rows={4}
                      placeholder="What do you do? Who are your clients? What's your vision?"
                      className="project-input project-textarea"
                    />
                  </div>

                  {error && (
                    <p className="project-error" role="alert">
                      {error}
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="project-submit"
                  >
                    {loading ? (
                      <>
                        Sending request...
                        <Loader2
                          size={17}
                          className="animate-spin"
                        />
                      </>
                    ) : (
                      <>
                        Send project request
                        <ArrowUpRight size={18} />
                      </>
                    )}
                  </button>

                  <div className="project-footer">
                    <span>OR</span>
                    <a
                      href="https://wa.me/YOUR_PHONE_NUMBER"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Let's talk on WhatsApp
                      <ArrowUpRight size={13} />
                    </a>
                  </div>

                </form>
              )}

              <div className="project-bottom">
                <span>© YOUR PORTFOLIO</span>
                <span>BUILT WITH PURPOSE.</span>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
