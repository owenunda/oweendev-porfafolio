import { useTranslation } from 'react-i18next';
import { useForm, ValidationError } from '@formspree/react';
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeader } from './Seal';
import { socialLinks } from './socialLinks';

const contactInfo = [
  { Icon: Mail, labelKey: 'contact.email', value: 'oweenunda.dev@gmail.com', href: 'mailto:oweenunda.dev@gmail.com' },
  { Icon: Phone, labelKey: 'contact.telefono', value: '+57 321 777 5033', href: 'tel:+573217775033' },
  { Icon: MapPin, labelKey: 'contact.ubicacion', value: 'Medellín, Colombia' },
];

const field =
  'w-full rounded-md border border-input bg-background px-4 py-3 text-foreground placeholder:text-faint transition-colors duration-150 focus:border-foreground/40 focus:outline-none';

export function Contact() {
  const { t } = useTranslation();
  const [state, handleSubmit] = useForm('xpqzynbn');

  return (
    <section id="contacto" className="section-padding border-t border-border">
      <div className="section-container">
        <SectionHeader title={t('contact.title')} description={t('contact.subtitle')} />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <dl className="border-t border-border">
              {contactInfo.map(({ Icon, labelKey, value, href }) => (
                <div key={labelKey} className="grid grid-cols-[16px_96px_1fr] items-center gap-3 border-b border-border py-4">
                  <Icon size={16} strokeWidth={1.5} className="text-muted-foreground" />
                  <dt className="text-sm text-muted-foreground">{t(labelKey)}</dt>
                  <dd className="text-sm text-foreground">
                    {href ? (
                      <a href={href} className="transition-colors duration-150 hover:text-secondary-ink">{value}</a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 font-mono text-xs text-muted-foreground">{t('contact.followMe')}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-foreground transition-colors duration-150 hover:text-secondary-ink"
                  >
                    {s.label}
                    <ArrowUpRight size={16} strokeWidth={1.5} className="text-muted-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 md:p-8">
            <h3 className="font-serif text-2xl font-medium text-foreground">{t('contact.talkToMe')}</h3>
            {state.succeeded ? (
              <div className="py-8">
                <p className="flex items-center gap-2 text-lg font-medium text-foreground">
                  <Check size={18} strokeWidth={1.5} />
                  {t('contact.messageSent')}
                </p>
                <p className="mt-2 text-secondary-ink">{t('contact.messageSentDesc')}</p>
              </div>
            ) : (
              <>
                <p className="mt-2 text-sm text-secondary-ink">{t('contact.formDescription')}</p>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-2 block font-mono text-xs text-muted-foreground">{t('contact.namePlaceholder')}</label>
                    <input id="name" type="text" name="name" autoComplete="name" required className={field} />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-1 text-sm text-seal" />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block font-mono text-xs text-muted-foreground">{t('contact.emailPlaceholder')}</label>
                    <input id="email" type="email" name="email" autoComplete="email" required className={field} />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-sm text-seal" />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block font-mono text-xs text-muted-foreground">{t('contact.messagePlaceholder')}</label>
                    <textarea id="message" name="message" required rows={4} className={`${field} resize-none`} />
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 text-sm text-seal" />
                  </div>
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {state.submitting ? t('contact.sending') : t('contact.sendMessage')}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
