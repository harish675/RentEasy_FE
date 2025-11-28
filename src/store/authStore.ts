import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AuthState {
  isLoggedIn: boolean;
  token: string | null;
  hydrated: boolean;
  login: (token: string) => void;
  logout: () => void;
  setHydrated: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      token: null,
      hydrated: false,

      login: (token: string) =>
        set({
          isLoggedIn: true,
          token: token,
        }),

      logout: () =>
        set({
          isLoggedIn: false,
          token: null,
        }),

      setHydrated: () =>
        set({
          hydrated: true,
        }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        // Called when hydration is complete
        state?.setHydrated();
      },
    }
  )
);
