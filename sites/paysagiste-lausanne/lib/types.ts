/** Types de contenu partagés par les composants et les fichiers de contenu (aucune donnée ici). */
export type Seo = { title: string; description: string };
export type Img = { src: string; alt: string };
export type Faq = { question: string; answer: string };
export type Step = { title: string; text: string };
export type TextSection = { title: string; paragraphs: string[]; list?: string[] };
export type GalleryItem = Img & { caption?: string; wide?: boolean };
