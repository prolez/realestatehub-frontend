export interface ArticleDTO {
  id: number;
  title: string;
  title_slug: string;
  category: CategoryDTO;
  image: string;
  preview: string;
  body: string;
  date_created: Date;
}

export interface CategoryDTO {
  name: string;
  name_slug: string;
  articles: ArticleDTO[]
}
