import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: string;
  title: string;
  handle: string;
  thumbnail: string;
  variantTitle: string;
  price: number;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string, variantTitle: string) => void;
  updateQuantity: (id: string, variantTitle: string, quantity: number) => void;
  clearCart: () => void;
  totalAmount: number;
}

const calculateTotalAmount = (items: CartItem[]) =>
  items.reduce((acc, item) => acc + item.price * item.quantity, 0);

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalAmount: 0,
      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find(
          (i) => i.id === item.id && i.variantTitle === item.variantTitle
        );

        if (existingItem) {
          const updatedItems = items.map((i) =>
            i.id === item.id && i.variantTitle === item.variantTitle
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
          set({
            items: updatedItems,
            totalAmount: calculateTotalAmount(updatedItems),
          });
        } else {
          const updatedItems = [...items, { ...item, quantity: 1 }];
          set({
            items: updatedItems,
            totalAmount: calculateTotalAmount(updatedItems),
          });
        }
      },
      removeItem: (id, variantTitle) => {
        const items = get().items.filter(
          (i) => !(i.id === id && i.variantTitle === variantTitle)
        );
        set({
          items,
          totalAmount: calculateTotalAmount(items),
        });
      },
      updateQuantity: (id, variantTitle, quantity) => {
        if (quantity < 1) {
          const items = get().items.filter(
            (i) => !(i.id === id && i.variantTitle === variantTitle)
          );
          set({
            items,
            totalAmount: calculateTotalAmount(items),
          });
          return;
        }

        const items = get().items.map((i) =>
          i.id === id && i.variantTitle === variantTitle ? { ...i, quantity } : i
        );
        set({
          items,
          totalAmount: calculateTotalAmount(items),
        });
      },
      clearCart: () =>
        set({
          items: [],
          totalAmount: 0,
        }),
    }),
    {
      name: 'craft-bean-cart',
    }
  )
);