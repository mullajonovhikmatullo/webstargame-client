export interface Category {
  _id: string;
  title: string;
  image: string;
  questionCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryCreateRequest {
  title?: string;
  image?: string;
}

export interface CategoryModifyRequest {
  title?: string;
  image?: string;
}
