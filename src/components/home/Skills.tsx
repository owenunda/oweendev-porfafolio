import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';

interface Skill {
  name: string;
}

interface SkillCategory {
  titleKey: string;
  icon: string;
  emphasisKey: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    titleKey: 'skills.categories.backend',
    icon: 'ri-server-line',
    emphasisKey: 'skills.categories.backendEmphasis',
    skills: [
      { name: 'Node.js' },
      { name: 'NestJS' },
      { name: 'Express.js' },
      { name: 'TypeScript' },
      { name: 'Fastify' },
    ],
  },
  {
    titleKey: 'skills.categories.databases',
    icon: 'ri-database-2-line',
    emphasisKey: 'skills.categories.databasesEmphasis',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'MySQL' },
      { name: 'Redis' },
      { name: 'SQL Server' },
    ],
  },
  {
    titleKey: 'skills.categories.infrastructure',
    icon: 'ri-cloud-line',
    emphasisKey: 'skills.categories.infrastructureEmphasis',
    skills: [
      { name: 'Git / GitHub' },
      { name: 'Docker' },
      { name: 'Linux (Terminal)' },
      { name: 'Railway / Vercel' },
      { name: 'VPS / Dokploy' },
    ],
  },
  {
    titleKey: 'skills.categories.ecosystem',
    icon: 'ri-reactjs-line',
    emphasisKey: 'skills.categories.ecosystemEmphasis',
    skills: [
      { name: 'Flutter / React Native' },
      { name: 'JWT / OAuth2' },
      { name: 'Prisma' },
      { name: 'Swagger' },
      { name: 'React / Next.js' },
      { name: 'WebSockets / Socket.io' },
    ],
  },
];

export function Skills() {
  const { t } = useTranslation();
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="habilidades" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary/40" />
            <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">{t('skills.subtitle')}</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            {t('skills.title')}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t('skills.description')}
          </p>
        </div>

        {/* Skills Grid */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => (
            <div
              key={category.titleKey}
              className={`group bg-card rounded-[2.5rem] p-8 border border-border/50 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-700 hover:-translate-y-2 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: isInView ? `${index * 150}ms` : '0ms',
              }}
            >
              {/* Category Icon */}
              <div className="w-16 h-16 rounded-3xl bg-muted flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-background transition-all duration-500 shadow-inner">
                <i className={`${category.icon} text-3xl`} />
              </div>

              {/* Category Header */}
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-medium text-foreground mb-2">
                  {t(category.titleKey)}
                </h3>
                <div className="h-0.5 w-8 bg-primary/30 group-hover:w-16 transition-all duration-500" />
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 group/skill"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover/skill:bg-primary transition-colors" />
                    <span className="text-sm font-medium text-muted-foreground group-hover/skill:text-foreground transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subtle Tag */}
              <div className="mt-8 pt-6 border-t border-border/40">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                  {t(category.emphasisKey)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
