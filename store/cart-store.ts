import { create } from 'zustand';
import { CartItem, Equipment } from '@/types';

interface CartState {
  items: CartItem[];
  addItem: (equipment: Equipment, days: number) => void;
  removeItem: (equipmentId: string) => void;
  updateQuantity: (equipmentId: string, quantity: number) => void;
  updateDays: (equipmentId: string, days: number) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (equipment, days) => {
    const items = get().items;
    const existingItem = items.find(item => item.equipment.id === equipment.id);

    if (existingItem) {
      set({
        items: items.map(item =>
          item.equipment.id === equipment.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({ items: [...items, { equipment, quantity: 1, days }] });
    }
  },

  removeItem: (equipmentId) => {
    set({ items: get().items.filter(item => item.equipment.id !== equipmentId) });
  },

  updateQuantity: (equipmentId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(equipmentId);
      return;
    }
    set({
      items: get().items.map(item =>
        item.equipment.id === equipmentId ? { ...item, quantity } : item
      ),
    });
  },

  updateDays: (equipmentId, days) => {
    set({
      items: get().items.map(item =>
        item.equipment.id === equipmentId ? { ...item, days } : item
      ),
    });
  },

  clearCart: () => set({ items: [] }),

  getTotalAmount: () => {
    return get().items.reduce(
      (total, item) => total + item.equipment.pricePerDay * item.quantity * item.days,
      0
    );
  },
}));
