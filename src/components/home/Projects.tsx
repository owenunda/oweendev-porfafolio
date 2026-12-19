import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Github, Lock } from 'lucide-react';
import projectTrafficMonitor from '@/assets/traffic.png';
import engliCards from '@/assets/engliCards.png';
import activityTrackerApiImage from '@/assets/103shots_so.png';
import ceroiaImage from '@/assets/ceroia.png';
import trazoImage from '@/assets/trazo.jpg';
import { ProjectModal, type ProjectDetail } from './ProjectModal';
import { SectionHeader } from './Seal';

interface Project {
  image: string;
  stack: string[];
  urls: { demo?: string; codigo?: string };
}

// mismo orden que projects.items en los JSON de i18n
const projects: Project[] = [
  {
    image: projectTrafficMonitor,
    stack: ['Azure Functions', 'Durable Functions', 'SignalR', 'Event Grid', 'IoT Hub', 'Stream Analytics', 'Azure Storage'],
    urls: { codigo: 'https://github.com/owenunda/fa_procesar_alerta', demo: 'https://ashy-bay-0f80d1a10.7.azurestaticapps.net/' },
  },
  {
    image: engliCards,
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'JWT', 'PostgreSQL', 'Redis'],
    urls: { demo: 'https://web.engli.cards.oween.software/' },
  },
  {
    image: trazoImage,
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Cloudflare R2'],
    urls: { demo: 'https://trazo.oween.software' },
  },
  {
    image: activityTrackerApiImage,
    stack: ['Node.js', 'Express', 'TypeScript', 'MongoDB'],
    urls: { demo: 'https://activity.frontend.oween.software/docs', codigo: 'https://github.com/owenunda/activity-tracker-api' },
  },
  {
    image: ceroiaImage,
    stack: ['React Native', 'Express', 'PostgreSQL', 'Prisma', 'Cloudflare'],
    urls: { demo: 'https://ceroia.com' },
  },
];

type Item = { title: string; description: string; problem: string; solution: string; impact: string };

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useTranslation();
  const link = 'inline-flex items-center gap-2 text-sm transition-colors duration-150';
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {project.urls.demo ? (
        <a href={project.urls.demo} target="_blank" rel="noopener noreferrer" className={`${link} text-foreground hover:text-secondary-ink`}>
          {t('projects.verDemo')}
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </a>
      ) : (
        <span className={`${link} text-faint`}>{t('projects.proximo')}</span>
      )}
      {project.urls.codigo ? (
        <a href={project.urls.codigo} target="_blank" rel="noopener noreferrer" className={`${link} text-secondary-ink hover:text-foreground`}>
          <Github size={16} strokeWidth={1.5} />
          {t('projects.codigo')}
        </a>
      ) : (
        <span className={`${link} text-faint`}>
          <Lock size={16} strokeWidth={1.5} />
          {t('projects.privado')}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<ProjectDetail | null>(null);
  const items = t('projects.items', { returnObjects: true }) as Item[];

  const open = (i: number) => setSelected({ ...projects[i], ...items[i] });

  return (
    <>
      <section id="proyectos" className="section-padding border-t border-border">
        <div className="section-container">
          <SectionHeader title={t('projects.title')} />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <article key={i} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
                <button onClick={() => open(i)} className="group block text-left" aria-label={`${t('projects.verDetalles')}: ${items[i]?.title}`}>
                  <div className="aspect-video overflow-hidden border-b border-border bg-secondary">
                    <img src={p.image} alt="" className="h-full w-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100" loading="lazy" />
                  </div>
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-medium text-foreground">
                    <button onClick={() => open(i)} className="text-left transition-colors duration-150 hover:text-secondary-ink">
                      {items[i]?.title}
                    </button>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-secondary-ink">{items[i]?.description}</p>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{p.stack.join(' · ')}</p>
                  <div className="mt-auto pt-6">
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectModal isOpen={selected !== null} onClose={() => setSelected(null)} project={selected} />
    </>
  );
}
