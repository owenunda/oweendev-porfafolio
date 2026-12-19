import { useTranslation } from 'react-i18next';
import nocheImage from '@/assets/noche.jpeg';
import { SectionHeader } from './Seal';

const specialties = [
  { textKey: 'about.specialties.apiDev', detailKey: 'about.specialties.apiDetail' },
  { textKey: 'about.specialties.databases', detailKey: 'about.specialties.dbDetail' },
  { textKey: 'about.specialties.versionControl', detailKey: 'about.specialties.vcDetail' },
  { textKey: 'about.specialties.cleanArch', detailKey: 'about.specialties.cleanArchDetail' },
];

export function About() {
  const { t } = useTranslation();

  return (
    <section id="sobre-mi" className="section-padding border-t border-border">
      <div className="section-container">
        <SectionHeader title={t('about.title')} />

        <div className="grid items-start gap-12 lg:grid-cols-5 lg:gap-16">
          <figure className="lg:col-span-2">
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-border bg-card">
              <img
                src={nocheImage}
                alt={t('about.imageAlt')}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </figure>

          <div className="lg:col-span-3">
            <h3 className="font-serif text-3xl font-medium leading-tight text-foreground">
              {t('about.heading')}
            </h3>

            <div className="mt-6 space-y-5 text-lg leading-relaxed text-secondary-ink">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            <dl className="mt-12 grid border-t border-border sm:grid-cols-2">
              {specialties.map((item) => (
                <div key={item.textKey} className="border-b border-border py-4 sm:odd:pr-6 sm:even:pl-6">
                  <dt className="text-sm font-medium text-foreground">{t(item.textKey)}</dt>
                  <dd className="mt-1 font-mono text-xs text-muted-foreground">{t(item.detailKey)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
