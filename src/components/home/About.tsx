import { useInView } from '@/hooks/useInView';
import developerProfile from '@/assets/undraw_programming.svg';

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
                  alt="Oween Unda - Desarrollador Backend Junior"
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
              Desarrollador Backend Junior con Visión Full Stack
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy un desarrollador backend junior con gran pasión por aprender y crecer 
                en el mundo del desarrollo de software. Me especializo en construir APIs, 
                trabajar con bases de datos y entender arquitecturas de sistemas.
              </p>
              <p>
                Mi enfoque principal está en el backend (80%), pero también tengo 
                conocimientos de frontend (20%) que me permiten entender el ciclo completo 
                del desarrollo, desde la base de datos hasta la interfaz de usuario.
              </p>
              <p>
                Estoy constantemente aprendiendo nuevas tecnologías, patrones de diseño 
                y mejores prácticas. Mi objetivo es convertirme en un desarrollador 
                backend senior capaz de diseñar sistemas escalables y robustos.
              </p>
            </div>

            {/* Specialties */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { icon: 'ri-server-line', text: 'Desarrollo de APIs' },
                { icon: 'ri-database-2-line', text: 'Bases de datos SQL/NoSQL' },
                { icon: 'ri-git-branch-line', text: 'Control de versiones' },
                { icon: 'ri-code-line', text: 'Clean Code' },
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
