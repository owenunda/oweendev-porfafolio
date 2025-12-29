import { useInView } from '@/hooks/useInView';
import developerProfile from '@/assets/developer-profile.jpg';

export function About() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="sobre-mi" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Title */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-foreground mb-16">
          Sobre Mí
        </h2>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid lg:grid-cols-5 gap-12 lg:gap-16 items-center transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Image Column */}
          <div className="lg:col-span-2 order-1 lg:order-1">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-card bg-muted">
                <img
                  src={developerProfile}
                  alt="Desarrollador Backend trabajando"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-secondary/30 rounded-full blur-2xl -z-10" />
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-3 order-2 lg:order-2">
            <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-6">
              Desarrollador Backend con Visión Full Stack
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Especializado en el desarrollo de sistemas backend robustos y escalables, 
                con más de 5 años de experiencia construyendo arquitecturas de microservicios, 
                APIs RESTful y GraphQL, y optimizando bases de datos para alto rendimiento.
              </p>
              <p>
                Mi enfoque principal está en el backend, pero mi experiencia full stack 
                me permite entender el ciclo completo del desarrollo, desde la base de datos 
                hasta la interfaz de usuario, lo que me da una perspectiva única para diseñar 
                soluciones integrales.
              </p>
              <p>
                Apasionado por la arquitectura de software limpia, los patrones de diseño 
                y las mejores prácticas de desarrollo. Siempre buscando optimizar el rendimiento 
                y la escalabilidad de los sistemas.
              </p>
            </div>

            {/* Specialties */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { icon: 'ri-server-line', text: 'Arquitecturas escalables' },
                { icon: 'ri-database-2-line', text: 'Optimización de bases de datos' },
                { icon: 'ri-git-branch-line', text: 'Microservicios' },
                { icon: 'ri-speed-line', text: 'APIs de alto rendimiento' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-foreground"
                >
                  <span className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center text-primary">
                    <i className={`${item.icon} text-xl`} />
                  </span>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
