import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Game {
  id: number;
  code: string;
  name: string;
  active: boolean;
  [key: string]: any;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  active: boolean;
  [key: string]: any;
}

interface Subcategory {
  id: number;
  name: string;
  slug: string;
  active: boolean;
  categoryId: number;
  [key: string]: any;
}

interface GameSession {
  id: number;
  userId: number;
  planId: number;
  subcategoryId: number | null;
  spinsTotal: number;
  spinsRemaining: number;
  status: string;
  [key: string]: any;
}

interface GameStore {
  selectedGame: Game | null;
  selectedCategory: Category | null;
  selectedSubcategory: Subcategory | null;
  activeSession: GameSession | null;

  selectGame: (game: Game) => void;
  selectCategory: (category: Category) => void;
  selectSubcategory: (subcategory: Subcategory) => void;
  setActiveSession: (session: GameSession | null) => void;

  deselectGame: () => void;
  deselectCategory: () => void;
  deselectSubcategory: () => void;

  clearAll: () => void;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      selectedGame: null,
      selectedCategory: null,
      selectedSubcategory: null,
      activeSession: null,

      selectGame: (game) =>
        set({ selectedGame: game, selectedCategory: null, selectedSubcategory: null, activeSession: null }),

      selectCategory: (category) =>
        set({ selectedCategory: category, selectedSubcategory: null, activeSession: null }),

      selectSubcategory: (subcategory) =>
        set({ selectedSubcategory: subcategory, activeSession: null }),

      setActiveSession: (session) =>
        set({ activeSession: session }),

      deselectGame: () =>
        set({ selectedGame: null, selectedCategory: null, selectedSubcategory: null, activeSession: null }),

      deselectCategory: () =>
        set({ selectedCategory: null, selectedSubcategory: null, activeSession: null }),

      deselectSubcategory: () =>
        set({ selectedSubcategory: null, activeSession: null }),

      clearAll: () =>
        set({ selectedGame: null, selectedCategory: null, selectedSubcategory: null, activeSession: null }),
    }),
    {
      name: "game-session-store",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
