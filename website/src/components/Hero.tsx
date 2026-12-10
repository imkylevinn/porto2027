import { translations, type Language } from '../i18n'

type HeroProps = {
  language: Language
}

export default function Hero({ language }: HeroProps) {
  return (
    <section className="hero-frame" id="hero" aria-labelledby="hero-title">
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
    </section>
  )
}
