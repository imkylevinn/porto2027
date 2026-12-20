import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { translations, type Language } from '../i18n'
import SiteFooter from './SiteFooter'
import SocialIcon from './SocialIcon'
import socialLinks from './socialLinks'

type ContactSectionProps = {
  language: Language
}

export default function ContactSection({ language }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { contextSafe } = useGSAP({ scope: sectionRef })
  const formContent = translations[language].contactForm

  const animateHover = contextSafe((element: HTMLElement, y: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.to(element, {
      y,
      scale: y === 0 ? 1 : 1.03,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  })

  return (
    <section
      className="contact-section section-light"
      id="contact"
      data-reveal
      aria-labelledby="contact-heading"
      ref={sectionRef}
    >
      <div className="portfolio-grid">
        <h2
          className="section-heading col-span-12 font-medium text-headline-lg-mobile text-on-paper md:text-headline-lg"
          id="contact-heading"
        >
          {translations[language].sections.contact}
        </h2>
        <span className="section-rule col-span-12" aria-hidden="true" />
      </div>
      <div className="contact-content">
        <form
          className="contact-form"
          onSubmit={(event) => event.preventDefault()}
          aria-label={translations[language].sections.contact}
          aria-describedby="contact-form-status"
        >
          <div className="contact-form-fields">
            <div className="contact-form-field" data-reveal-item>
              <label htmlFor="contact-name">{formContent.name}</label>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                required
                type="text"
              />
            </div>
            <div className="contact-form-field" data-reveal-item>
              <label htmlFor="contact-email">{formContent.email}</label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                required
                type="email"
              />
            </div>
            <div className="contact-form-field" data-reveal-item>
              <label htmlFor="contact-subject">{formContent.subject}</label>
              <input id="contact-subject" name="subject" required type="text" />
            </div>
            <div className="contact-form-field" data-reveal-item>
              <label htmlFor="contact-message">{formContent.message}</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
              />
            </div>
          </div>
          <div className="contact-form-actions" data-reveal-item>
            <button
              className="button-invert button-invert-on-paper inline-flex min-h-[44px] w-fit items-center justify-center border border-ink bg-ink px-lg font-mono text-label-sm uppercase tracking-[0.12em] text-on-ink disabled:cursor-not-allowed disabled:opacity-70"
              type="button"
              disabled
              aria-describedby="contact-form-status"
            >
              {formContent.send}
            </button>
            <p className="contact-form-status" id="contact-form-status">
              {formContent.unavailable}
            </p>
          </div>
        </form>
        <div className="contact-social-block">
          <p className="contact-social-heading" data-reveal-item>
            {formContent.socialLinksHeading}
          </p>
          <ul className="contact-social flex flex-wrap gap-md">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  className="button-invert button-invert-on-paper inline-flex min-h-[44px] items-center justify-center gap-sm rounded-none border border-ink bg-ink px-lg font-mono text-label-sm uppercase tracking-[0.12em] text-on-ink"
                  href={link.href}
                  onMouseEnter={(event) => animateHover(event.currentTarget, -3)}
                  onMouseLeave={(event) => animateHover(event.currentTarget, 0)}
                >
                  <SocialIcon platform={link.platform} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SiteFooter language={language} />
    </section>
  )
}
