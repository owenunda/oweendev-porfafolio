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
      { name: 'Node.js', level: 'Mid' },
      { name: 'Python', level: 'Junior' },
      { name: 'Java', level: 'Junior' },
      { name: 'Express.js', level: 'Mid' },
      { name: 'FastAPI', level: 'Junior' },
      { name: 'Spring Boot', level: 'Junior' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'ri-layout-line',
    emphasis: '20% del enfoque',
    skills: [
      { name: 'React', level: 'Junior' },
      { name: 'TypeScript', level: 'Junior' },
      { name: 'HTML/CSS', level: 'Mid' },
      { name: 'Tailwind CSS', level: 'Junior' },
    ],
  },
  {
    title: 'Bases de Datos',
    icon: 'ri-database-2-line',
    emphasis: 'Data Layer',
    skills: [
      { name: 'PostgreSQL', level: 'Mid' },
      { name: 'MongoDB', level: 'Junior' },
      { name: 'MySQL', level: 'Mid' },
      { name: 'Redis', level: 'Junior' },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: 'ri-tools-line',
    emphasis: 'Herramientas',
    skills: [
      { name: 'Git', level: 'Mid' },
      { name: 'Docker', level: 'Junior' },
      { name: 'Linux', level: 'Junior' },
      { name: 'Postman', level: 'Mid' },
      { name: 'VS Code', level: 'Mid' },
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
