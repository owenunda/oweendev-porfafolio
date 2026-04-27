import { useInView } from '@/hooks/useInView';
import projectMicroservices from '@/assets/project-microservices.jpg';
import engliCards from '@/assets/engliCards.png'
import projectFintech from '@/assets/project-fintech.jpg';
import projectCache from '@/assets/project-cache.jpg';
import activityTrackerApiImage from '@/assets/103shots_so.png';
import projectCicd from '@/assets/project-cicd.jpg';
import projectMonitoring from '@/assets/project-monitoring.jpg';

const projects = [
  {
    title: 'Sistema de Microservicios E-commerce',
    description: 'Arquitectura de microservicios escalable con Node.js, Redis, RabbitMQ y PostgreSQL. Maneja 10K+ transacciones diarias.',
    image: projectMicroservices,
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    urls: {
      codigo: '',
      demo: ''
    }
  },
  {
    title: 'Engli-Cards App',
    description: 'Aplicación móvil para el aprendizaje interactivo del inglés mediante flashcards y ejercicios autoevaluables. Cuenta con seguimiento de progreso en tiempo real, autenticación segura y un panel administrativo completo para gestionar el contenido.',
    image: engliCards,
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'JWT', 'Scrum', 'PostgreSQL', 'Redis'],
    urls: {
      codigo: '',
      demo: 'https://web.engli.cards.oween.software/'
    } 
  },
  {
    title: 'Sistema de Caché Distribuido',
    description: 'Implementación de sistema de caché multi-nivel con Redis Cluster, reduciendo latencia en 70% y costos de BD en 40%.',
    image: projectCache,
    stack: ['Redis', 'Node.js', 'AWS', 'Kubernetes'],
  },
  {
    title: 'Activity Tracker API',
    description: 'Implementación de sistema de registro y análisis de eventos con MongoDB, permitiendo consultas avanzadas y reducción del tiempo de respuesta en 60% mediante agregaciones optimizadas.',
    image: activityTrackerApiImage,
    stack: ['Node.js', 'Express', 'TypeScript', 'MongoDB'],
    urls: {
      demo: 'https://activity.frontend.oween.software/docs',
      codigo: 'https://github.com/owenunda/activity-tracker-api'
    }
  },
  {
    title: 'Pipeline CI/CD Automatizado',
    description: 'Pipeline completo de integración y despliegue continuo con Jenkins, reduciendo tiempo de deploy en 80%.',
    image: projectCicd,
    stack: ['Jenkins', 'Docker', 'AWS', 'Terraform'],
  },
  {
    title: 'Sistema de Logs y Monitoreo',
    description: 'Stack completo de observabilidad con ELK, Grafana y Prometheus para monitoreo en tiempo real de microservicios.',
    image: projectMonitoring,
    stack: ['ELK Stack', 'Grafana', 'Prometheus', 'Docker'],
  },
];

export function Projects() {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  return (
    <section id="proyectos" className="section-padding bg-muted/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Proyectos Destacados
          </h2>
          <p className="text-muted-foreground text-lg">
            Sistemas backend escalables y arquitecturas robustas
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
              className={`group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:scale-[1.02] ${
                isInView 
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
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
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
                      Ver Demo
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary/50 text-primary-foreground rounded-xl text-sm font-medium cursor-not-allowed opacity-50"
                    >
                      <i className="ri-external-link-line" />
                      Ver Demo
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
                      Código
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border/50 rounded-xl text-sm font-medium cursor-not-allowed opacity-50"
                    >
                      <i className="ri-github-line" />
                      Código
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
