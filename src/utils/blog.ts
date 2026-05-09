type BlogPageKey =
  | 'post_1_title'
  | 'post_1_excerpt'
  | 'post_1_content'
  | 'post_2_title'
  | 'post_2_excerpt'
  | 'post_2_content'
  | 'post_3_title'
  | 'post_3_excerpt'
  | 'post_3_content'
  | 'post_4_title'
  | 'post_4_excerpt'
  | 'post_4_content'
  | 'post_5_title'
  | 'post_5_excerpt'
  | 'post_5_content'
  | 'post_6_title'
  | 'post_6_excerpt'
  | 'post_6_content'
  | 'category_guide'
  | 'category_trends'
  | 'category_industry'
  | 'category_maintenance';

type BlogPost = {
  slug: string;
  titleKey: BlogPageKey;
  excerptKey: BlogPageKey;
  contentKey: BlogPageKey;
  coverImage: string;
  date: string;
  categoryKey: BlogPageKey;
  readTime: number;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-display-cabinet-material',
    titleKey: 'post_1_title',
    excerptKey: 'post_1_excerpt',
    contentKey: 'post_1_content',
    coverImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    date: '2026-04-28',
    categoryKey: 'category_guide',
    readTime: 8,
  },
  {
    slug: 'display-cabinet-lighting-guide',
    titleKey: 'post_2_title',
    excerptKey: 'post_2_excerpt',
    contentKey: 'post_2_content',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
    date: '2026-04-15',
    categoryKey: 'category_guide',
    readTime: 6,
  },
  {
    slug: 'retail-display-trends-2026',
    titleKey: 'post_3_title',
    excerptKey: 'post_3_excerpt',
    contentKey: 'post_3_content',
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    date: '2026-03-20',
    categoryKey: 'category_trends',
    readTime: 10,
  },
  {
    slug: 'custom-vs-standard-cabinets',
    titleKey: 'post_4_title',
    excerptKey: 'post_4_excerpt',
    contentKey: 'post_4_content',
    coverImage: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    date: '2026-03-05',
    categoryKey: 'category_guide',
    readTime: 7,
  },
  {
    slug: 'museum-display-cabinet-requirements',
    titleKey: 'post_5_title',
    excerptKey: 'post_5_excerpt',
    contentKey: 'post_5_content',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    date: '2026-02-18',
    categoryKey: 'category_industry',
    readTime: 9,
  },
  {
    slug: 'wood-maintenance-tips',
    titleKey: 'post_6_title',
    excerptKey: 'post_6_excerpt',
    contentKey: 'post_6_content',
    coverImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
    date: '2026-02-01',
    categoryKey: 'category_maintenance',
    readTime: 5,
  },
];
