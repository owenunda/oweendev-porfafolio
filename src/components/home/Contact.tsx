import { useInView } from '@/hooks/useInView';
import { useForm, ValidationError } from '@formspree/react';

const contactInfo = [
  {
    icon: 'ri-mail-line',
    label: 'Email',
    value: 'oweenunda.dev@gmail.com',
    href: 'mailto:oweenunda.dev@gmail.com',
  },
  {
    icon: 'ri-phone-line',
    label: 'Teléfono',
    value: '+57 3217775033',
    href: 'tel:+573217775033',
  },
  {
    icon: 'ri-map-pin-line',
    label: 'Ubicación',
    value: 'Medellín, Colombia',
    href: '#',
  },
];

const socialLinks = [
  {
    icon: 'ri-github-line',
    label: 'GitHub',
    href: 'https://github.com/owenunda',
  },
  {
    icon: 'ri-linkedin-box-line',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/oweenunda/',
  },
  {
    icon: 'ri-twitter-x-line',
    label: 'Twitter',
    href: 'https://twitter.com/oweenunda',
  },
];

export function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [state, handleSubmit] = useForm("xpqzynbn");

  return (
    <section id="contacto" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Contacto
          </h2>
          <p className="text-muted-foreground text-lg">
            ¿Tienes un proyecto en mente? ¡Hablemos!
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

          {/* Contact Form */}
          <div className="bg-card rounded-3xl p-8 shadow-card">
            <h3 className="font-serif text-2xl text-foreground mb-4">
              Háblame
            </h3>
            {state.succeeded ? (
              <div className="text-center py-8">
                <i className="ri-checkbox-circle-line text-5xl text-primary mb-4 block" />
                <p className="text-foreground text-lg font-medium mb-2">
                  ¡Mensaje enviado!
                </p>
                <p className="text-muted-foreground">
                  Gracias por contactarme. Te responderé pronto.
                </p>
              </div>
            ) : (
              <>
                <p className="text-muted-foreground mb-6">
                  ¿Tienes alguna pregunta o propuesta? Envíame un mensaje y te
                  responderé lo antes posible.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Tu nombre"
                      required
                      className="w-full px-5 py-4 bg-background border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                    />
                    <ValidationError 
                      prefix="Name" 
                      field="name"
                      errors={state.errors}
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <div className="relative">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="tu@email.com"
                      required
                      className="w-full px-5 py-4 bg-background border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                    />
                    <ValidationError 
                      prefix="Email" 
                      field="email"
                      errors={state.errors}
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tu mensaje..."
                      required
                      rows={4}
                      className="w-full px-5 py-4 bg-background border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 resize-none"
                    />
                    <ValidationError 
                      prefix="Message" 
                      field="message"
                      errors={state.errors}
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-2xl font-medium hover:bg-terracotta-dark transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {state.submitting ? 'Enviando...' : 'Enviar mensaje'}
                    <i className="ri-send-plane-line ml-2" />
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