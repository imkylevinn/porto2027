import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { translations, type Language } from '../i18n'
import SocialIcon from './SocialIcon'
import socialLinks from './socialLinks'

gsap.registerPlugin(CustomEase)

const heroRevealEase = CustomEase.create(
  'portfolioHeroReveal',
  'M0,0 C0.2,0 0,1 1,1',
)

type HeroProps = {
  language: Language
}

export default function Hero({ language }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  const { contextSafe } = useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top 82%',
            end: () =>
              `bottom top+=${document.querySelector('header')?.getBoundingClientRect().height ?? 0}px`,
            toggleActions: 'play none restart none',
          },
        })

        timeline
          .fromTo(
            '.hero-title',
            { y: 36 },
            {
              y: 0,
              duration: 0.85,
              ease: heroRevealEase,
            },
          )
          .fromTo(
            '.hero-copy p',
            { y: 18 },
            {
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
            },
            '-=0.35',
          )
          .fromTo(
            '.hero-social-links > li',
            { y: 18 },
            {
              y: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: 'power2.out',
            },
            '-=0.2',
          )
          .fromTo(
            '.hero-actions',
            { y: 18 },
            {
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
            },
            '-=0.25',
          )
          .fromTo(
            '.hero-portrait',
            { scale: 1.04 },
            {
              scale: 1,
              duration: 1.1,
              ease: 'power2.out',
            },
            '>-0.1',
          )
      })
    },
    { scope: heroRef },
  )

  const animateSocialHover = contextSafe(
    (element: HTMLElement, isActive: boolean) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.to(element, {
        y: isActive ? -3 : 0,
        scale: isActive ? 1.03 : 1,
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    },
  )

  return (
    <section
      className="hero-slide"
      id="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-frame" ref={heroRef}>
        <div className="hero-layout">
          <div className="portfolio-grid hero-content">
            <div
              className="hero-portrait"
              role="img"
              aria-label={translations[language].portraitPlaceholder}
            />
            <div className="hero-copy">
              <h1
                className="hero-title font-medium text-display-lg-mobile text-on-ink md:text-headline-lg lg:text-display-lg"
                id="hero-title"
              >
                Kelvin Ananda Mirden©
              </h1>
              <p className="mt-lg font-light text-title-lg text-mist">
                {translations[language].heroTitle}
              </p>
              <p
                className="hero-profile mt-md max-w-4xl font-light text-body-lg text-mist"
                data-reveal-item
              >
                {translations[language].heroProfileText}
              </p>
              <ul
                className="hero-social-links mt-lg flex flex-wrap gap-sm"
                aria-label={translations[language].socialLinksLabel}
              >
                {socialLinks.map((link) => (
                  <li key={link.platform}>
                    <a
                      className="button-invert inline-flex size-11 items-center justify-center rounded-none border border-line bg-ink text-on-ink"
                      href={link.href}
                      aria-label={link.label}
                      onMouseEnter={(event) =>
                        animateSocialHover(event.currentTarget, true)
                      }
                      onMouseLeave={(event) =>
                        animateSocialHover(event.currentTarget, false)
                      }
                    >
                      <SocialIcon platform={link.platform} />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="hero-actions mt-md flex flex-wrap items-center gap-md">
                <button
                  className="button-invert inline-flex min-h-[44px] items-center justify-center border border-paper bg-ink px-lg font-mono text-label-sm uppercase tracking-[0.12em] text-on-ink disabled:cursor-not-allowed disabled:opacity-70"
                  type="button"
                  disabled
                  aria-describedby="resume-download-status"
                >
                  {translations[language].downloadResume}
                </button>
                <span
                  className="font-mono text-label-sm text-mist"
                  id="resume-download-status"
                >
                  {translations[language].resumeUnavailable}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
