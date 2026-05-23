export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt: string }
  | { type: 'gallery'; images: { src: string; id: string; alt: string }[] }
  | { type: 'list'; items: string[] }

export interface Post {
  id: string
  title: string
  date: string
  content: ContentBlock[]
}
