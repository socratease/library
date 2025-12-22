
import React, { useState } from 'react';

interface ExternalArchiveFormProps {
  onConnect: (sheetId: string) => void;
  isLoading: boolean;
}

const ExternalArchiveForm: React.FC<ExternalArchiveFormProps> = ({ onConnect, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onConnect(inputValue.trim());
      setInputValue('');
    }
  };

  if (!isExpanded) {
    return (
      <button 
        onClick={() => setIsExpanded(true)}
        className="text-[#8b5e3c] hover:text-[#d4af37] text-xs font-serif uppercase tracking-widest flex items-center gap-2 transition-colors py-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826L10.242 9.242" />
        </svg>
        Connect External Scroll (Sharing Link)
      </button>
    );
  }

  return (
    <div className="bg-[#2d1b0e]/40 p-4 rounded-sm border border-[#d4af37]/20 mt-4 animate-in slide-in-from-top duration-300">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-[#d4af37] text-xs font-serif uppercase tracking-widest font-bold">External Archive Sync</h4>
        <button onClick={() => setIsExpanded(false)} className="text-[#8b5e3c] hover:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <p className="text-[10px] text-[#8b5e3c] italic leading-relaxed">
          Paste the "Anyone with the link can view" sharing link. Ensure ISBN numbers are in the first column.
        </p>
        <div className="flex items-center bg-[#1a0f0a] border border-[#d4af37]/30 rounded-sm overflow-hidden">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Paste Google Sheets link here..."
            disabled={isLoading}
            className="bg-transparent border-none text-[#f4e4bc] placeholder:text-[#8b5e3c]/40 px-3 py-1.5 w-full text-sm font-serif"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-[#4a2c17] text-[#d4af37] px-4 py-1.5 hover:bg-[#5d381e] transition-colors disabled:opacity-50 text-xs font-serif italic font-bold"
          >
            {isLoading ? "Reading..." : "Sync"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExternalArchiveForm;
