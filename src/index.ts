export interface GalleryImage {
  src: string
  id: string
  alt: string
}

/** What sits under the main gallery image: a strip of thumbnails or a row of dots. */
export type GalleryNav = 'thumbs' | 'dots'

export interface IsotopeImage extends GalleryImage {
  label?: string
}

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt: string; spoiler?: boolean }
  | { type: 'gallery'; images: GalleryImage[]; nav?: GalleryNav; loop?: boolean }
  | { type: 'isotope'; images: IsotopeImage[] }
  | { type: 'list'; items: string[] }
  | { type: 'video'; src: string; caption?: string }
  | { type: 'embed'; url: string }
  | { type: 'poll'; pollId: string; question: string; options: string[] }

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
  pinned?: boolean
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

export interface Recommendation {
  name: string
  url: string
  description?: string
}

export interface SiteSettings {
  seoTitle: string
  title: string
  tagline: string
  faviconPath: string
  links: SiteLink[]
  socials?: SiteLink[]
  rssEnabled?: boolean
  recommendations?: Recommendation[]
  twitchUsername?: string
  steamId?: string
  /** WoW Forever character shown in the widget, e.g. "vanesta-stormbreaker" (first name and surname). */
  wowCharacter?: string
}
