import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { translations, type Language } from '../i18n'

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

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top 82%',
            end: () =>
              `bottom top+=${document.querySelector('header')?.getBoundingClientRect().height ?? 0}px`,
            toggleActions: 'play none restart reset',
          },
        })

        timeline
          .fromTo(
            '.hero-title',
            { autoAlpha: 0, y: 36 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              ease: heroRevealEase,
            },
          )
          .fromTo(
            '.hero-copy p',
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
            },
            '-=0.35',
          )
          .fromTo(
            '.hero-portrait',
            { autoAlpha: 0, scale: 1.04 },
            {
              autoAlpha: 1,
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

  return (
    <section
      className="hero-slide"
      id="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-frame" ref={heroRef}>
        <div className="portfolio-grid hero-layout">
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
          </div>
        </div>
      </div>
    </section>
  )
}
