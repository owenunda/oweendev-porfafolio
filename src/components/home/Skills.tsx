import { useInView } from '@/hooks/useInView';

interface Skill {
  name: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  emphasis: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Backend',
    icon: 'ri-server-line',
    emphasis: 'Core Stack',
    skills: [
      { name: 'Node.js' },
      { name: 'NestJS' },
      { name: 'Express.js' },
      { name: 'TypeScript' },
      { name: 'Fastify' },
    ],
  },
  {
    title: 'Bases de Datos & Caché',
    icon: 'ri-database-2-line',
    emphasis: 'Data Layer',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'MySQL' },
      { name: 'Redis' },
      { name: 'SQL Server' },
    ],
  },
  {
    title: 'Infraestructura & Herramientas',
    icon: 'ri-cloud-line',
    emphasis: 'Entorno & Deployment',
    skills: [
      { name: 'Git / GitHub' },
      { name: 'Docker' },
      { name: 'Linux (Terminal)' },
      { name: 'Railway / Vercel' },
      { name: 'VPS / Dokploy' },
    ],
  },
  {
    title: 'Ecosistema & Auth',
    icon: 'ri-tools-line',
    emphasis: 'Integraciones',
    skills: [
      { name: 'Postman / Insomnia' },
      { name: 'JWT / OAuth2' },
      { name: 'Prisma' },
      { name: 'Swagger' },
      { name: 'React / Next.js' },
      { name: 'WebSockets / Socket.io' },
    ],
  },
];

export function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="habilidades" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-primary/40" />
            <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">Especialización</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Stack Tecnológico & <span className="italic text-primary/90">Ecosistema</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Mi enfoque se centra en construir sistemas robustos y mantenibles utilizando 
            herramientas de vanguardia para garantizar la escalabilidad y el rendimiento.
          </p>
        </div>

        {/* Skills Grid */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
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
                  {category.title}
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
                  {category.emphasis}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
