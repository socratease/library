
import React, { useState, useCallback, useEffect } from 'react';
import { Book, User } from './types';
import Bookshelf from './components/Bookshelf';
import BookDetailView from './components/BookDetailView';
import AddBookForm from './components/AddBookForm';
import LandingPage from './components/LandingPage';
import ExternalArchiveForm from './components/ExternalArchiveForm';
import { fetchBookByISBN } from './services/libraryService';
import { storageService } from './services/storageService';
import { fetchISBNsFromSheet } from './services/googleSheetsService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Check for existing session
  useEffect(() => {
    const init = async () => {
      const savedUser = localStorage.getItem('athenaeum_current_user');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        const userBooks = await storageService.getCollection(parsedUser.id);
        setBooks(userBooks);
      }
      setIsReady(true);
    };
    init();
  }, []);

  const handleLogin = async (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('athenaeum_current_user', JSON.stringify(newUser));
    const userBooks = await storageService.getCollection(newUser.id);
    setBooks(userBooks);
  };

  const handleLogout = () => {
    setUser(null);
    setBooks([]);
    localStorage.removeItem('athenaeum_current_user');
  };

  const handleBookClick = useCallback((book: Book) => {
    setSelectedBook(book);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedBook(null);
  }, []);

  const handleAddBook = async (isbn: string) => {
    if (!user) return;
    setIsAdding(true);
    setError(null);
    try {
      const newBook = await fetchBookByISBN(isbn);
      if (newBook) {
        if (books.find(b => b.id === newBook.id)) {
          setError("This volume already graces your collection.");
        } else {
          const updatedBooks = [...books, newBook];
          setBooks(updatedBooks);
          await storageService.saveCollection(user.id, updatedBooks);
        }
      } else {
        setError("The Great Archives have no record of this ISBN.");
      }
    } catch (err) {
      setError("A magical disturbance prevented us from reaching the archives.");
    } finally {
      setIsAdding(false);
    }
  };

  const handleSyncSheet = async (sheetId: string) => {
    if (!user) return;
    setIsAdding(true);
    setError(null);
    try {
      const isbns = await fetchISBNsFromSheet(sheetId);
      if (isbns.length === 0) {
        setError("The scroll appears to be empty or undecipherable.");
        setIsAdding(false);
        return;
      }

      const newBooks: Book[] = [];
      const existingIds = new Set(books.map(b => b.id));

      for (const isbn of isbns) {
        if (!existingIds.has(isbn)) {
          const book = await fetchBookByISBN(isbn);
          if (book) {
            newBooks.push(book);
            existingIds.add(isbn);
          }
        }
      }

      if (newBooks.length > 0) {
        const updatedBooks = [...books, ...newBooks];
        setBooks(updatedBooks);
        await storageService.saveCollection(user.id, updatedBooks);
      } else {
        setError("All records in this scroll are already present on your shelves.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to synchronize with the external scroll.");
    } finally {
      setIsAdding(false);
    }
  };

  if (!isReady) return null;
  if (!user) return <LandingPage onLogin={handleLogin} />;

  const shelves = [];
  for (let i = 0; i < books.length; i += 5) {
    shelves.push(books.slice(i, i + 5));
  }

  return (
    <div className="min-h-screen py-8 md:py-16 flex flex-col items-center">
      <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-20">
        <div className="flex items-center gap-4">
          <span className="text-[#d4af37] font-serif italic text-sm opacity-80">
            Welcome, {user.username}
          </span>
          <button 
            onClick={handleLogout}
            className="text-[#8b5e3c] hover:text-[#f4e4bc] text-xs font-serif uppercase tracking-widest border border-[#8b5e3c]/30 px-3 py-1 rounded-sm hover:border-[#f4e4bc]/50 transition-all"
          >
            Depart
          </button>
        </div>
      </div>

      <header className="mb-12 text-center px-4 w-full">
        <h1 className="text-5xl md:text-7xl font-bold text-[#d4af37] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-serif italic mb-6" 
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          The Enchanted Athenaeum
        </h1>
        <div className="max-w-xl mx-auto">
           <AddBookForm onAdd={handleAddBook} isLoading={isAdding} />
           <ExternalArchiveForm onConnect={handleSyncSheet} isLoading={isAdding} />
           {error && <p className="text-red-400 mt-3 text-sm italic bg-red-900/20 py-1 px-4 rounded-full inline-block">{error}</p>}
        </div>
      </header>

      <div className="w-full max-w-6xl space-y-24 px-4 pb-20">
        {shelves.length > 0 ? (
          shelves.map((shelfBooks, idx) => (
            <Bookshelf 
              key={idx}
              books={shelfBooks} 
              onBookClick={handleBookClick} 
              shelfIndex={idx + 1} 
            />
          ))
        ) : (
          <div className="text-center py-32">
            <div className="text-[#8b5e3c] italic text-2xl mb-4 opacity-50">
              Your collection awaits its first occupant...
            </div>
            <div className="w-16 h-[1px] bg-[#8b5e3c]/30 mx-auto"></div>
          </div>
        )}
      </div>

      <footer className="mt-auto text-[#8b5e3c] text-[10px] tracking-[0.3em] uppercase opacity-40 py-12">
        Member of the International Archive Network &bull; Est. 1892
      </footer>

      {selectedBook && (
        <BookDetailView 
          book={selectedBook} 
          onClose={handleClose} 
        />
      )}
    </div>
  );
};

export default App;
