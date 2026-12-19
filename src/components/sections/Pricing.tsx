import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ProjectDialog } from '../layout/ProjectDialog';

const plans = [
  {
    id: 'Start',
    level: 'LEVEL 1',
    name: 'START',
    description: 'For freelancers and new businesses that need to be found.',
    price: 299,
    progress: 25,
    features: ['1-page website', 'Mobile-first design', 'WhatsApp + contact form', 'Basic Google setup', '1 round of changes'],
    cta: 'Choose Start',
    featured: false,
  },
  {
    id: 'Business',
    level: 'LEVEL 2',
    name: 'BUSINESS',
    description: 'For local businesses that want clients every week.',
    price: 799,
    progress: 55,
    features: ['Up to 6 pages', 'Custom design for your brand', 'Booking or quote form', 'Google Business profile', 'On-page SEO', '2 rounds of changes'],
    cta: 'Choose Business',
    featured: true,
  },
  {
    id: 'Growth',
    level: 'LEVEL 3',
    name: 'GROWTH',
    description: 'For brands that need a shop or custom system to grow.',
    price: 1499,
    progress: 100,
    features: ['E-commerce or custom system', 'Admin dashboard', 'Payments integration', 'Advanced SEO + Analytics', '3 rounds of changes', 'Priority support'],
    cta: 'Choose Growth',
    featured: false,
  },
];

export function Pricing() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Not sure');

  const choosePlan = (plan: string) => {
    setSelectedPlan(plan);
    setDialogOpen(true);
  };

  return (
    <section id="pricing" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">● Pricing</p>
        <h2 className="mt-4 font-display uppercase leading-[0.95]" style={{ fontSize: 'clamp(2.75rem, 8vw, 5rem)' }}>
          Choose your <span className="text-muted">level.</span>
        </h2>
        <p className="mt-4 max-w-xl text-muted" style={{ lineHeight: 1.7 }}>
          One-time payment. No hidden fees. Built to get you clients, not just look good.
        </p>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col rounded-[20px] border p-8 transition-transform duration-300 hover:-translate-y-1.5"
              style={
                plan.featured
                  ? { background: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
                  : { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--border)' }
              }
            >
              {plan.featured && (
                <span
                  className="absolute -top-3.5 right-6 rotate-2 rounded-full border px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                  style={{ background: 'var(--surface-2)', color: 'var(--text)', borderColor: 'var(--border)' }}
                >
                  Most picked
                </span>
              )}

              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] opacity-60">{plan.level}</p>
              <h3 className="mt-3 font-display text-[42px] leading-none">{plan.name}</h3>
              <p className="mt-3 text-sm opacity-70" style={{ lineHeight: 1.7 }}>{plan.description}</p>

              <p className="mt-8 font-display text-[72px] leading-none tracking-tight">
                <span className="align-top text-[32px]">$</span>{plan.price}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] opacity-60">one-time</p>

              <div
                className="my-7 h-1.5 overflow-hidden rounded-full"
                style={{ background: plan.featured ? 'rgba(128,128,128,0.25)' : 'var(--surface-2)' }}
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${plan.progress}%`, background: plan.featured ? 'var(--accent-contrast)' : 'var(--accent)' }}
                />
              </div>

              <ul className="mb-9 flex flex-col gap-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                    <span
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
                      style={{ background: plan.featured ? 'rgba(128,128,128,0.2)' : 'var(--surface-2)' }}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => choosePlan(plan.id)}
                className="mt-auto min-h-[56px] w-full cursor-pointer rounded-full border text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
                style={
                  plan.featured
                    ? { background: 'var(--accent-contrast)', color: 'var(--accent)', borderColor: 'var(--accent-contrast)' }
                    : { background: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
                }
              >
                {plan.cta}
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        initialPlan={selectedPlan}
      />
    </section>
  );
}
