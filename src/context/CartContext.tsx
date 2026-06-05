import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { Product, ColorOption } from '../data/products';

export type CartItem = {
  key: string;        // `${product.id}-${color}-${size}`
  product: Product;
  color: ColorOption;
  size: string;
  quantity: number;
};

type State = { items: CartItem[] };
type Action =
  | { type: 'ADD';    item: CartItem }
  | { type: 'REMOVE'; key: string }
  | { type: 'SET_QTY';key: string; qty: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.key === action.item.key);
      if (existing) {
        return { items: state.items.map(i => i.key === action.item.key ? { ...i, quantity: i.quantity + action.item.quantity } : i) };
      }
      return { items: [...state.items, action.item] };
    }
    case 'REMOVE':
      return { items: state.items.filter(i => i.key !== action.key) };
    case 'SET_QTY':
      return { items: state.items.map(i => i.key === action.key ? { ...i, quantity: action.qty } : i) };
    default:
      return state;
  }
}

type Ctx = {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (product: Product, color: ColorOption, size: string, qty?: number) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
};

const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  const addItem = (product: Product, color: ColorOption, size: string, qty = 1) => {
    const key = `${product.id}-${color.name}-${size}`;
    dispatch({ type: 'ADD', item: { key, product, color, size, quantity: qty } });
  };

  const removeItem = (key: string) => dispatch({ type: 'REMOVE', key });
  const setQty = (key: string, qty: number) => dispatch({ type: 'SET_QTY', key, qty });

  const count = state.items.reduce((s, i) => s + i.quantity, 0);
  const total = state.items.reduce((s, i) => {
    const n = parseFloat(i.product.price.replace(/[$,]/g, ''));
    return s + n * i.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ items: state.items, count, total, addItem, removeItem, setQty }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
