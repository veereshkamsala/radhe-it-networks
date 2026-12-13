export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'youtube';
  label: string;
  url: string;
}

export const SOCIAL_CONFIG = {
  instagram: 'https://www.instagram.com/radhe_it_networks',
  facebook: 'https://www.facebook.com/share/1A7ZKWT4wW/',
  // Configure official YouTube channel URL here once available
  youtube: '',
} as const;

export function getActiveSocialLinks(): SocialLinkItem[] {
  const candidates: SocialLinkItem[] = [
    { id: 'instagram', label: 'Instagram', url: SOCIAL_CONFIG.instagram },
    { id: 'facebook', label: 'Facebook', url: SOCIAL_CONFIG.facebook },
    { id: 'youtube', label: 'YouTube', url: SOCIAL_CONFIG.youtube },
  ];
  return candidates.filter((item) => item.url.trim().length > 0);
}
