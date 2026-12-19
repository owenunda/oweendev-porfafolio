import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Github, Lock, X } from 'lucide-react';

export interface ProjectDetail {
  title: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  image: string;
  stack: string[];
  urls?: { demo?: string; codigo?: string };
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectDetail | null;
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const blocks = [
    { label: t('projects.problema'), text: project.problem },
    { label: t('projects.solucion'), text: project.solution },
    { label: t('projects.impacto'), text: project.impact },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-background/85 animate-in fade-in-0 duration-200" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-border bg-card animate-in fade-in-0 slide-in-from-bottom-2 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-md bg-background/80 text-foreground transition-colors duration-150 hover:bg-secondary"
          aria-label={t('projects.cerrar')}
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="h-48 shrink-0 overflow-hidden border-b border-border bg-secondary">
          <img src={project.image} alt="" className="h-full w-full object-cover" />
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto p-6 md:p-8">
          <h2 id="project-title" className="font-serif text-3xl font-medium text-foreground">{project.title}</h2>
          <p className="mt-3 leading-relaxed text-secondary-ink">{project.description}</p>

          <div className="mt-8 divide-y divide-border border-y border-border">
            {blocks.map((b) => (
              <div key={b.label} className="grid gap-2 py-5 md:grid-cols-[120px_1fr] md:gap-6">
                <h3 className="font-mono text-xs text-muted-foreground md:pt-1">{b.label}</h3>
                <p className="text-sm leading-relaxed text-foreground/85">{b.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="font-mono text-xs text-muted-foreground">{t('projects.stack')}</h3>
            <p className="mt-2 font-mono text-sm leading-relaxed text-secondary-ink">{project.stack.join(' · ')}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.urls?.demo ? (
              <a
                href={project.urls.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
              >
                {t('projects.verDemo')}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            ) : (
              <span className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm text-faint">
                {t('projects.proximo')}
              </span>
            )}
            {project.urls?.codigo ? (
              <a
                href={project.urls.codigo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-foreground transition-colors duration-150 hover:bg-secondary"
              >
                <Github size={16} strokeWidth={1.5} />
                {t('projects.codigo')}
              </a>
            ) : (
              <span className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm text-faint">
                <Lock size={16} strokeWidth={1.5} />
                {t('projects.privado')}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
