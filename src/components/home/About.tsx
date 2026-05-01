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
          <div className="lg:col-span-2 order-1 lg:order-1 relative">
            <div className="relative z-10">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-muted group">
                <img
                  src={developerProfile}
                  alt="Oween Unda - Backend Developer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Floating Stat/Label */}
              <div className="absolute -right-6 -bottom-6 bg-background p-6 rounded-2xl shadow-xl border border-border animate-float z-20 hidden md:block">
                <span className="block text-3xl font-bold text-primary mb-1">80%</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Enfoque Backend</span>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Content Column */}
          <div className="lg:col-span-3 order-2 lg:order-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-primary/40" />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">Trayectoria</span>
            </div>
            
            <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-8 leading-tight">
              Backend Developer con Enfoque en <span className="text-primary/90 italic">Escalabilidad</span>
            </h3>

            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                Soy un desarrollador backend apasionado por diseñar y construir sistemas 
                distribuidos, APIs robustas y arquitecturas que soporten el crecimiento 
                de productos digitales modernos.
              </p>
              <p>
                Mi especialidad radica en el ecosistema <strong className="text-foreground">Node.js</strong> y <strong className="text-foreground">TypeScript</strong>, con un 
                enfoque profundo en la optimización de bases de datos y la implementación 
                de soluciones de infraestructura como <strong className="text-foreground">Docker</strong>.
              </p>
              <p>
                Entiendo el desarrollo como un equilibrio entre la excelencia técnica 
                y el impacto en el negocio. Por ello, mantengo una visión full-stack 
                para facilitar la integración fluida entre servicios y frontend.
              </p>
            </div>

            {/* Specialties Grid */}
            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              {[
                { icon: 'ri-server-line', text: 'Desarrollo de APIs', detail: 'RESTful & GraphQL' },
                { icon: 'ri-database-2-line', text: 'Bases de datos', detail: 'SQL & NoSQL' },
                { icon: 'ri-git-branch-line', text: 'Control de Versiones', detail: 'Git & GitHub' },
                { icon: 'ri-code-line', text: 'Clean Architecture', detail: 'Código mantenible' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/10 hover:bg-muted/50 transition-all duration-300 group"
                >
                  <span className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <i className={`${item.icon} text-xl`} />
                  </span>
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{item.text}</h4>
                    <p className="text-xs text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
