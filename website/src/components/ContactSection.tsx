import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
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
  const sectionRef = useRef<HTMLElement>(null)
  const { contextSafe } = useGSAP({ scope: sectionRef })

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
        <ul className="col-span-12 flex flex-wrap gap-md">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                className="button-invert button-invert-on-paper inline-flex min-h-[44px] items-center justify-center rounded-pill border border-ink bg-ink px-lg text-label-md text-on-ink"
                href={link.href}
                onMouseEnter={(event) => animateHover(event.currentTarget, -3)}
                onMouseLeave={(event) => animateHover(event.currentTarget, 0)}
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
