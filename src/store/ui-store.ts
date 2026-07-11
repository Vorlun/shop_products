import { create } from "zustand";

interface Toast {
  id: string;
  message: string;
}

interface UIState {
  isAuthModalOpen: boolean;
  authModalMode: "login" | "register";
  authModalMessage: string | null;
  openAuthModal: (message?: string) => void;
  closeAuthModal: () => void;
  setAuthModalMode: (mode: "login" | "register") => void;
  toasts: Toast[];
  addToast: (message: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isAuthModalOpen: false,
  authModalMode: "login",
  authModalMessage: null,
  openAuthModal: (message) => set({ isAuthModalOpen: true, authModalMessage: message ?? null }),
  closeAuthModal: () => set({ isAuthModalOpen: false, authModalMessage: null }),
  setAuthModalMode: (mode) => set({ authModalMode: mode }),
  toasts: [],
  addToast: (message) => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { id, message }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 2200);
  },
}));
