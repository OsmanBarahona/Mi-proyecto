export interface Item {
  id: number;
  title: string;
  category: string;
  author: string;
  isFavorite?: boolean;
  read?: boolean;
}