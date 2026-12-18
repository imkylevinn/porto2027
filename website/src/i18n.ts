export type Language = 'id' | 'en'

export type SectionId =
  | 'about'
  | 'skills'
  | 'education'
  | 'projects'
  | 'contact'
  | 'resume'

export const translations = {
  id: {
    navigationLabel: 'Navigasi utama',
    menuOpen: 'Buka menu',
    menuClose: 'Tutup menu',
    languageButton: 'EN',
    languageButtonLabel: 'Ganti bahasa ke Bahasa Inggris',
    backToTop: 'Kembali ke atas',
    heroTitle: 'Mahasiswa Teknologi Rekayasa Internet',
    portraitPlaceholder: 'Foto profil belum tersedia',
    sections: {
      about: 'Tentang Saya',
      skills: 'Keahlian',
      education: 'Pendidikan',
      projects: 'Proyek',
      contact: 'Kontak',
      resume: 'CV/Resume',
    },
  },
  en: {
    navigationLabel: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageButton: 'ID',
    languageButtonLabel: 'Change language to Indonesian',
    backToTop: 'Back to top',
    heroTitle: 'Undergraduate on Internet Engineering Technology',
    portraitPlaceholder: 'Profile photo is not available yet',
    sections: {
      about: 'About Me',
      skills: 'Skills',
      education: 'Education',
      projects: 'Projects',
      contact: 'Contact',
      resume: 'Resume',
    },
  },
} satisfies Record<Language, {
  navigationLabel: string
  menuOpen: string
  menuClose: string
  languageButton: string
  languageButtonLabel: string
  backToTop: string
  heroTitle: string
  portraitPlaceholder: string
  sections: Record<SectionId, string>
}>
