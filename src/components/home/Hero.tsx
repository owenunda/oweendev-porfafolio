export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 section-container text-center py-20">
        {/* Subtitle */}
        <p className="text-primary font-medium tracking-widest text-sm md:text-base mb-6 animate-fade-in-up">
          Junior Backend Developer
        </p>

        {/* Main Title */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-foreground mb-8 animate-fade-in-up leading-tight">
          Oween
          <br />
          <span className="text-primary">Unda</span>
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12 animate-fade-in-up-delay-1 leading-relaxed">
          Desarrollador Backend Junior con pasión por aprender.
          <br className="hidden sm:block" />
          Construyendo APIs, bases de datos y arquitecturas escalables.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up-delay-2">
          <a
            href="#proyectos"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium text-lg hover:bg-terracotta-dark transition-all duration-300 hover:scale-105 shadow-card hover:shadow-card-hover"
          >
            Ver Proyectos
          </a>
          <a
            href="/oweenunda_cv.pdf"
            download="Oween_Unda_CV.pdf"
            className="px-8 py-4 bg-secondary text-secondary-foreground rounded-xl font-medium text-lg hover:bg-secondary/80 transition-all duration-300 hover:scale-105 shadow-card hover:shadow-card-hover flex items-center gap-2"
          >
            <i className="ri-download-line text-xl" />
            Descargar CV
          </a>
          <a
            href="#contacto"
            className="px-8 py-4 bg-transparent border-2 border-foreground/20 text-foreground rounded-xl font-medium text-lg hover:border-primary hover:text-primary transition-all duration-300"
          >
            Contactar
          </a>
        </div>

        {/* Scroll indicator */}
        <a
          href="#sobre-mi"
          className="inline-flex flex-col items-center text-muted-foreground hover:text-primary transition-colors duration-300 animate-fade-in-up-delay-3"
        >
          <i className="ri-arrow-down-line text-2xl animate-bounce-slow" />
        </a>

        {/* Tech Stack Pills */}
        <div className="absolute bottom-8 left-0 right-0 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up-delay-3">
          <div className="flex items-center gap-2">
            <i className="ri-terminal-box-line" />
            <span>Node.js / React Native / NestJS</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="ri-database-2-line" />
            <span>PostgreSQL / MongoDB / MySQL</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="ri-cloud-line" />
            <span>Docker / Git / Linux</span>
          </div>
        </div>
      </div>
    </section>
  );
}
