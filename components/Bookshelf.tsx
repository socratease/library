
import React from 'react';
import { Book } from '../types';
import BookSpine from './BookSpine';

interface BookshelfProps {
  books: Book[];
  onBookClick: (book: Book) => void;
  shelfIndex: number;
}

const Bookshelf: React.FC<BookshelfProps> = ({ books, onBookClick, shelfIndex }) => {
  return (
    <div className="relative group">
      {/* Books Row */}
      <div className="flex items-end justify-center px-4 h-64 md:h-80 pb-2 relative z-10 space-x-0.5 md:space-x-1">
        {books.map((book) => (
          <BookSpine 
            key={book.id} 
            book={book} 
            onClick={() => onBookClick(book)} 
          />
        ))}
      </div>

      {/* Wooden Shelf Base */}
      <div className="relative h-12 w-full">
        {/* Front ledge */}
        <div className="absolute inset-0 bg-[#2d1b0e] border-t-4 border-[#4a2c17] rounded-sm shadow-2xl"></div>
        {/* Ledge top highlights */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#d4af37] opacity-20"></div>
        {/* Depth effect shadow */}
        <div className="absolute -bottom-8 left-4 right-4 h-8 bg-black opacity-40 blur-lg rounded-full"></div>
      </div>
      
      {/* Shelf Labels */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#1a0f0a] border border-[#d4af37] rounded-full text-[#d4af37] text-xs font-serif uppercase tracking-widest shadow-lg">
        Section {shelfIndex}
      </div>
    </div>
  );
};

export default Bookshelf;
