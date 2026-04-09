import axios, { AxiosInstance } from 'axios';
import { User, PaginatedResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: `${API_BASE_URL}/api`,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Users endpoints
  async getUsers(
    page: number = 1,
    pageSize: number = 10,
    search?: string,
    role?: string,
    isActive?: boolean,
    sortBy?: string,
    sortOrder?: string
  ): Promise<PaginatedResponse<User>> {
    const params: any = {
      page,
      page_size: pageSize,
    };
    if (search) params.search = search;
    if (role) params.role = role;
    if (isActive !== undefined) params.is_active = isActive;
    if (sortBy) params.sort_by = sortBy;
    if (sortOrder) params.sort_order = sortOrder;

    const response = await this.client.get('/users', { params });
    return response.data;
  }

  async getUserById(id: number): Promise<User> {
    const response = await this.client.get(`/users/${id}`);
    return response.data;
  }

  async createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const payload = {
      username: user.username,
      full_name: user.fullName,
      role: user.role,
      is_active: Boolean(user.isActive), // Ensure it's a boolean
    };
    console.log('Creating user with payload:', payload);
    const response = await this.client.post('/users', payload);
    console.log('Created user response:', response.data);
    return response.data;
  }

  async updateUser(
    id: number,
    user: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<User> {
    const data: any = {};
    if (user.username) data.username = user.username;
    if (user.fullName) data.full_name = user.fullName;
    if (user.role) data.role = user.role;
    if (user.isActive !== undefined) data.is_active = user.isActive;

    const response = await this.client.put(`/users/${id}`, data);
    return response.data;
  }

  async deleteUser(id: number): Promise<void> {
    await this.client.delete(`/users/${id}`);
  }
}

export const apiClient = new ApiClient();
