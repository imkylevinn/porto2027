import { translations, type Language } from '../i18n'

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kelvin-ananda-mirden-454320307/',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/imkylevinn/',
  },
]

type ContactSectionProps = {
  language: Language
}

export default function ContactSection({ language }: ContactSectionProps) {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="portfolio-grid">
        <h2
          className="col-span-12 font-medium text-headline-lg-mobile text-on-paper md:text-headline-lg"
          id="contact-heading"
        >
          {translations[language].sections.contact}
        </h2>
        <ul className="col-span-12 flex flex-wrap gap-md">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                className="inline-flex min-h-[44px] items-center justify-center rounded-pill bg-ink px-lg text-label-md text-on-ink transition-colors duration-200 hover:bg-surface"
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
