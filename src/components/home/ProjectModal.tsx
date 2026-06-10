import { useEffect } from 'react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    problem: string;
    solution: string;
    impact: string;
    image: string;
    stack: string[];
    urls?: {
      demo?: string;
      codigo?: string;
    };
  } | null;
}

export function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-card rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          aria-label="Close modal"
        >
          <i className="ri-close-line text-xl" />
        </button>

        {/* Image - Smaller, not scrollable */}
        <div className="flex-shrink-0 h-48 overflow-hidden relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {/* Title & Description */}
          <div className="mb-6">
            <h2 className="font-serif text-3xl text-foreground mb-3">{project.title}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{project.description}</p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-muted/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <i className="ri-problem-line text-destructive text-lg" />
                </span>
                <h3 className="font-bold text-foreground text-sm uppercase tracking-wide">El Problema</h3>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">{project.problem}</p>
            </div>

            <div className="bg-muted/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <i className="ri-lightbulb-line text-primary text-lg" />
                </span>
                <h3 className="font-bold text-foreground text-sm uppercase tracking-wide">La Solución</h3>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Impact */}
          <div className="bg-gradient-to-r from-primary/10 to-transparent rounded-2xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <i className="ri-bar-chart-line text-primary text-lg" />
              </span>
              <h3 className="font-bold text-foreground text-sm uppercase tracking-wide">Impacto</h3>
            </div>
            <p className="text-foreground/80 text-sm leading-relaxed">{project.impact}</p>
          </div>

          {/* Tech Stack */}
          <div className="mb-6">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-wide mb-3">Stack Tecnológico</h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-muted/50 text-foreground text-sm rounded-full font-medium border border-border/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {project.urls?.demo ? (
              <a
                href={project.urls.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-ceroia-blue-dark transition-colors duration-300"
              >
                <i className="ri-external-link-line" />
                Ver Demo
              </a>
            ) : (
              <button
                disabled
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-muted text-muted-foreground rounded-xl font-medium cursor-not-allowed"
              >
                <i className="ri-time-line" />
                Próximamente
              </button>
            )}

            {project.urls?.codigo ? (
              <a
                href={project.urls.codigo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-xl font-medium hover:border-primary hover:text-primary transition-colors duration-300"
              >
                <i className="ri-github-line" />
                Código
              </a>
            ) : (
              <button
                disabled
                className="flex items-center justify-center gap-2 px-6 py-3 border border-border/50 text-muted-foreground/50 rounded-xl font-medium cursor-not-allowed"
              >
                <i className="ri-lock-line" />
                Privado
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}