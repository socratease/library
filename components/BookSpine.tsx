
import React from 'react';
import { Book } from '../types';

interface BookSpineProps {
  book: Book;
  onClick: () => void;
}

const BookSpine: React.FC<BookSpineProps> = ({ book, onClick }) => {
  // Randomize width and height slightly for natural look
  const widthClass = "w-10 md:w-14";
  const heightClass = "h-[90%] md:h-[95%]";

  return (
    <div 
      onClick={onClick}
      className={`
        ${book.spineColor} ${widthClass} ${heightClass}
        relative cursor-pointer transition-all duration-300 transform 
        hover:-translate-y-4 hover:brightness-110 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]
        border-x-2 border-black/20 flex flex-col items-center justify-between py-6
        rounded-sm group select-none
      `}
    >
      {/* Top Gold Bands */}
      {book.goldTrim && (
        <div className="w-full flex flex-col items-center gap-1 opacity-80">
          <div className="w-full h-0.5 bg-[#d4af37]"></div>
          <div className="w-full h-1 bg-[#d4af37]"></div>
        </div>
      )}

      {/* Title (Vertical) */}
      <div className="writing-vertical flex-grow flex items-center justify-center h-full">
        <h3 className="text-[#f4e4bc] text-xs md:text-sm lg:text-base font-serif font-bold text-center tracking-wide group-hover:text-white transition-colors uppercase px-1">
          {book.title}
        </h3>
      </div>

      {/* Author/Year Bottom */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-[10px] text-[#d4af37] font-serif opacity-70 mb-1">
          {book.year}
        </span>
        {book.goldTrim && (
          <div className="w-full flex flex-col items-center gap-1 opacity-80">
            <div className="w-full h-1 bg-[#d4af37]"></div>
            <div className="w-full h-0.5 bg-[#d4af37]"></div>
          </div>
        )}
      </div>

      {/* Spine Shadows for Roundness */}
      <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/40 to-transparent"></div>
      <div className="absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-black/40 to-transparent"></div>
    </div>
  );
};

export default BookSpine;
