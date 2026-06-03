import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem } from '@/types/catalog';

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clear: () => void;
  totalAmount: () => number;
  totalCount: () => number;
};

const cartKey = (productId: string, variantId: string) => `${productId}:${variantId}`;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity = 1) => {
        set((state) => {
          const existing = state.items.find(
            (entry) => cartKey(entry.productId, entry.variantId) === cartKey(item.productId, item.variantId),
          );

          if (existing) {
            return {
              items: state.items.map((entry) =>
                cartKey(entry.productId, entry.variantId) === cartKey(item.productId, item.variantId)
                  ? { ...entry, quantity: entry.quantity + quantity }
                  : entry,
              ),
            };
          }

          return { items: [...state.items, { ...item, quantity }] };
        });
      },
      removeItem: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (entry) => cartKey(entry.productId, entry.variantId) !== cartKey(productId, variantId),
          ),
        }));
      },
      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        set((state) => ({
          items: state.items.map((entry) =>
            cartKey(entry.productId, entry.variantId) === cartKey(productId, variantId)
              ? { ...entry, quantity }
              : entry,
          ),
        }));
      },
      clear: () => set({ items: [] }),
      totalAmount: () => get().items.reduce((sum, item) => sum + item.price.amount * item.quantity, 0),
      totalCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'hollygraf-cart',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
