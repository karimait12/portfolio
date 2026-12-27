import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Image as ImageIcon,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

type MediaMode = 'image' | 'desktop' | 'mobile';

type ProjectDetailsModalProps = {
  projects: ProjectItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onRequestSimilar: (project: ProjectItem) => void;
};

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = parsed.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${id}`;
      const match = parsed.pathname.match(/\/(shorts|embed)\/([^/?]+)/);
      if (match) return `https://www.youtube.com/embed/${match[2]}`;
    }
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (host === 'vimeo.com') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

function VideoOrFallback({
  videoUrl,
  poster,
  title,
  mode,
  imgFailed,
  onImgError,
  indexLabel,
}: {
  videoUrl?: string;
  poster: string;
  title: string;
  mode: 'desktop' | 'mobile';
  imgFailed: boolean;
  onImgError: () => void;
  indexLabel: string;
}) {
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [videoUrl, mode]);

  const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null;
  const hasPlayableVideo = Boolean(videoUrl && !videoFailed);

  if (hasPlayableVideo && embedUrl) {
    return (
      <iframe
        src={embedUrl}
        title={`${title} ${mode} video preview`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full border-0"
      />
    );
  }

  if (hasPlayableVideo && videoUrl) {
    return (
      <video
        key={videoUrl}
        src={videoUrl}
        poster={!imgFailed ? poster : undefined}
        controls
        playsInline
        preload="metadata"
        onError={() => setVideoFailed(true)}
        className="h-full w-full bg-black object-cover"
      />
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {!imgFailed ? (
        <img
          src={poster}
          alt={title}
          onError={onImgError}
          className="h-full w-full object-cover opacity-80"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center"
          style={{ background: 'var(--surface)' }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {indexLabel}
          </span>
          <span className="font-display text-xl sm:text-2xl" style={{ color: 'var(--text)' }}>
            {title}
          </span>
        </div>
      )}

      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 px-3 py-2 text-center text-[11px] font-medium"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.45), transparent)',
          color: '#FAFAFA',
        }}
      >
        {mode === 'desktop' ? <Monitor size={12} /> : <Smartphone size={12} />}
        <span>{mode === 'desktop' ? 'Desktop' : 'Mobile'} video coming soon</span>
      </div>
    </div>
  );
}

