import { useInView } from '@/hooks/useInView';

type SkillLevel = 'Expert' | 'Senior' | 'Mid' | 'Junior';

interface Skill {
  name: string;
  level: SkillLevel;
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
    emphasis: '80% del enfoque',
    skills: [
      { name: 'Node.js', level: 'Expert' },
      { name: 'Python', level: 'Senior' },
      { name: 'Java', level: 'Senior' },
      { name: 'Go', level: 'Mid' },
      { name: 'Express.js', level: 'Expert' },
      { name: 'FastAPI', level: 'Senior' },
      { name: 'Spring Boot', level: 'Senior' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'ri-layout-line',
    emphasis: '20% del enfoque',
    skills: [
      { name: 'React', level: 'Mid' },
      { name: 'Next.js', level: 'Mid' },
      { name: 'TypeScript', level: 'Senior' },
      { name: 'HTML/CSS', level: 'Senior' },
    ],
  },
  {
    title: 'Bases de Datos',
    icon: 'ri-database-2-line',
    emphasis: 'Data Layer',
    skills: [
      { name: 'PostgreSQL', level: 'Expert' },
      { name: 'MongoDB', level: 'Senior' },
      { name: 'Redis', level: 'Senior' },
      { name: 'MySQL', level: 'Senior' },
      { name: 'Elasticsearch', level: 'Mid' },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: 'ri-tools-line',
    emphasis: 'Infrastructure',
    skills: [
      { name: 'Docker', level: 'Senior' },
      { name: 'Kubernetes', level: 'Senior' },
      { name: 'AWS', level: 'Senior' },
      { name: 'CI/CD', level: 'Senior' },
      { name: 'Nginx', level: 'Senior' },
      { name: 'RabbitMQ', level: 'Mid' },
      { name: 'Kafka', level: 'Mid' },
    ],
  },
];

const levelStyles: Record<SkillLevel, string> = {
  Expert: 'bg-primary text-primary-foreground',
  Senior: 'bg-secondary text-secondary-foreground',
  Mid: 'bg-beige-light text-carbon',
  Junior: 'bg-muted text-muted-foreground',
};

export function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="habilidades" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Habilidades
          </h2>
          <p className="text-muted-foreground text-lg">
            Stack tecnológico y niveles de experiencia
          </p>
        </div>

        {/* Skills Grid */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`bg-card rounded-3xl p-6 md:p-8 shadow-card transition-all duration-700 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isInView ? `${index * 100}ms` : '0ms',
              }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <span className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <i className={`${category.icon} text-2xl`} />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground">
                    {category.title}
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {category.emphasis}
                  </span>
                </div>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-xl"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-xs rounded-md font-medium ${levelStyles[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-12">
          {(['Expert', 'Senior', 'Mid', 'Junior'] as SkillLevel[]).map((level) => (
            <div key={level} className="flex items-center gap-2">
              <span className={`w-4 h-4 rounded ${levelStyles[level]}`} />
              <span className="text-sm text-muted-foreground">{level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
