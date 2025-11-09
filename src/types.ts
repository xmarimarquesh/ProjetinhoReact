export type Item = {
  id: number;
  title: string;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type Page<T> = {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number; // current page (0-based)
  size: number;
  first: boolean;
  last: boolean;
};
