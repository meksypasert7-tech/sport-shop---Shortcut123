import type {
  Customer,
  DeleteCustomerResponse,
  GetAllCustomersResponse,
} from '@/types/customer.type';
import { api } from './api';

export const customerService = {
  getAll: async (): Promise<Customer[]> => {
    const { data } = await api.get<GetAllCustomersResponse>('/customers/all');
    if (!data.success) throw new Error('Failed to load customers');
    return data.data;
  },

  delete: async (cus_id: number): Promise<void> => {
    const { data } = await api.delete<DeleteCustomerResponse>(`/customers/${cus_id}`);
    if (!data.success) throw new Error('Failed to delete customer');
  },
};
