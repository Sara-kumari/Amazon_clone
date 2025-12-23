
import { CartItem, Product } from '../types';

const DELAY = 800;

const getDB = (key: string) => JSON.parse(localStorage.getItem(key) || '[]');
const setDB = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

export const mockApi = {
  fetchCart: async (): Promise<CartItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(getDB('amazon_clone_cart')), DELAY);
    });
  },

  addToCart: async (product: Product): Promise<CartItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = getDB('amazon_clone_cart');
        const existing = cart.find((item: CartItem) => item.id === product.id);
        let newCart;
        if (existing) {
          newCart = cart.map((item: CartItem) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          newCart = [...cart, { ...product, quantity: 1 }];
        }
        setDB('amazon_clone_cart', newCart);
        resolve(newCart);
      }, DELAY);
    });
  },

  removeFromCart: async (id: number): Promise<CartItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = getDB('amazon_clone_cart');
        const newCart = cart.filter((item: CartItem) => item.id !== id);
        setDB('amazon_clone_cart', newCart);
        resolve(newCart);
      }, DELAY);
    });
  },

  updateQuantity: async (id: number, quantity: number): Promise<CartItem[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = getDB('amazon_clone_cart');
        const newCart = cart.map((item: CartItem) =>
          item.id === id ? { ...item, quantity } : item
        );
        setDB('amazon_clone_cart', newCart);
        resolve(newCart);
      }, DELAY);
    });
  },

  saveForLater: async (id: number): Promise<{ cart: CartItem[], saved: CartItem[] }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cart = getDB('amazon_clone_cart');
        const saved = getDB('amazon_clone_saved');
        const itemToSave = cart.find((item: CartItem) => item.id === id);
        if (!itemToSave) return resolve({ cart, saved });
        const newCart = cart.filter((item: CartItem) => item.id !== id);
        const newSaved = [...saved, itemToSave];
        setDB('amazon_clone_cart', newCart);
        setDB('amazon_clone_saved', newSaved);
        resolve({ cart: newCart, saved: newSaved });
      }, DELAY);
    });
  }
};
