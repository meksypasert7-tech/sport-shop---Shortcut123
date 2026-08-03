import { lo } from '@/lib/lao';

export interface Category {
  cate_id: number;
  cate_name: string;
  cate_image?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAllCategoriesResponse {
  success: boolean;
  data: Category[];
}

export interface GetCategoryResponse {
  success: boolean;
  data: Category;
}

export interface CreateCategoryInput {
  cate_name: string;
  cate_image?: File;
}

export interface UpdateCategoryInput {
  cate_id: number;
  cate_name: string;
  cate_image?: File;
}

export type CategoryMutationResponse = GetCategoryResponse;

export interface DeleteCategoryResponse {
  success: boolean;
  message?: string;
}

export function toCreateCategoryFormData(input: CreateCategoryInput): FormData {
  const formData = new FormData();
  formData.append('cate_name', input.cate_name);
  if (input.cate_image) {
    formData.append('cate_image', input.cate_image);
  }
  return formData;
}

export function toUpdateCategoryFormData(input: UpdateCategoryInput): FormData {
  const formData = new FormData();
  formData.append('cate_name', input.cate_name);
  if (input.cate_image) {
    formData.append('cate_image', input.cate_image);
  }
  return formData;
}

export function getCategoryLabel(category: Category): string {
  return category.cate_name?.trim() || lo.common.categoryFallback;
}

export function getCategoryHref(category: Category): string | null {
  const id = category.cate_id;
  if (typeof id !== 'number' || !Number.isFinite(id) || id < 1) return null;
  return `/category/${id}`;
}
