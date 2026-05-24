export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt: string }
  | { type: 'gallery'; images: { src: string; id: string; alt: string }[] }
  | { type: 'list'; items: string[] }
  | { type: 'video'; src: string; caption?: string }
  | { type: 'embed'; url: string }

export interface Post {
  id: string
  title: string
  date: string
  content: ContentBlock[]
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
}
