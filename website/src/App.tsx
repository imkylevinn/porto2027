import { useEffect, useState } from 'react'
import ContactSection from './components/ContactSection'
import Hero from './components/Hero'
import SiteHeader from './components/SiteHeader'
import { translations, type Language, type SectionId } from './i18n'

const sectionIds: SectionId[] = [
  'about',
  'skills',
  'education',
  'projects',
  'contact',
  'resume',
]

function App() {
  const [language, setLanguage] = useState<Language>('id')

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <>
      <SiteHeader
        language={language}
        onLanguageChange={() =>
          setLanguage((currentLanguage) =>
            currentLanguage === 'id' ? 'en' : 'id',
          )
        }
      />
      <main>
        <Hero language={language} />
        {sectionIds.map((sectionId) =>
          sectionId === 'contact' ? (
            <ContactSection key={sectionId} language={language} />
          ) : (
            <section
              key={sectionId}
              id={sectionId}
              className="portfolio-grid scroll-mt-lg py-3xl"
              aria-labelledby={`${sectionId}-heading`}
            >
              <h2
                className="col-span-12 font-medium text-headline-lg-mobile text-on-ink md:text-headline-lg"
                id={`${sectionId}-heading`}
              >
                {translations[language].sections[sectionId]}
              </h2>
            </section>
          ),
        )}
      </main>
    </>
  )
}

export default App
