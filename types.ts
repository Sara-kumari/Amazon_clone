
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

export interface AppState {
  cart: CartItem[];
  savedItems: CartItem[];
  user: User | null;
  darkMode: boolean;
  isSyncing: boolean;
  notifications: Array<{ id: string; message: string }>;
}

export type Action =
  | { type: 'SET_CART'; payload: CartItem[] }
  | { type: 'SET_SAVED_ITEMS'; payload: CartItem[] }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'SAVE_FOR_LATER'; payload: number }
  | { type: 'MOVE_TO_CART'; payload: number }
  | { type: 'REMOVE_FROM_SAVED'; payload: number }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_SYNCING'; payload: boolean }
  | { type: 'ADD_NOTIFICATION'; payload: string }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'CLEAR_CART' };
