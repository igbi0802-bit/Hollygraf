import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { DealerProfile } from '@/types/catalog';

type RegisteredDealer = DealerProfile & {
  passwordHash: string;
};

type AuthState = {
  dealer: DealerProfile | null;
  register: (input: {
    companyName: string;
    contactName: string;
    phone: string;
    email: string;
    city: string;
    password: string;
  }) => Promise<{ ok: true } | { ok: false; error: string }>;
  login: (email: string, password: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;
};

const registryKey = 'hollygraf-dealers';

async function readRegistry(): Promise<RegisteredDealer[]> {
  const raw = await AsyncStorage.getItem(registryKey);
  return raw ? (JSON.parse(raw) as RegisteredDealer[]) : [];
}

async function writeRegistry(dealers: RegisteredDealer[]) {
  await AsyncStorage.setItem(registryKey, JSON.stringify(dealers));
}

function hashPassword(password: string): string {
  return `hg:${password}`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      dealer: null,
      register: async (input) => {
        const dealers = await readRegistry();
        const exists = dealers.some(
          (dealer) => dealer.email.toLowerCase() === input.email.toLowerCase(),
        );
        if (exists) {
          return { ok: false, error: 'email_exists' };
        }

        const profile: DealerProfile = {
          id: `dealer_${Date.now()}`,
          companyName: input.companyName.trim(),
          contactName: input.contactName.trim(),
          phone: input.phone.trim(),
          email: input.email.trim().toLowerCase(),
          city: input.city.trim(),
          createdAt: new Date().toISOString(),
        };

        await writeRegistry([
          ...dealers,
          { ...profile, passwordHash: hashPassword(input.password) },
        ]);
        set({ dealer: profile });
        return { ok: true };
      },
      login: async (email, password) => {
        const dealers = await readRegistry();
        const dealer = dealers.find(
          (entry) => entry.email.toLowerCase() === email.trim().toLowerCase(),
        );

        if (!dealer || dealer.passwordHash !== hashPassword(password)) {
          return { ok: false, error: 'invalid_credentials' };
        }

        const { passwordHash: _, ...profile } = dealer;
        set({ dealer: profile });
        return { ok: true };
      },
      logout: () => set({ dealer: null }),
    }),
    {
      name: 'hollygraf-auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ dealer: state.dealer }),
    },
  ),
);
