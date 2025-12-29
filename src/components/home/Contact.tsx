import { useInView } from '@/hooks/useInView';
import { useState } from 'react';

const contactInfo = [
  {
    icon: 'ri-mail-line',
    label: 'Email',
    value: 'juan.dev@example.com',
    href: 'mailto:juan.dev@example.com',
  },
  {
    icon: 'ri-phone-line',
    label: 'Teléfono',
    value: '+34 123 456 789',
    href: 'tel:+34123456789',
  },
  {
    icon: 'ri-map-pin-line',
    label: 'Ubicación',
    value: 'Madrid, España',
    href: '#',
  },
];

const socialLinks = [
  {
    icon: 'ri-github-line',
    label: 'GitHub',
    href: 'https://github.com/juandev',
  },
  {
    icon: 'ri-linkedin-box-line',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/juandev',
  },
  {
    icon: 'ri-twitter-x-line',
    label: 'Twitter',
    href: 'https://twitter.com/juandev',
  },
];

export function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    alert(`Gracias por suscribirte con: ${email}`);
    setEmail('');
  };

  return (
    <section id="contacto" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Contacto
          </h2>
          <p className="text-muted-foreground text-lg">
            Hablemos sobre tu próximo proyecto
          </p>
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`grid lg:grid-cols-2 gap-12 lg:gap-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl text-foreground mb-8">
              Información de contacto
            </h3>

            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 text-foreground hover:text-primary transition-colors duration-300 group"
                >
                  <span className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <i className={`${item.icon} text-xl`} />
                  </span>
                  <div>
                    <span className="block text-sm text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-4">
                Sígueme en redes
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    aria-label={social.label}
                  >
                    <i className={`${social.icon} text-xl`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-card rounded-3xl p-8 shadow-card">
            <h3 className="font-serif text-2xl text-foreground mb-4">
              Mantente actualizado
            </h3>
            <p className="text-muted-foreground mb-6">
              Suscríbete para recibir actualizaciones sobre nuevos proyectos,
              artículos técnicos y recursos de desarrollo backend.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full px-5 py-4 bg-background border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-2xl font-medium hover:bg-terracotta-dark transition-colors duration-300"
              >
                Suscribirse
                <i className="ri-arrow-right-line ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
