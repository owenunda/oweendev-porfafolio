import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import projectTrafficMonitor from '@/assets/ControlTraffic.png';
import engliCards from '@/assets/engliCards.png'
import projectFintech from '@/assets/project-fintech.jpg';
import applaiImage from '@/assets/promo_applai.png';
import activityTrackerApiImage from '@/assets/103shots_so.png';
import ceroiaImage from '@/assets/ceroia.png';
import projectMonitoring from '@/assets/project-monitoring.jpg';

const projects = [
  {
    image: projectTrafficMonitor,
    stack: ['Azure IoT', 'Stream Analytics', 'Azure Functions', 'Event Grid', 'SignalR', 'Node.js'],
    urls: {
      codigo: 'https://github.com/owenunda/fa_procesar_alerta',
      demo: 'https://ashy-bay-0f80d1a10.7.azurestaticapps.net/'
    }
  },
  {
    image: engliCards,
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'JWT', 'PostgreSQL', 'Redis'],
    urls: {
      codigo: '',
      demo: 'https://web.engli.cards.oween.software/'
    }
  },
  {
    image: applaiImage,
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'Supabase', 'Stripe', 'Clerk', 'MiniMax'],
    urls: {
      demo: 'https://applai.oween.software',
      codigo: ''
    }
  },
  {
    image: activityTrackerApiImage,
    stack: ['Node.js', 'Express', 'TypeScript', 'MongoDB'],
    urls: {
      demo: 'https://activity.frontend.oween.software/docs',
      codigo: 'https://github.com/owenunda/activity-tracker-api'
    }
  },
  {
    image: ceroiaImage,
    stack: ['React Native', 'Express', 'PostgreSQL', 'Prisma', 'Cloudflare'],
    urls: {
      demo: 'https://ceroia.com',
      codigo: ''
    }
  },
  {
    image: projectMonitoring,
    stack: ['ELK Stack', 'Grafana', 'Prometheus', 'Docker'],
  },
];

export function Projects() {
  const { t } = useTranslation();
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const projectItems = t('projects.items', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  return (
    <section id="proyectos" className="section-padding bg-muted/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            {t('projects.title')}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t('projects.description')}
          </p>
        </div>

        {/* Projects Grid */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <article
              key={index}
              className={`group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:scale-[1.02] ${isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
                }`}
              style={{
                transitionDelay: isInView ? `${index * 100}ms` : '0ms',
              }}
            >
              {/* Project Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={projectItems[index]?.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {projectItems[index]?.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 min-h-[80px]">
                  {projectItems[index]?.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary/20 text-foreground text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {project.urls?.demo ? (
                    <a
                      href={project.urls.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-terracotta-dark transition-colors duration-300"
                    >
                      <i className="ri-external-link-line" />
                      {t('projects.verDemo')}
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-muted text-muted-foreground border border-border rounded-xl text-sm font-medium cursor-not-allowed"
                    >
                      <i className="ri-external-link-line" />
                      {t('projects.proximo')}
                    </button>
                  )}

                  {project.urls?.codigo ? (
                    <a
                      href={project.urls.codigo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm font-medium hover:border-primary hover:text-primary transition-colors duration-300"
                    >
                      <i className="ri-github-line" />
                      {t('projects.codigo')}
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border/50 text-muted-foreground/50 rounded-xl text-sm font-medium cursor-not-allowed"
                    >
                      <i className="ri-github-line" />
                      {t('projects.privado')}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
