
import React, { useState } from 'react';
import { storageService } from '../services/storageService';
import { User } from '../types';

interface LandingPageProps {
  onLogin: (user: User) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isRegistering) {
        const user = await storageService.register(username, password);
        if (user) onLogin(user);
      } else {
        const user = await storageService.login(username, password);
        if (user) onLogin(user);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred with the archives.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md parchment-texture p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-[#4a2c17] rounded-sm transform -rotate-1 relative">
        <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#8b1a1a] rounded-full flex items-center justify-center shadow-lg border-2 border-[#5c0d0d] rotate-12">
          <span className="text-[#d4af37] text-2xl font-serif">A</span>
        </div>

        <h2 className="text-4xl font-serif font-bold text-[#2d1b0e] italic text-center mb-2">
          {isRegistering ? "The Visitor's Register" : "The Librarian's Logbook"}
        </h2>
        <p className="text-[#8b5e3c] text-center italic text-sm mb-8">
          {isRegistering ? "Record your name to claim your own shelf." : "Sign your name to access your collection."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[#4a2c17] font-serif uppercase tracking-widest text-xs mb-1">Identity Name</label>
            <input 
              type="text" 
              required
              disabled={isLoading}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-transparent border-b-2 border-[#4a2c17]/30 focus:border-[#4a2c17] outline-none py-2 text-[#2d1b0e] font-serif text-lg disabled:opacity-50"
              placeholder="e.g. Master Quill"
            />
          </div>
          <div>
            <label className="block text-[#4a2c17] font-serif uppercase tracking-widest text-xs mb-1">Secret Passphrase</label>
            <input 
              type="password" 
              required
              disabled={isLoading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b-2 border-[#4a2c17]/30 focus:border-[#4a2c17] outline-none py-2 text-[#2d1b0e] font-serif text-lg disabled:opacity-50"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-[#8b1a1a] text-sm italic">{error}</p>}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#4a2c17] text-[#d4af37] py-3 rounded-sm font-serif italic font-bold text-xl hover:bg-[#5d381e] transition-colors shadow-md disabled:opacity-50 flex items-center justify-center"
          >
            {isLoading ? (
              <svg className="animate-spin h-6 w-6 text-[#d4af37]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              isRegistering ? "Register My Shelf" : "Open the Archives"
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            disabled={isLoading}
            className="text-[#8b5e3c] hover:text-[#4a2c17] underline text-sm font-serif italic disabled:opacity-50"
          >
            {isRegistering ? "I have been here before" : "I am a new visitor"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
