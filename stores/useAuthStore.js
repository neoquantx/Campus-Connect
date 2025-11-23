import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import { auth } from "../firebase/config";
import { loginUser, registerUser } from "../services/auth";
import { signOut } from "firebase/auth";

const DEMO_USERS = [
  {
    email: "student@demo.edu",
    password: "Password123",
    user: {
      id: "demo-student",
      name: "Demo Student",
      email: "student@demo.edu",
      role: "student",
    },
    token: "demo-student-token",
  },
  {
    email: "organizer@demo.edu",
    password: "Password123",
    user: {
      id: "demo-organizer",
      name: "Demo Organizer",
      email: "organizer@demo.edu",
      role: "organizer",
    },
    token: "demo-organizer-token",
  },
  {
    email: "admin@demo.edu",
    password: "Password123",
    user: {
      id: "demo-admin",
      name: "Demo Admin",
      email: "admin@demo.edu",
      role: "admin",
    },
    token: "demo-admin-token",
  },
];

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  loading: false,

  login: async (email, password) => {
    set({ loading: true });

    // instant demo-user login (no backend)
    const demoMatch = DEMO_USERS.find(
      (demo) =>
        demo.email.toLowerCase() === email.toLowerCase().trim() &&
        demo.password === password
    );
    if (demoMatch) {
      await SecureStore.setItemAsync("token", demoMatch.token);
      set({ user: demoMatch.user, token: demoMatch.token, loading: false });
      return true;
    }

    try {
      const res = await loginUser(email, password);

      await SecureStore.setItemAsync("token", res.token);

      set({ user: res.user, token: res.token, loading: false });

      return true;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  register: async (payload) => {
    try {
      set({ loading: true });

      const res = await registerUser(payload);

      await SecureStore.setItemAsync("token", res.token);

      set({ user: res.user, token: res.token, loading: false });

      return true;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("token");
    await signOut(auth);
    set({ user: null, token: null });
  },
}));
