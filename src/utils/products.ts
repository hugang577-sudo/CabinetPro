export const productCategories = [
  {
    slug: 'wooden-windows',
    titleKey: 'wooden_windows_title',
    descriptionKey: 'wooden_windows_description',
    metaTitleKey: 'meta_title_wooden_windows',
    metaDescriptionKey: 'meta_description_wooden_windows',
    products: [
      { nameKey: 'window_shop' },
      { nameKey: 'window_mall' },
      { nameKey: 'window_brand' },
      { nameKey: 'window_seasonal' },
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
    products: [
      { nameKey: 'cabinet_display' },
      { nameKey: 'cabinet_sample' },
      { nameKey: 'cabinet_boutique' },
      { nameKey: 'cabinet_island' },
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
