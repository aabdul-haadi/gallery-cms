export type View = 'signin' | 'home' | 'create' | 'detail' | 'settings' | 'insights';

export interface ContentItem {
  id: string;
  title: string;
  platform: 'Facebook' | 'Instagram' | 'YouTube' | 'TikTok';
  type: 'image' | 'video';
  thumbnail: string;
  date: string;
  stats: string;
  caption?: string;
  fullImage?: string;
}

export const MOCK_CONTENT: ContentItem[] = [
  {
    id: '1',
    title: 'Top 5 mechanical keyboards for your minimalist desk setup in 2024...',
    platform: 'Instagram',
    type: 'video',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7A3-Gja3-xl-rjTS1aIPo-mu5f1zCxL5tvGAomWQfy8QWwTbtS-G4XpX0-XO9lfHY4QFnPAp4F4hFpDySxONlOX2tfus5_-v5Ys-a4AkODwiCeR5SI8ZU-9Cu_IrpkAab3L-8UsNfXmOWyHURggJn8jWECA0p4jryAmkGeixLtSnWhYqJOe3Gk7dDkTPZCDLq-P5F-UftnkdZ0QzCxJObx4tjneYSCYDvcxzEL_QwrkFZSGBWnMQWY9x84awUaBqhXTHeSzDVLJQq',
    date: 'Oct 24',
    stats: '14.2k Views',
    caption: 'Synchronicity in Motion: A Study of Digital Fluidity and Light.',
    fullImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxLNc69ZinAb4HH1tnAXCHDLEv-DBe09yVTNHftYfDIBgfxI4vt16rVlNvPHNivYGevfKisa7oF28r_I5fyTPo-J2cu0D60Djlv0Ha0rreyuzPeiww9SZZk1tUfly6oBdIWrmGzKuI_q8KpOkCZuGOwk2ko0GlrkzRLjZg_CHsYohD8aUoIbj-QOCO6ADRSJqEC9BSe4tJSN7EUiNuqbauDxYgitSH9Xt700kNEqbAyR4CYzHMhQrWmfYPuX27VCdZaKjYpiAJhKIs'
  },
  {
    id: '2',
    title: 'Why we decided to move our entire workflow to a local-first system...',
    platform: 'Facebook',
    type: 'image',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBa2mLOZosW09wnwIJMJs33efDg_lr6xQxsAKiEzf9Br2NOaYHAym0XJgKGIIieW7b-dVTKl7FLD0mwJsK-J57TjNTjTAoyK0cmlSSvp3h0X9S3lDfTPAAvw61Y2oqB_lN7V2zjGIyPlM-f-jsDgli45TN2GItMY1YrdG-r2l_AQyZL4mjAO7WRAikO5Rzb_viahRdCIKlTXgYd2wW6Zx8Td8BAk2FTvaMGQDRhEk-LMo9ws4Rb4wPCUUyXmrhG5Mu7iuNyxf2YYDXc',
    date: 'Oct 21',
    stats: '3.1k Shares'
  },
  {
    id: '3',
    title: 'Growth Report Q3',
    platform: 'YouTube',
    type: 'video',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBetcFK8552CFcpM6BWuVjG7WPyR_Bjj0MJ2AaB1drWNLglVN-cNSRtoy20kBOgsBgF0cBL8prlhEH8UH741qo4WjuDqnhDUH1nvBV50f9XB8aYnY8od_6akrO3EQhRtgpxd7_2PVKrmykhXlbW190tNOUaue6s7TRe7VCluKuSU_Nhi7b9KPk18gJZhpEhJsm3m7Df-Q9bbcWh78cIrM5j1IumQdnMobOlBibIweDUe_mvfUq7PBlCfxm5iTD6qrwFDddOeLZdnEBp',
    date: 'Oct 15',
    stats: 'Detailed analysis of user retention...'
  },
  {
    id: '4',
    title: 'Morning Routine: 5 AM Club',
    platform: 'TikTok',
    type: 'video',
    thumbnail: 'https://picsum.photos/seed/morning/800/600',
    date: 'Oct 10',
    stats: '850k Likes'
  },
  {
    id: '5',
    title: 'New Studio Setup Tour',
    platform: 'YouTube',
    type: 'video',
    thumbnail: 'https://picsum.photos/seed/studio/800/600',
    date: 'Oct 08',
    stats: '45k Views'
  },
  {
    id: '6',
    title: 'Minimalist Workspace Essentials',
    platform: 'Instagram',
    type: 'image',
    thumbnail: 'https://picsum.photos/seed/workspace/800/600',
    date: 'Oct 05',
    stats: '12k Likes'
  }
];
