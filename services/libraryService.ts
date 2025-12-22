
import { Book } from "../types";

export const fetchBookByISBN = async (isbn: string): Promise<Book | null> => {
  try {
    const cleanIsbn = isbn.replace(/[-\s]/g, '');
    const response = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${cleanIsbn}&format=json&jscmd=data`);
    const data = await response.json();
    
    const bookKey = `ISBN:${cleanIsbn}`;
    const bookData = data[bookKey];

    if (!bookData) return null;

    // Map Open Library data to our Book interface
    const colors = [
      'bg-emerald-900', 'bg-red-950', 'bg-indigo-950', 
      'bg-stone-800', 'bg-amber-800', 'bg-cyan-950', 
      'bg-orange-950', 'bg-blue-900'
    ];
    
    return {
      id: cleanIsbn,
      title: bookData.title || "Unknown Title",
      author: bookData.authors ? bookData.authors[0].name : "Unknown Author",
      spineColor: colors[Math.floor(Math.random() * colors.length)],
      goldTrim: Math.random() > 0.4,
      coverImage: bookData.cover ? bookData.cover.large : `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-L.jpg`,
      description: bookData.notes || `A remarkable volume published in ${bookData.publish_date || 'times past'}.`,
      year: bookData.publish_date ? bookData.publish_date.split(' ').pop() : "N/A",
      genre: bookData.subjects ? bookData.subjects[0].name : "Literature"
    };
  } catch (error) {
    console.error("Error fetching book from Open Library:", error);
    return null;
  }
};
