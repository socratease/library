
import { Book, User } from "../types";

// The FastAPI backend is configured to run on port 8000
const API_BASE = "http://localhost:8000";

export const storageService = {
  // Authentication
  register: async (username: string, pass: string): Promise<User | null> => {
    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password: pass })
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || "Registration failed.");
      }
      return await response.json();
    } catch (error: any) {
      console.error("Storage Error:", error);
      if (error.message.includes('Failed to fetch')) {
        throw new Error("The Great Archives are unreachable. Please ensure the backend server is running on port 8000.");
      }
      throw error;
    }
  },

  login: async (username: string, pass: string): Promise<User | null> => {
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password: pass })
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || "Login failed.");
      }
      return await response.json();
    } catch (error: any) {
      console.error("Storage Error:", error);
      if (error.message.includes('Failed to fetch')) {
        throw new Error("The archives are currently closed (Server Offline). Please check the backend connection.");
      }
      throw error;
    }
  },

  // Collections
  saveCollection: async (userId: string, books: Book[]) => {
    try {
      const response = await fetch(`${API_BASE}/collection/${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(books)
      });
      if (!response.ok) throw new Error("Could not preserve archives.");
      return await response.json();
    } catch (error) {
      console.error("Storage Error:", error);
      throw error;
    }
  },

  getCollection: async (userId: string): Promise<Book[]> => {
    try {
      const response = await fetch(`${API_BASE}/collection/${userId}`);
      if (!response.ok) throw new Error("Could not retrieve collection.");
      return await response.json();
    } catch (error) {
      console.error("Storage Error:", error);
      return [];
    }
  }
};
