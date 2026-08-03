import {
  toCreateCategoryFormData,
  toUpdateCategoryFormData,
  type Category,
  type CreateCategoryInput,
  type CategoryMutationResponse,
  type DeleteCategoryResponse,
  type GetAllCategoriesResponse,
  type GetCategoryResponse,
  type UpdateCategoryInput,
} from '@/types/category.type';
import { normalizeProductImage } from '@/utils/getProductImageUrl';
import { api } from './api';

function normalizeCategory(item: Category): Category {
  return {
    ...item,
    cate_image: item.cate_image ? normalizeProductImage(item.cate_image) : undefined,
  };
}

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const { data } = await api.get<GetAllCategoriesResponse>('/categories/all');
    if (!data.success) throw new Error('Failed to load categories');
    return data.data.map(normalizeCategory);
  },

  getById: async (cate_id: number): Promise<Category> => {
    const { data } = await api.get<GetCategoryResponse>(`/categories/${cate_id}`);
    if (!data.success) throw new Error('Failed to load category');
    return normalizeCategory(data.data);
  },

  create: async (input: CreateCategoryInput): Promise<Category> => {
    const { data } = await api.post<CategoryMutationResponse>(
      '/categories/create',
      toCreateCategoryFormData(input),
    );
    if (!data.success) throw new Error('Failed to create category');
    return normalizeCategory(data.data);
  },

  update: async (input: UpdateCategoryInput): Promise<Category> => {
    const { data } = await api.put<CategoryMutationResponse>(
      `/categories/${input.cate_id}`,
      toUpdateCategoryFormData(input),
    );
    if (!data.success) throw new Error('Failed to update category');
    return normalizeCategory(data.data);
  },

  delete: async (cate_id: number): Promise<void> => {
    const { data } = await api.delete<DeleteCategoryResponse>(`/categories/${cate_id}`);
    if (!data.success) throw new Error('Failed to delete category');
  },
};
