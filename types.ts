
export type ContentType = 'Blog' | 'Social Media' | 'Email' | 'Ad Copy';
export type ToneType = 'Professional' | 'Friendly' | 'Creative' | 'Formal';

export interface GenerationResult {
  text: string;
  // Flattened structure to match UI consumption and service mapping
  sources?: { uri: string; title: string }[];
}
