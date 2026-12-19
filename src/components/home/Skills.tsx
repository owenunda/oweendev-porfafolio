import { useTranslation } from 'react-i18next';
import { SectionHeader } from './Seal';

const skillCategories = [
  {
    titleKey: 'skills.categories.backend',
    emphasisKey: 'skills.categories.backendEmphasis',
    skills: ['Node.js', 'NestJS', 'Express.js', 'TypeScript', 'Fastify'],
  },
  {
    titleKey: 'skills.categories.databases',
    emphasisKey: 'skills.categories.databasesEmphasis',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'SQL Server'],
  },
  {
    titleKey: 'skills.categories.infrastructure',
    emphasisKey: 'skills.categories.infrastructureEmphasis',
    skills: ['Git / GitHub', 'Docker', 'Linux (terminal)', 'Railway / Vercel', 'VPS / Dokploy'],
  },
  {
    titleKey: 'skills.categories.ecosystem',
    emphasisKey: 'skills.categories.ecosystemEmphasis',
    skills: ['React / Next.js', 'Flutter / React Native', 'JWT / OAuth2', 'Prisma', 'Swagger', 'WebSockets / Socket.io'],
  },
];

export function Skills() {
  const { t } = useTranslation();

  return (
    <section id="habilidades" className="section-padding border-t border-border">
      <div className="section-container">
        <SectionHeader title={t('skills.title')} />

        <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div
              key={category.titleKey}
              className="border-b border-border py-8 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:nth-child(odd)]:pl-6 lg:first:pl-0"
            >
              <h3 className="font-serif text-xl font-medium text-foreground">{t(category.titleKey)}</h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{t(category.emphasisKey)}</p>
              <ul className="mt-6 space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-secondary-ink">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
