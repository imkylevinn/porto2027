import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { translations, type Language } from '../i18n'

type SocialPlatform = 'linkedin' | 'github' | 'instagram'

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kelvin-ananda-mirden-454320307/',
    platform: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/imkylevinn/',
    platform: 'github',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/kwlpinn._/',
    platform: 'instagram',
  },
] satisfies { label: string; href: string; platform: SocialPlatform }[]

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const iconProps = {
    className: 'size-4 shrink-0',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    focusable: false as const,
  }

  if (platform === 'linkedin') {
    return (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 11v5M8 8h.01M12 16v-3a2 2 0 0 1 4 0v3" />
      </svg>
    )
  }

  if (platform === 'github') {
    return (
      <svg {...iconProps}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    )
  }

  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".5" />
    </svg>
  )
}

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
    </section>
  )
}
