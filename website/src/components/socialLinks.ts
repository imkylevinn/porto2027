export type SocialPlatform = 'linkedin' | 'github' | 'instagram'

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kelvin-ananda-mirden-454320307/',
    platform: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/imkylevinn/',
    platform: 'github',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/kwlpinn._/',
    platform: 'instagram',
  },
] satisfies { label: string; href: string; platform: SocialPlatform }[]

export default socialLinks
