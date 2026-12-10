import { useState } from 'react'
import { translations, type Language, type SectionId } from '../i18n'

const navigationIds: SectionId[] = [
  'about',
  'skills',
  'education',
  'projects',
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
  const content = translations[language]

  return (
    <header className="relative z-10">
      <nav
        className="portfolio-grid relative items-center py-md"
        aria-label={content.navigationLabel}
      >
        <div className="col-span-12 flex justify-end gap-sm lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
          <button
            className="min-h-[44px] min-w-[44px] rounded-pill border border-line px-md text-label-md text-on-ink transition-colors duration-200 hover:bg-surface"
            type="button"
            aria-label={content.languageButtonLabel}
            onClick={onLanguageChange}
          >
            {content.languageButton}
          </button>
          <button
            className="min-h-[44px] rounded-pill border border-line px-md text-label-md text-on-ink transition-colors duration-200 hover:bg-surface lg:hidden"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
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
                className="flex min-h-[44px] items-center rounded-pill px-md text-label-md text-mist transition-colors duration-200 hover:text-on-ink"
                href={`#${sectionId}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {content.sections[sectionId]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
