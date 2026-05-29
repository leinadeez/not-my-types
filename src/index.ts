export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt: string; spoiler?: boolean }
  | { type: 'gallery'; images: { src: string; id: string; alt: string }[] }
  | { type: 'list'; items: string[] }
  | { type: 'video'; src: string; caption?: string }
  | { type: 'embed'; url: string }

export interface Tag {
  id: string
  name: string
  slug: string
}

export interface Reactions {
  happy: number
  sad: number
  angry: number
  laughing: number
}

export interface Post {
  id: string
  title: string
  date: string
  content: ContentBlock[]
  tags?: Tag[]
  published?: boolean
  publishAt?: string
  unpublishAt?: string
  reactions?: Reactions
}

export interface Page {
  slug: string
  title: string
  content: ContentBlock[]
  published: boolean
  navOrder?: number
}

export interface SiteLink {
  label: string
  url: string
  lang: string
}

export interface SiteSettings {
  seoTitle: string
  title: string
  tagline: string
  faviconPath: string
  links: SiteLink[]
  socials?: SiteLink[]
  rssEnabled?: boolean
}
