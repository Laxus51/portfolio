export type Importance = "featured" | "standard";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export type SectionType = "full" | "split" | "grid" | "detail";

export interface ProjectSection {
  type: SectionType;
  images: ProjectImage[];
  caption?: string;
}

export interface ProjectSubsection {
  title: string;
  images: ProjectImage[];
}

export interface ProjectComposition {
  /** Grid columns out of 12 on desktop. Drives homepage rhythm — full row (12),
   *  an editorial split pair (6+6), or a compact trio (4+4+4). */
  span: 12 | 8 | 6 | 4;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  importance: Importance;
  order: number;
  composition: ProjectComposition;
  /** Optional, restrained per-project accent — never a fill, only hairline
   *  borders, small labels, and hover states. */
  accentColor?: string;
  coverImage: ProjectImage;
  overview: string;
  role?: string;
  sections: ProjectSection[];
  subsections?: ProjectSubsection[];
  /** Optional — omit when the last section/subsection already ends the
   *  project strongly, rather than repeating an image that just appeared. */
  closingImage?: ProjectImage;
}
