import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { translations, type Language, type SectionId } from '../i18n'

const navigationIds: SectionId[] = [
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'contact',
  'resume',
]

type SiteHeaderProps = {
  language: Language
  onLanguageChange: () => void
}

export default function SiteHeader({
  language,
  onLanguageChange,
}: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const content = translations[language]

  const { contextSafe } = useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.site-header-control', {
          autoAlpha: 0,
          y: -8,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
        })
        gsap.from('.site-nav-link', {
          autoAlpha: 0,
          y: -8,
          duration: 0.45,
          stagger: 0.06,
          delay: 0.1,
          ease: 'power2.out',
        })
      })
    },
    { scope: headerRef },
  )

  useGSAP(
    () => {
      if (!isMenuOpen) return

      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline()
          .fromTo(
            '#primary-navigation',
            { autoAlpha: 0, y: -10 },
            { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' },
          )
          .fromTo(
            '.site-nav-link',
            { autoAlpha: 0, x: 10 },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.3,
              stagger: 0.05,
              ease: 'power2.out',
            },
            '-=0.16',
          )
      })
    },
    { scope: headerRef, dependencies: [isMenuOpen], revertOnUpdate: true },
  )

  const animateHover = contextSafe((element: HTMLElement, isActive: boolean) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.to(element, {
      y: isActive ? -2 : 0,
      scale: isActive ? 1.02 : 1,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    const underline = element.querySelector<HTMLElement>(
      '.nav-link-underline',
    )
    if (underline) {
      gsap.to(underline, {
        scaleX: isActive ? 1 : 0,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }
  })

  return (
    <header className="sticky top-0 z-30 bg-ink" ref={headerRef}>
      <nav
        className="portfolio-grid relative items-center py-md"
        aria-label={content.navigationLabel}
      >
        <div className="col-span-12 flex justify-end gap-sm lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
          <button
            className="site-header-control button-invert min-h-[44px] min-w-[44px] rounded-none border border-line px-md font-mono text-label-sm uppercase tracking-[0.12em] text-on-ink"
            type="button"
            aria-label={content.languageButtonLabel}
            onClick={onLanguageChange}
            onMouseEnter={(event) => animateHover(event.currentTarget, true)}
            onMouseLeave={(event) => animateHover(event.currentTarget, false)}
          >
            {content.languageButton}
          </button>
          <button
            className="site-header-control button-invert min-h-[44px] rounded-none border border-line px-md font-mono text-label-sm uppercase tracking-[0.12em] text-on-ink lg:hidden"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            onMouseEnter={(event) => animateHover(event.currentTarget, true)}
            onMouseLeave={(event) => animateHover(event.currentTarget, false)}
          >
            {isMenuOpen ? content.menuClose : content.menuOpen}
          </button>
        </div>
        <ul
          id="primary-navigation"
          className={`absolute right-0 top-full z-20 flex-col gap-sm rounded-panel border border-line bg-surface p-md ${
            isMenuOpen ? 'flex' : 'hidden'
          } lg:static lg:col-span-12 lg:flex lg:flex-row lg:justify-center lg:gap-lg lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {navigationIds.map((sectionId) => (
            <li key={sectionId}>
              <a
                className="site-nav-link relative flex min-h-[44px] items-center rounded-pill px-md font-mono text-label-sm uppercase tracking-[0.1em] text-mist transition-colors duration-200 hover:text-on-ink"
                href={`#${sectionId}`}
                onClick={() => setIsMenuOpen(false)}
                onMouseEnter={(event) => animateHover(event.currentTarget, true)}
                onMouseLeave={(event) =>
                  animateHover(
                    event.currentTarget,
                    event.currentTarget.matches(':focus-visible'),
                  )
                }
                onFocus={(event) => animateHover(event.currentTarget, true)}
                onBlur={(event) =>
                  animateHover(
                    event.currentTarget,
                    event.currentTarget.matches(':hover'),
                  )
                }
              >
                {content.sections[sectionId]}
                <span
                  className="nav-link-underline"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
