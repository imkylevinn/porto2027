export type Language = 'id' | 'en'

export type SectionId =
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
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
      experience: 'Pengalaman',
      education: 'Pendidikan',
      projects: 'Proyek',
      contact: 'Kontak',
      resume: 'CV/Resume',
    },
    experiencePlaceholder: 'Detail pengalaman belum diberikan.',
    educationItems: [
      {
        institution: 'SMKN 1 Kota Kediri',
        program: 'Jurusan Teknik Jaringan Komputer dan Telekomunikasi',
      },
      {
        institution: 'Politeknik Elektronika Negeri Surabaya',
        program: 'Prodi Teknologi Rekayasa Internet',
      },
    ],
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
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      contact: 'Contact',
      resume: 'Resume',
    },
    experiencePlaceholder: 'Experience details have not been provided yet.',
    educationItems: [
      {
        institution: 'SMKN 1 Kota Kediri',
        program: 'Computer Network and Telecommunications Engineering',
      },
      {
        institution: 'Politeknik Elektronika Negeri Surabaya',
        program: 'Internet Engineering Technology',
      },
    ],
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
  experiencePlaceholder: string
  sections: Record<SectionId, string>
  educationItems: { institution: string; program: string }[]
}>
