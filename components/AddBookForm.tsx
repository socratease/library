
import React, { useState } from 'react';

interface AddBookFormProps {
  onAdd: (isbn: string) => void;
  isLoading: boolean;
}

const AddBookForm: React.FC<AddBookFormProps> = ({ onAdd, isLoading }) => {
  const [isbn, setIsbn] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isbn.trim()) {
      onAdd(isbn.trim());
      setIsbn('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group max-w-sm mx-auto">
      <div className="flex items-center bg-[#2d1b0e] border-2 border-[#d4af37]/40 rounded-sm overflow-hidden gold-glow transition-all duration-300 focus-within:border-[#d4af37] focus-within:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
        <input
          type="text"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
          placeholder="Enter ISBN (e.g. 0747532699)"
          disabled={isLoading}
          className="bg-transparent border-none text-[#f4e4bc] placeholder:text-[#8b5e3c]/60 px-4 py-2 w-full focus:ring-0 font-serif"
        />
        <button
          type="submit"
          disabled={isLoading || !isbn.trim()}
          className="bg-[#4a2c17] text-[#d4af37] px-4 py-2 border-l-2 border-[#d4af37]/20 hover:bg-[#5d381e] transition-colors disabled:opacity-50"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <span className="font-serif italic font-bold">Summon</span>
          )}
        </button>
      </div>
      <p className="text-[10px] text-[#8b5e3c] mt-2 tracking-widest uppercase opacity-60">
        Consult the archives by ISBN
      </p>
    </form>
  );
};

export default AddBookForm;
