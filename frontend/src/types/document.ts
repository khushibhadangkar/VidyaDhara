export interface SampleDoc {
  id: string;
  title: string;
  category: string;
  pages: number;
  date?: string;
  published?: string;
  fileSize: string;
  coverImage?: string;
  description: string;
  sampleQuestionsCount?: number;
  extractedConcepts?: string[];
}

export interface ThoughtItem {
  quote: string;
  author: string;
  role: string;
}
