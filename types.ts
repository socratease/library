
export interface User {
  id: string;
  username: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  spineColor: string;
  goldTrim: boolean;
  coverImage: string;
  description?: string;
  lore?: string;
  year: string;
  genre: string;
}

export interface ShelfData {
  id: number;
  books: Book[];
}
