
import React from 'react';
import { Book } from '../types';

interface BookDetailViewProps {
  book: Book;
  onClose: () => void;
}

const BookDetailView: React.FC<BookDetailViewProps> = ({ book, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl bg-[#1a0f0a] border-4 border-[#d4af37]/60 rounded-sm shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-[#f4e4bc] hover:text-[#d4af37] transition-colors p-2 bg-black/20 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left Side: Book Cover */}
        <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center bg-[#0a0604]">
          <div className="relative group shadow-[0_30px_60px_-12px_rgba(0,0,0,0.8)]">
            <img 
              src={book.coverImage} 
              alt={book.title} 
              className="w-full max-w-[320px] aspect-[2/3] object-cover rounded-sm border border-[#d4af37]/20"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.placeholders.dev/?width=400&height=600&text=No+Cover+Found&bgColor=%232d1b0e&textColor=%23d4af37";
              }}
            />
            {/* Texture overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/5 pointer-events-none"></div>
          </div>
        </div>

        {/* Right Side: Information */}
        <div className="w-full md:w-1/2 parchment-texture p-8 md:p-12 overflow-y-auto border-t-4 md:border-t-0 md:border-l-4 border-[#d4af37]/20">
          <div className="flex flex-col h-full">
            <div className="mb-8">
              <span className="text-[#8b5e3c] font-serif uppercase tracking-[0.2em] text-xs mb-3 block border-b border-[#8b5e3c]/20 pb-2">
                {book.genre} &bull; {book.year}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2d1b0e] font-serif italic leading-tight mb-2">
                {book.title}
              </h2>
              <p className="text-[#5c3c21] text-xl font-serif">
                by {book.author}
              </p>
            </div>

            <div className="space-y-6">
              <div className="prose prose-stone max-w-none">
                <p className="text-[#3d2b1f] text-lg leading-relaxed first-letter:text-6xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-[#8b5e3c] first-letter:font-serif">
                  {book.description || "No records exist for this volume's contents in the current index."}
                </p>
              </div>
            </div>

            {/* Decoration at bottom */}
            <div className="mt-auto pt-12 flex items-center justify-between opacity-40">
              <div className="text-[10px] text-[#8b5e3c] font-serif uppercase tracking-widest">
                ID: {book.id}
              </div>
              <div className="w-12 h-[1px] bg-[#8b5e3c]"></div>
              <div className="w-8 h-8 text-[#8b5e3c]">
                <svg viewBox="0 0 24 24" fill="currentColor">
                   <path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailView;
