type CasesPageKey =
  | 'case_1_title'
  | 'case_1_desc'
  | 'case_1_client'
  | 'case_1_testimonial'
  | 'case_1_testimonial_author'
  | 'case_2_title'
  | 'case_2_desc'
  | 'case_2_client'
  | 'case_2_testimonial'
  | 'case_2_testimonial_author'
  | 'case_3_title'
  | 'case_3_desc'
  | 'case_3_client'
  | 'case_3_testimonial'
  | 'case_3_testimonial_author'
  | 'case_4_title'
  | 'case_4_desc'
  | 'case_4_client'
  | 'case_4_testimonial'
  | 'case_4_testimonial_author'
  | 'case_5_title'
  | 'case_5_desc'
  | 'case_5_client'
  | 'case_5_testimonial'
  | 'case_5_testimonial_author'
  | 'case_6_title'
  | 'case_6_desc'
  | 'case_6_client'
  | 'case_6_testimonial'
  | 'case_6_testimonial_author';

type CaseProject = {
  slug: string;
  titleKey: CasesPageKey;
  descKey: CasesPageKey;
  coverImage: string;
  gallery: string[];
  material: string;
  duration: string;
  area: string;
  clientKey: CasesPageKey;
  testimonialKey: CasesPageKey;
  testimonialAuthorKey: CasesPageKey;
};

export const caseProjects: CaseProject[] = [
  {
    slug: 'luxury-brand-flagship',
    titleKey: 'case_1_title',
    descKey: 'case_1_desc',
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
    ],
    material: 'solid_walnut',
    duration: '45',
    area: '320',
    clientKey: 'case_1_client',
    testimonialKey: 'case_1_testimonial',
    testimonialAuthorKey: 'case_1_testimonial_author',
  },
  {
    slug: 'mall-jewelry-section',
    titleKey: 'case_2_title',
    descKey: 'case_2_desc',
    coverImage: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    ],
    material: 'solid_cherry',
    duration: '60',
    area: '580',
    clientKey: 'case_2_client',
    testimonialKey: 'case_2_testimonial',
    testimonialAuthorKey: 'case_2_testimonial_author',
  },
  {
    slug: 'chain-brand-stores',
    titleKey: 'case_3_title',
    descKey: 'case_3_desc',
    coverImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
    ],
    material: 'plywood_oak',
    duration: '90',
    area: '2500',
    clientKey: 'case_3_client',
    testimonialKey: 'case_3_testimonial',
    testimonialAuthorKey: 'case_3_testimonial_author',
  },
  {
    slug: 'museum-exhibition',
    titleKey: 'case_4_title',
    descKey: 'case_4_desc',
    coverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80',
    ],
    material: 'solid_oak',
    duration: '35',
    area: '200',
    clientKey: 'case_4_client',
    testimonialKey: 'case_4_testimonial',
    testimonialAuthorKey: 'case_4_testimonial_author',
  },
  {
    slug: 'home-furnishing-gallery',
    titleKey: 'case_5_title',
    descKey: 'case_5_desc',
    coverImage: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80',
    ],
    material: 'solid_maple',
    duration: '50',
    area: '450',
    clientKey: 'case_5_client',
    testimonialKey: 'case_5_testimonial',
    testimonialAuthorKey: 'case_5_testimonial_author',
  },
  {
    slug: 'cosmetics-brand-counter',
    titleKey: 'case_6_title',
    descKey: 'case_6_desc',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    ],
    material: 'solid_cherry',
    duration: '25',
    area: '120',
    clientKey: 'case_6_client',
    testimonialKey: 'case_6_testimonial',
    testimonialAuthorKey: 'case_6_testimonial_author',
  },
];
