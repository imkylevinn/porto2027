import { translations, type Language } from '../i18n'

type SiteFooterProps = {
  language: Language
}

export default function SiteFooter({ language }: SiteFooterProps) {
  return (
    <footer className="site-footer" data-reveal-item>
      <p>© Kelvin Ananda Mirden</p>
      <a href="#hero">{translations[language].backToTop}</a>
    </footer>
  )
}
