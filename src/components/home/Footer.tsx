import { useTranslation } from 'react-i18next';
import { socialLinks } from './socialLinks';
import { Seal } from './Seal';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="section-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Seal char="波" />
          <p className="font-mono text-xs text-muted-foreground">
            © {year} Oween Unda · {t('footer.description')}
          </p>
        </div>
        <ul className="flex gap-6">
          {socialLinks.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-secondary-ink transition-colors duration-150 hover:text-foreground"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
