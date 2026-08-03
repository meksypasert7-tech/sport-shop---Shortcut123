import { lo } from '@/lib/lao';

export const PRODUCT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;

export const PRODUCT_COLORS = [
  { name: lo.colors.black, hex: '#000000' },
  { name: lo.colors.white, hex: '#FFFFFF' },
  { name: lo.colors.red, hex: '#DC2626' },
  { name: lo.colors.blue, hex: '#2563EB' },
  { name: lo.colors.green, hex: '#16A34A' },
  { name: lo.colors.gray, hex: '#6B7280' },
] as const;

/** Quantity units by product type */
export const PRODUCT_UNITS = {
  ball: 'ໜ່ວຍ',
  clothing: 'ຕົວ',
  shoes: 'ຄູ່',
  default: 'ຊິ້ນ',
} as const;

export type ProductUnit = (typeof PRODUCT_UNITS)[keyof typeof PRODUCT_UNITS];

const UNIT_RULES: { unit: ProductUnit; keywords: string[] }[] = [
  {
    unit: PRODUCT_UNITS.ball,
    keywords: ['ລູກບານ', 'ບານ', 'ball', 'ลูกบอล', 'ลูกบาส'],
  },
  {
    unit: PRODUCT_UNITS.clothing,
    keywords: [
      'ເສື້ອຜ້າ',
      'ເສື້ອ',
      'ຜ້າ',
      'clothing',
      'clothes',
      'shirt',
      'jersey',
      'เสื้อผ้า',
      'เสื้อ',
    ],
  },
  {
    unit: PRODUCT_UNITS.shoes,
    keywords: ['ເກີບ', 'shoes', 'shoe', 'รองเท้า', 'เกี๊บ', 'เกีบ'],
  },
];

/** Resolve display unit from category name (e.g. ລູກບານ → ໜ່ວຍ). */
export function getProductUnit(categoryName?: string | null): ProductUnit {
  const name = categoryName?.trim().toLowerCase() ?? '';
  if (!name) return PRODUCT_UNITS.default;

  for (const rule of UNIT_RULES) {
    if (rule.keywords.some((kw) => name.includes(kw.toLowerCase()))) {
      return rule.unit;
    }
  }

  return PRODUCT_UNITS.default;
}

export type ProductSize = (typeof PRODUCT_SIZES)[number];
export type ProductColorName = (typeof PRODUCT_COLORS)[number]['name'];
