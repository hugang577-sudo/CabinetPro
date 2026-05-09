export const productCategories = [
  {
    slug: 'wooden-windows',
    titleKey: 'wooden_windows_title',
    descriptionKey: 'wooden_windows_description',
    metaTitleKey: 'meta_title_wooden_windows',
    metaDescriptionKey: 'meta_description_wooden_windows',
    image: '/assets/images/placeholders/category-wooden-windows.svg',
    products: [
      { nameKey: 'window_shop', image: '/assets/images/placeholders/product-window-shop.svg' },
      { nameKey: 'window_mall', image: '/assets/images/placeholders/product-window-mall.svg' },
      { nameKey: 'window_brand', image: '/assets/images/placeholders/product-window-brand.svg' },
      {
        nameKey: 'window_seasonal',
        image: '/assets/images/placeholders/product-window-seasonal.svg',
      },
    ],
    featureKeys: [
      'feature_solid_wood',
      'feature_tempered_glass',
      'feature_led',
      'feature_custom_size',
      'feature_paint',
      'feature_hardware',
    ],
  },
  {
    slug: 'wooden-cabinets',
    titleKey: 'wooden_cabinets_title',
    descriptionKey: 'wooden_cabinets_description',
    metaTitleKey: 'meta_title_wooden_cabinets',
    metaDescriptionKey: 'meta_description_wooden_cabinets',
    image: '/assets/images/placeholders/category-wooden-cabinets.svg',
    products: [
      {
        nameKey: 'cabinet_display',
        image: '/assets/images/placeholders/product-cabinet-display.svg',
      },
      {
        nameKey: 'cabinet_sample',
        image: '/assets/images/placeholders/product-cabinet-sample.svg',
      },
      {
        nameKey: 'cabinet_boutique',
        image: '/assets/images/placeholders/product-cabinet-boutique.svg',
      },
      {
        nameKey: 'cabinet_island',
        image: '/assets/images/placeholders/product-cabinet-island.svg',
      },
    ],
    featureKeys: [
      'feature_solid_wood',
      'feature_tempered_glass',
      'feature_led',
      'feature_lock',
      'feature_adjustable',
      'feature_custom_size',
      'feature_paint',
      'feature_hardware',
    ],
  },
] as const;

export const specs = [
  { labelKey: 'spec_material', valueKey: 'spec_material_value' },
  { labelKey: 'spec_glass', valueKey: 'spec_glass_value' },
  { labelKey: 'spec_finish', valueKey: 'spec_finish_value' },
  { labelKey: 'spec_light', valueKey: 'spec_light_value' },
  { labelKey: 'spec_custom', valueKey: 'spec_custom_value' },
] as const;
