import { useInView } from '@/hooks/useInView';

const experiences = [
  {
    title: 'Desarrollador Backend',
    company: 'Aurobits Solutions – Medellín, Colombia',
    period: 'May 2025 - Presente',
    responsibilities: [
      'Desarrollo del backend de un sistema de facturación flexible y modular utilizando Node.js y Express.js',
      'Creación de una API RESTful para gestionar productos, clientes, ventas, pagos y reportes',
      'Implementación de autenticación de usuarios, configuración de impuestos y descuentos, y soporte para distintos tipos de facturas',
      'Integración con bases de datos PostgreSQL, optimizando consultas y rendimiento',
      'Colaboración en equipo aplicando buenas prácticas de desarrollo y control de versiones con Git/GitHub',
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'Git', 'GitHub'],
  },
  {
    title: 'Desarrollador Junior',
    company: 'Proyectos Independientes / Freelance',
    period: '2024 - 2025',
    responsibilities: [
      'Desarrollo de páginas web simples y sistemas backend para pequeñas empresas',
      'Creación de una plataforma para una productora de quesos, con registro y gestión de información sobre tipos de queso y producción',
      'Implementación de bases de datos y funcionalidades básicas de administración de información',
      'Trabajo autónomo aplicando buenas prácticas de desarrollo y adaptándome a las necesidades del cliente',
    ],
    stack: ['Node.js', 'PostgreSQL', 'MongoDB', 'Git'],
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
            Mi trayectoria como desarrollador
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
