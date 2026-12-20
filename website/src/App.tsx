import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import Hero from './components/Hero'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { translations, type Language, type SectionId } from './i18n'

gsap.registerPlugin(ScrollTrigger)

const sectionIds: SectionId[] = [
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'contact',
  'resume',
]

function App() {
  const [language, setLanguage] = useState<Language>('id')
  const mainRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((section) => {
          const heading = section.querySelector('h2')
          const rule = section.querySelector('.section-rule')
          const links = gsap.utils.toArray<HTMLElement>('ul > li', section)
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              end: () =>
                `bottom top+=${document.querySelector('header')?.getBoundingClientRect().height ?? 0}px`,
              toggleActions: 'play none restart reset',
            },
          })

          if (heading) {
            timeline.fromTo(
              heading,
              { autoAlpha: 0, y: 32 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
              },
            )
          }

          if (rule) {
            timeline.fromTo(
              rule,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.55, ease: 'power2.out' },
              '-=0.42',
            )
          }

          if (links.length > 0) {
            timeline.fromTo(
              links,
              { autoAlpha: 0, y: 18 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.55,
                stagger: 0.12,
                ease: 'power2.out',
              },
              '-=0.3',
            )
          }
        })
      })
    },
    { scope: mainRef },
  )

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
      <main ref={mainRef}>
        <Hero language={language} />
        {sectionIds.map((sectionId, sectionIndex) => {
          if (sectionId === 'contact') {
            return <ContactSection key={sectionId} language={language} />
          }
          const sectionContent = (
            <div className="portfolio-grid">
              <h2
                className={`section-heading col-span-12 font-medium text-headline-lg-mobile md:text-headline-lg ${
                  sectionIndex % 2 === 0 ? 'text-on-paper' : 'text-on-ink'
                }`}
                id={`${sectionId}-heading`}
              >
                {translations[language].sections[sectionId]}
              </h2>
              <span className="section-rule col-span-12" aria-hidden="true" />
              {sectionId === 'experience' && (
                <p className="col-span-12 font-light text-body-lg">
                  {translations[language].experiencePlaceholder}
                </p>
              )}
            </div>
          )

          if (sectionId === 'education') {
            return <EducationSection key={sectionId} language={language} />
          }

          return (
            <section
              key={sectionId}
              id={sectionId}
              className={`portfolio-section ${
                sectionIndex % 2 === 0 ? 'section-light' : 'section-dark'
              }`}
              data-reveal
              aria-labelledby={`${sectionId}-heading`}
            >
              {sectionId === 'resume' ? (
                <div className="resume-section-content">
                  {sectionContent}
                  <SiteFooter language={language} />
                </div>
              ) : (
                sectionContent
              )}
            </section>
          )
        })}
      </main>
    </>
  )
}

export default App
