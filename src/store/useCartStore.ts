import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  toggleSelect: (itemId: string) => void;
  toggleSelectAll: () => void;
  clearSelected: () => void;
  getSelectedItems: () => CartItem[];
  getTotalPrice: () => number;
  getTotalCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existItem = items.find((item) => item.productId === product.id);

        if (existItem) {
          set({
            items: items.map((item) =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                id: Date.now().toString(),
                productId: product.id,
                product,
                quantity,
                selected: true,
              },
            ],
          });
        }
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter((item) => item.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        });
      },

      toggleSelect: (itemId) => {
        set({
          items: get().items.map((item) =>
            item.id === itemId ? { ...item, selected: !item.selected } : item
          ),
        });
      },

      toggleSelectAll: () => {
        const items = get().items;
        const allSelected = items.every((item) => item.selected);
        set({
          items: items.map((item) => ({ ...item, selected: !allSelected })),
        });
      },

      clearSelected: () => {
        set({ items: get().items.filter((item) => !item.selected) });
      },

      getSelectedItems: () => {
        return get().items.filter((item) => item.selected);
      },

      getTotalPrice: () => {
        return get()
          .items.filter((item) => item.selected)
          .reduce((sum, item) => sum + item.product.price * item.quantity, 0);
      },

      getTotalCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    { name: 'cart-storage' }
  )
);
