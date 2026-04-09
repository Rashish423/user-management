export interface User {
  id: number;
  username: string;
  fullName: string;
  role: 'admin' | 'editor' | 'coordinator' | 'nurse' | 'user';
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiError {
  message: string;
  code?: string;
  statusCode?: number;
}
