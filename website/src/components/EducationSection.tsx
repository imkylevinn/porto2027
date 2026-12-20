import { translations, type Language } from '../i18n'

type EducationSectionProps = {
  language: Language
}

export default function EducationSection({ language }: EducationSectionProps) {
  const educationItems = translations[language].educationItems

  return (
    <section
      className="portfolio-section section-light"
      id="education"
      data-reveal
      aria-labelledby="education-heading"
    >
      <div className="portfolio-grid">
        <h2
          className="section-heading col-span-12 font-medium text-headline-lg-mobile text-on-paper md:text-headline-lg"
          id="education-heading"
        >
          {translations[language].sections.education}
        </h2>
        <span className="section-rule col-span-12" aria-hidden="true" />
        <ol className="education-list col-span-12">
          {educationItems.map((item, index) => (
            <li className="education-item" key={item.institution}>
              <span
                className="education-index font-mono text-label-sm text-on-paper"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="education-details">
                <h3 className="font-medium text-headline-md text-on-paper">
                  {item.institution}
                </h3>
                <p className="font-light text-body-lg text-on-paper">
                  {item.program}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
