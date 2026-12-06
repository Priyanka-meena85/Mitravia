export type PostType = "blog" | "article";
export type PostStatus = "published" | "draft";

export type Post = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string; // category slug
  type: PostType;
  coverImage?: string;
  coverAlt?: string;
  author: string;
  readingTime?: number;
  keywords: string[];
  content: string; // sanitized HTML
  status: PostStatus;
  project?: string;
  date: string; // ISO publish date
  updated: string; // ISO
};

export type PostInput = Omit<Post, "id" | "updated">;

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

export type Media = {
  id: string;
  filename: string;
  mime: string;
  size: number;
  createdAt: string;
};

export type PostFilter = { status?: PostStatus; type?: PostType; category?: string };

export interface Store {
  listPosts(filter?: PostFilter): Promise<Post[]>;
  getPostById(id: string): Promise<Post | null>;
  getPostBySlug(slug: string): Promise<Post | null>;
  createPost(input: PostInput): Promise<Post>;
  updatePost(id: string, input: PostInput): Promise<Post | null>;
  deletePost(id: string): Promise<boolean>;

  listCategories(): Promise<Category[]>;
  createCategory(input: Omit<Category, "id">): Promise<Category>;
  updateCategory(id: string, input: Omit<Category, "id">): Promise<Category | null>;
  deleteCategory(id: string): Promise<boolean>;

  listMedia(): Promise<Media[]>;
  saveMedia(meta: Omit<Media, "id" | "createdAt">, data: Buffer): Promise<Media>;
  getMedia(id: string): Promise<{ meta: Media; data: Buffer } | null>;
  deleteMedia(id: string): Promise<boolean>;
}

export class StoreError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}
