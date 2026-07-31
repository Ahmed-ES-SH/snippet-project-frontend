import { create } from "zustand";
import { AuthState } from "../types/auth-state";

export const AuthSlice = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  logout: () => set({ user: null, isAuthenticated: false }),
}));
