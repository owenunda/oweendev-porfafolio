import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '@/hooks/useInView';
import nocheImage from '@/assets/noche.jpeg';
import diaImage from '@/assets/dia.jpeg';

export function About() {
  const { t } = useTranslation();
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre-mi" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Title */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-center text-foreground mb-16">
          {t('about.title')}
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
                  src={isDark ? nocheImage : diaImage}
                  alt="Oween Unda - Backend Developer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
              <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">{t('about.subtitle')}</span>
            </div>

            <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-8 leading-tight">
              {t('about.heading')}
            </h3>

            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                {t('about.p1')}
              </p>
              <p>
                {t('about.p2')}
              </p>
              <p>
                {t('about.p3')}
              </p>
            </div>

            {/* Specialties Grid */}
            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              {[
                { icon: 'ri-server-line', textKey: 'about.specialties.apiDev', detailKey: 'about.specialties.apiDetail' },
                { icon: 'ri-database-2-line', textKey: 'about.specialties.databases', detailKey: 'about.specialties.dbDetail' },
                { icon: 'ri-reactjs-line', textKey: 'about.specialties.versionControl', detailKey: 'about.specialties.vcDetail' },
                { icon: 'ri-code-line', textKey: 'about.specialties.cleanArch', detailKey: 'about.specialties.cleanArchDetail' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/10 hover:bg-muted/50 transition-all duration-300 group"
                >
                  <span className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <i className={`${item.icon} text-xl`} />
                  </span>
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{t(item.textKey)}</h4>
                    <p className="text-xs text-muted-foreground">{t(item.detailKey)}</p>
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
