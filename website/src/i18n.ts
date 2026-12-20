export type Language = 'id' | 'en'

export type SectionId =
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'contact'

export const translations = {
  id: {
    navigationLabel: 'Navigasi utama',
    menuOpen: 'Buka menu',
    menuClose: 'Tutup menu',
    languageButton: 'EN',
    languageButtonLabel: 'Ganti bahasa ke Bahasa Inggris',
    backToTop: 'Kembali ke atas',
    socialLinksLabel: 'Tautan media sosial',
    downloadResume: 'Unduh CV',
    resumeUnavailable: 'Berkas CV belum tersedia.',
    heroTitle: 'Mahasiswa Teknologi Rekayasa Internet',
    portraitPlaceholder: 'Foto profil belum tersedia',
    heroProfileText:
      'Saya mahasiswa Program Studi Teknologi Rekayasa Internet di Politeknik Elektronika Negeri Surabaya. Saya memiliki minat pada pengembangan web, rekayasa jaringan, dan keamanan siber, serta tertarik memahami bagaimana layanan digital dibangun, saling terhubung, dan dijaga keamanannya.',
    sections: {
      skills: 'Keahlian',
      experience: 'Pengalaman',
      education: 'Pendidikan',
      projects: 'Proyek',
      contact: 'Kontak',
    },
    experiencePlaceholder: 'Detail pengalaman belum diberikan.',
    contactForm: {
      name: 'Nama',
      email: 'Email untuk balasan',
      subject: 'Subjek',
      message: 'Pesan',
      send: 'Kirim pesan',
      unavailable: 'Pengiriman pesan belum diaktifkan.',
      socialLinksHeading: 'Terhubung juga melalui',
    },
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
    socialLinksLabel: 'Social media links',
    downloadResume: 'Download CV',
    resumeUnavailable: 'The CV file is not available yet.',
    heroTitle: 'Undergraduate on Internet Engineering Technology',
    portraitPlaceholder: 'Profile photo is not available yet',
    heroProfileText:
      'I am an Internet Engineering Technology student at Politeknik Elektronika Negeri Surabaya. My interests include web development, network engineering, and cybersecurity, and I am curious about how digital services are built, connected, and secured.',
    sections: {
      skills: 'Skills',
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      contact: 'Contact',
    },
    experiencePlaceholder: 'Experience details have not been provided yet.',
    contactForm: {
      name: 'Name',
      email: 'Email for reply',
      subject: 'Subject',
      message: 'Message',
      send: 'Send message',
      unavailable: 'Message sending is not enabled yet.',
      socialLinksHeading: 'Also connect with me on',
    },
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
  socialLinksLabel: string
  downloadResume: string
  resumeUnavailable: string
  heroTitle: string
  portraitPlaceholder: string
  heroProfileText: string
  experiencePlaceholder: string
  contactForm: {
    name: string
    email: string
    subject: string
    message: string
    send: string
    unavailable: string
    socialLinksHeading: string
  }
  sections: Record<SectionId, string>
  educationItems: { institution: string; program: string }[]
}>
