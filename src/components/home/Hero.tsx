import { useTranslation } from 'react-i18next';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-20"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />

      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-transparent to-primary/5" />

      {/* Decorative elements - more subtle and positioned for balance */}
      <div className="absolute top-[10%] right-[15%] w-64 h-64 bg-secondary/10 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-[10%] left-[10%] w-80 h-80 bg-primary/5 rounded-full blur-[120px] animate-float" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 section-container flex flex-col items-center justify-center min-h-screen pt-32 pb-40 text-center">
        {/* Professional Tag */}
        <div className="mb-6 animate-fade-in-up">
          <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
            {t('hero.tag')}
          </span>
        </div>

        {/* Main Name/Title */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-medium text-foreground mb-6 animate-fade-in-up leading-[1.1] tracking-tight">
          Oween
          <span className="block text-primary/90">Unda</span>
        </h1>

        {/* Refined Description */}
        <div className="max-w-xl mx-auto mb-8 animate-fade-in-up-delay-1">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            {t('hero.description')}
          </p>
        </div>

        {/* Contextual Info */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-10 text-sm font-medium text-muted-foreground/80 animate-fade-in-up-delay-2">
          <span className="flex items-center gap-2">
            <i className="ri-map-pin-2-line text-primary" />
            {t('hero.location')}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-border hidden sm:block" />
          <span className="flex items-center gap-2">
            <i className="ri-stack-line text-primary" />
            {t('hero.techStack')}
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up-delay-2">
          <a
            href="#proyectos"
            className="group relative px-8 py-4 bg-foreground text-background rounded-2xl font-medium text-base overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            <span className="relative z-10">{t('hero.explorarProyectos')}</span>
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/oweenunda_cv_spanish.pdf"
              download="Oween_Unda_CV_Espanol.pdf"
              className="px-6 py-4 bg-background border border-border rounded-2xl font-medium text-sm hover:bg-muted/30 transition-all duration-300 flex items-center gap-2"
            >
              <i className="ri-download-2-line text-primary" />
              CV ES
            </a>
            <a
              href="/oweenunda_cv_english.pdf"
              download="Oween_Unda_CV_English.pdf"
              className="px-6 py-4 bg-background border border-border rounded-2xl font-medium text-sm hover:bg-muted/30 transition-all duration-300 flex items-center gap-2"
            >
              <i className="ri-download-2-line text-primary" />
              CV EN
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator - more visible and positioned carefully */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce-slow z-30 pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.3em] text-primary font-bold mb-3 opacity-70">{t('hero.scroll')}</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary via-primary/20 to-transparent" />
      </div>
    </section>
  );
}
