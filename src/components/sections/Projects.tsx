import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { supabase } from '../../lib/supabase/client';
import { projects as staticProjects, ProjectItem } from '../../data/projects';
import { ProjectDetailsModal } from '../layout/ProjectDetailsModal';
import { ProjectDialog } from '../layout/ProjectDialog';

function ProjectCard({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      data-project-card
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group flex shrink-0 snap-start flex-col rounded-[28px] border p-4 sm:p-5 text-left transition-transform duration-300 hover:-translate-y-1 w-[84vw] sm:w-[60vw] md:w-[46vw] lg:w-[420px] xl:w-[460px] cursor-pointer"
      style={{
        background: 'var(--surface-2)',
        borderColor: 'var(--border)',
      }}
    >
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              {project.index}
            </span>
            <span
              className="font-display text-2xl tracking-wide sm:text-3xl"
              style={{ color: 'var(--text)' }}
            >
              {project.title}
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 flex w-full items-center justify-between gap-4 px-1 pb-1">
        <h3
          className="truncate text-lg font-extrabold uppercase tracking-[0.02em] sm:text-xl"
          style={{ color: 'var(--text)' }}
        >
          {project.title}
        </h3>

        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1"
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          <ArrowRight size={18} strokeWidth={2.2} />
        </span>
      </div>
    </motion.button>
  );
}

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestPreset, setRequestPreset] = useState('');
  const [requestWebsiteType, setRequestWebsiteType] = useState<string | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false });
        if (cancelled) return;
        if (error || !data || data.length === 0) {
          setItems(staticProjects);
        } else {
          const mapped: ProjectItem[] = data.map((d: any, i: number) => ({
            id: d.id ?? `proj-${i}`,
            index: `${String(i + 1).padStart(2, '0')} / ${String(data.length).padStart(2, '0')}`,
            title: (d.title ?? '').toUpperCase(),
            type: d.type ?? d.website_type ?? d.category ?? undefined,
            description: d.description ?? '',
            tags: d.tags ?? [],
            liveUrl: d.live_url ?? '#',
            repoUrl: d.github_url ?? '#',
            image: d.image_url ?? `/projects/${i + 1}.jpg`,
            desktopVideo: d.desktop_video_url ?? d.video_desktop_url ?? undefined,
            mobileVideo: d.mobile_video_url ?? d.video_mobile_url ?? undefined,
            tint: ['from-white/10 to-white/0', 'from-white/8 to-white/0', 'from-white/6 to-white/0', 'from-white/5 to-white/0'][i % 4],
          }));
          setItems(mapped);
        }
        setLoading(false);
      } catch {
        if (!cancelled) {
          setItems(staticProjects);
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [items.length, loading, updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-project-card]');
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleRequestSimilar = (project: ProjectItem) => {
    setActiveIndex(null);
    setRequestPreset(`Hi, I'd like to build a project similar to "${project.title}".\n`);
    setRequestWebsiteType(project.type || 'Business website');
    setRequestOpen(true);
  };

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5 sm:gap-4">
            <span
              aria-hidden="true"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border shadow-sm"
              style={{
                background: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <Layers size={22} strokeWidth={2} />
            </span>
            <h2
              className="text-2xl font-extrabold uppercase tracking-[0.04em] sm:text-3xl md:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              Projects
            </h2>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous projects"
              className="grid h-11 w-11 place-items-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 sm:h-12 sm:w-12"
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <ArrowLeft size={18} strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next projects"
              className="grid h-11 w-11 place-items-center rounded-full transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 sm:h-12 sm:w-12"
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <ArrowRight size={18} strokeWidth={2.2} />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <span
              className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"
              style={{ borderColor: 'var(--border)', borderTopColor: 'var(--accent)' }}
            />
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 pt-1 scroll-pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectDetailsModal
        projects={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        onRequestSimilar={handleRequestSimilar}
      />

      <ProjectDialog
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        initialProject={requestPreset}
        initialWebsiteType={requestWebsiteType}
      />
    </section>
  );
}
