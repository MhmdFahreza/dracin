export interface Drama {
  id: string;
  title: string;
  thumbnail: string;
  episodes: number;
  isExclusive?: boolean;
  genre?: string[];
  rating?: string;
  year?: number;
  description?: string;
  badge?: string;
}

export interface FeaturedDrama extends Drama {
  backdropGradient: string;
  heroTitle: string;
  videoSrc?: string;
}

export interface DramaSectionProps {
  title: string;
  dramas: Drama[];
  showMoreHref?: string;
}
