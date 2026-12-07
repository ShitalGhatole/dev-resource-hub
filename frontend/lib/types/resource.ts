export interface Tag {
  id: number;
  name: string;
}

export interface Resource {
  id: number;
  title: string;
  url: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  userId: number;
  user: {
    id: number;
    name: string | null;
  };
  tags: Tag[];
}

export interface ResourceInput {
  title: string;
  url: string;
  description?: string;
  tags?: string[];
}