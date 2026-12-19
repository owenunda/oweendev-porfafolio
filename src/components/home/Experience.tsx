import { useTranslation } from 'react-i18next';
import { SectionHeader } from './Seal';

interface Job {
  title: string;
  company: string;
  period: string;
  summary?: string;
  responsibilities: string[];
  stack?: string[];
}

export function Experience() {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true }) as Job[];

  return (
    <section id="experiencia" className="section-padding border-t border-border">
      <div className="section-container">
        <SectionHeader title={t('experience.title')} />

        <ol className="border-t border-border">
          {jobs.map((job) => (
            <li key={`${job.title}-${job.period}`} className="grid gap-4 border-b border-border py-10 md:grid-cols-[200px_1fr] md:gap-12">
              <p className="font-mono text-xs tabular-nums text-muted-foreground md:pt-2">{job.period}</p>
              <div>
                <h3 className="font-serif text-2xl font-medium text-foreground">{job.title}</h3>
                <p className="mt-1 text-sm text-secondary-ink">{job.company}</p>
                {job.summary && (
                  <p className="mt-6 max-w-2xl text-sm leading-relaxed text-foreground/85">{job.summary}</p>
                )}
                {job.responsibilities.length > 0 && (
                  <ul className={`${job.summary ? 'mt-4' : 'mt-6'} max-w-2xl space-y-3`}>
                    {job.responsibilities.map((r) => (
                      <li key={r} className="grid grid-cols-[16px_1fr] gap-2 text-sm leading-relaxed text-secondary-ink">
                        <span className="pt-[9px]" aria-hidden="true">
                          <span className="block h-px w-2 bg-muted-foreground" />
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
                {job.stack && job.stack.length > 0 && (
                  <p className="mt-6 font-mono text-xs text-muted-foreground">{job.stack.join(' · ')}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
