import { useTranslation } from 'react-i18next';
import { ArrowDown, Download } from 'lucide-react';
import ola from '@/assets/ola.svg';
import { Seal } from './Seal';

export function Hero() {
  const { t, i18n } = useTranslation();
  const cv = i18n.resolvedLanguage === 'en'
    ? { href: '/oweenunda_cv_english.pdf', file: 'Oween_Unda_CV_English.pdf' }
    : { href: '/oweenunda_cv_spanish.pdf', file: 'Oween_Unda_CV_Espanol.pdf' };

  return (
    <section id="inicio" className="relative flex min-h-screen items-center pb-16 pt-24">
      <div className="section-container grid w-full items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Texto */}
        <div className="enter flex gap-6 md:gap-8">
          {/* nombre en vertical, como en el README */}
          <div className="hidden flex-col items-center gap-4 pt-1 sm:flex" aria-hidden="true">
            <span className="h-8 w-px bg-foreground" />
            <span lang="ja" className="writing-vertical font-serif text-2xl leading-none tracking-[0.2em] text-foreground">
              オーウェン
            </span>
            <span lang="ja" className="writing-vertical font-sans text-xs tracking-[0.3em] text-muted-foreground">
              メデジン
            </span>
          </div>

          <div>
            <p className="mb-6 font-mono text-xs text-muted-foreground">
              {t('hero.role')} · {t('hero.location')}
            </p>
            <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight text-foreground md:text-7xl">
              Oween Unda
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-secondary-ink">
              {t('hero.description')}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#proyectos"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 active:scale-[0.98]"
              >
                {t('hero.explorarProyectos')}
                <ArrowDown size={16} strokeWidth={1.5} />
              </a>
              <a
                href={cv.href}
                download={cv.file}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-secondary active:scale-[0.98]"
              >
                <Download size={16} strokeWidth={1.5} className="text-muted-foreground" />
                {t('hero.cv')}
              </a>
            </div>
          </div>
        </div>

        {/* La ola */}
        <figure className="relative">
          <div className="relative p-4 md:p-6">
            {/* esquinas de visor */}
            <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-muted-foreground/60" />
            <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-muted-foreground/60" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-muted-foreground/60" />
            <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-muted-foreground/60" />
            <img
              src={ola}
              alt={t('hero.artCredit')}
              className="block h-auto w-full"
              width={670}
              height={384}
            />
            <Seal char="波" className="absolute bottom-3 right-3 md:bottom-5 md:right-5" />
          </div>
          <figcaption className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
            {t('hero.artCredit')}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
