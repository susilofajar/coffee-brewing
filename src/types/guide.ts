export interface GuideTopic {
  id: string;
  slug: string;
  title: string;
  category: 'fundamentals' | 'technique' | 'equipment';
  readTimeMin: number;
  summary: string;
  sections: {
    heading: string;
    body: string[];
    bullets?: string[];
  }[];
  relatedRecipeSlugs: string[];
}