export function ProjectDetailsModal({
  projects,
  activeIndex,
  onClose,
  onChangeIndex,
  onRequestSimilar,
}: ProjectDetailsModalProps) {
  const isOpen = activeIndex !== null && Boolean(projects[activeIndex]);
  const project = isOpen ? projects[activeIndex] : null;
  const [mediaMode, setMediaMode] = useState<MediaMode>('image');
  const [imgFailed, setImgFailed] = useState(false);

  const canNavigate = projects.length > 1;
  const hasLiveUrl = Boolean(project?.liveUrl && project.liveUrl !== '#');
  const hasRepoUrl = Boolean(project?.repoUrl && project.repoUrl !== '#');

  useEffect(() => {
    setImgFailed(false);
    if (!project) return;
    if (project.desktopVideo) {
      setMediaMode('desktop');
    } else if (project.mobileVideo) {
      setMediaMode('mobile');
    } else {
      setMediaMode('image');
    }
  }, [activeIndex, project?.id]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && canNavigate) {
        onChangeIndex((activeIndex + 1) % projects.length);
      } else if (e.key === 'ArrowLeft' && canNavigate) {
        onChangeIndex((activeIndex - 1 + projects.length) % projects.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, canNavigate, onChangeIndex, onClose, projects.length]);

  const mediaTabs: { id: MediaMode; label: string; icon: typeof ImageIcon }[] = [
    { id: 'image', label: 'Preview', icon: ImageIcon },
    { id: 'desktop', label: 'PC Video', icon: Monitor },
    { id: 'mobile', label: 'Phone Video', icon: Smartphone },
  ];

  return (
    <AnimatePresence>
      {isOpen && project && activeIndex !== null && (
        <motion.div
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[900] flex items-center justify-center p-3 sm:p-6"
          style={{
            background: 'rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-details-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border shadow-2xl"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {/* Top Bar */}
            <div
              className="flex shrink-0 items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-muted">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-muted">·</span>
                <span className="truncate text-sm font-medium text-muted">
                  {project.title}
                </span>
                {project.type && (
                  <>
                    <span aria-hidden="true" className="hidden text-muted sm:inline">·</span>
                    <span className="hidden whitespace-nowrap font-mono text-[11px] text-muted sm:inline">
                      {project.type}
                    </span>
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {canNavigate && (
                  <>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((activeIndex - 1 + projects.length) % projects.length)}
                      aria-label="Previous project"
                      className="grid h-9 w-9 place-items-center rounded-full border transition-colors hover:opacity-80 active:scale-95"
                      style={{
                        borderColor: 'var(--border)',
                        background: 'var(--surface-2)',
                        color: 'var(--text)',
                      }}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((activeIndex + 1) % projects.length)}
                      aria-label="Next project"
                      className="grid h-9 w-9 place-items-center rounded-full border transition-colors hover:opacity-80 active:scale-95"
                      style={{
                        borderColor: 'var(--border)',
                        background: 'var(--surface-2)',
                        color: 'var(--text)',
                      }}
                    >
                      <ArrowRight size={16} />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="ml-1 grid h-9 w-9 place-items-center rounded-full border transition-all duration-200 hover:rotate-90 active:scale-95"
                  style={{
                    borderColor: 'var(--border)',
                    background: 'var(--surface-2)',
                    color: 'var(--text)',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7 [scrollbar-width:thin]">
              {/* Media Switcher */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Project media view"
                  className="inline-flex items-center gap-1 rounded-xl border p-1"
                  style={{
                    background: 'var(--surface-2)',
                    borderColor: 'var(--border)',
                  }}
                >
                  {mediaTabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = mediaMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMediaMode(tab.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-all duration-150"
                        style={{
                          background: active ? 'var(--accent)' : 'transparent',
                          color: active ? 'var(--accent-contrast)' : 'var(--muted)',
                        }}
                      >
                        <Icon size={14} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Media Stage */}
              <div
                className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border p-3 sm:p-5"
                style={{
                  background: 'var(--surface-2)',
                  borderColor: 'var(--border)',
                  minHeight: mediaMode === 'mobile' ? '400px' : undefined,
                }}
              >
                <AnimatePresence mode="wait">
                  {mediaMode === 'image' && (
                    <motion.div
                      key="image"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border"
                      style={{
                        background: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      {!imgFailed ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          onError={() => setImgFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
                          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                            {project.index}
                          </span>
                          <span
                            className="font-display text-3xl sm:text-4xl"
                            style={{ color: 'var(--text)' }}
                          >
                            {project.title}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {mediaMode === 'desktop' && (
                    <motion.div
                      key="desktop"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="w-full overflow-hidden rounded-xl border shadow-lg"
                      style={{
                        background: 'var(--surface)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div
                        className="flex items-center justify-between border-b px-3.5 py-2"
                        style={{
                          background: 'var(--surface)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--border)' }} />
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--border)' }} />
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--border)' }} />
                        </div>
                        <span className="truncate font-mono text-[10px] text-muted">
                          {project.liveUrl && project.liveUrl !== '#'
                            ? project.liveUrl.replace(/^https?:\/\//, '')
                            : 'desktop-preview'}
                        </span>
                        <span className="w-10" aria-hidden="true" />
                      </div>
                      <div className="aspect-[16/10] w-full bg-black/5">
                        <VideoOrFallback
                          videoUrl={project.desktopVideo}
                          poster={project.image}
                          title={project.title}
                          mode="desktop"
                          imgFailed={imgFailed}
                          onImgError={() => setImgFailed(true)}
                          indexLabel={project.index}
                        />
                      </div>
                    </motion.div>
                  )}

                  {mediaMode === 'mobile' && (
                    <motion.div
                      key="mobile"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="mx-auto w-[235px] rounded-[34px] border-[6px] p-1 shadow-xl sm:w-[260px]"
                      style={{
                        background: '#0A0A0A',
                        borderColor: '#262626',
                      }}
                    >
                      <div className="mx-auto mb-1.5 mt-1 h-1.5 w-16 rounded-full bg-white/15" aria-hidden="true" />
                      <div className="aspect-[9/19] w-full overflow-hidden rounded-[24px] bg-black">
                        <VideoOrFallback
                          videoUrl={project.mobileVideo}
                          poster={project.image}
                          title={project.title}
                          mode="mobile"
                          imgFailed={imgFailed}
                          onImgError={() => setImgFailed(true)}
                          indexLabel={project.index}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Project Details */}
              <div className="mt-7">
                <h2
                  id="project-details-title"
                  className="text-2xl font-extrabold uppercase tracking-[0.02em] sm:text-3xl"
                  style={{ color: 'var(--text)' }}
                >
                  {project.title}
                </h2>

                {project.tags.length > 0 && (
                  <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted">
                    {project.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2.5">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </p>
                )}

                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>

              {/* Actions */}
              <div
                className="mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  {hasLiveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px active:scale-[0.98]"
                      style={{
                        background: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                      }}
                    >
                      <span>Live preview</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {hasRepoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:opacity-80 active:scale-[0.98]"
                      style={{
                        borderColor: 'var(--border)',
                        background: 'var(--surface-2)',
                        color: 'var(--text)',
                      }}
                    >
                      <Github size={16} />
                      <span>Source code</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onRequestSimilar(project)}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold whitespace-nowrap transition-transform duration-150 hover:-translate-y-px active:scale-[0.98]"
                  style={{
                    background: '#ffdf55',
                    color: '#170d27',
                  }}
                >
                  <span>Request similar project</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
