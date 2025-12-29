import { useInView } from '@/hooks/useInView';

const experiences = [
  {
    title: 'Senior Backend Engineer',
    company: 'Tech Solutions Inc.',
    period: '2022 - Presente',
    responsibilities: [
      'Diseño e implementación de arquitectura de microservicios',
      'Optimización de queries SQL (mejora 60% rendimiento)',
      'Liderazgo de equipo de 5 desarrolladores',
    ],
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Backend Developer',
    company: 'Digital Innovations',
    period: '2020 - 2022',
    responsibilities: [
      'Desarrollo de APIs RESTful escalables',
      'Implementación de sistema de caché con Redis',
      'Integración de servicios de terceros',
    ],
    stack: ['Python', 'FastAPI', 'MongoDB', 'AWS'],
  },
  {
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2019 - 2020',
    responsibilities: [
      'Desarrollo de aplicaciones web completas',
      'Implementación de autenticación JWT',
      'Optimización de rendimiento frontend y backend',
    ],
    stack: ['Node.js', 'React', 'PostgreSQL'],
  },
  {
    title: 'Junior Backend Developer',
    company: 'CodeFactory',
    period: '2018 - 2019',
    responsibilities: [
      'Desarrollo de APIs REST',
      'Mantenimiento de bases de datos',
      'Implementación de tests unitarios',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL'],
  },
];

export function Experience() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="experiencia" className="section-padding bg-muted/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Experiencia
          </h2>
          <p className="text-muted-foreground text-lg">
            Mi trayectoria profesional
          </p>
        </div>

        {/* Timeline */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="relative max-w-4xl mx-auto"
        >
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row md:items-center mb-12 last:mb-0 transition-all duration-700 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: isInView ? `${index * 150}ms` : '0ms',
                }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 z-10 ring-4 ring-background" />

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <div className="bg-card rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                    {/* Period Badge */}
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium mb-3">
                      {exp.period}
                    </span>

                    {/* Title & Company */}
                    <h3 className="font-serif text-xl font-medium text-foreground mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-medium mb-4">
                      {exp.company}
                    </p>

                    {/* Responsibilities */}
                    <ul className="space-y-2 mb-4">
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <i className="ri-checkbox-circle-line text-secondary mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
