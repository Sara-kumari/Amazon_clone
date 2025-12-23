
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, Action, CartItem, Product, User } from '../types';

const initialState: AppState = {
  cart: [],
  savedItems: [],
  user: null,
  darkMode: false,
  isSyncing: false,
  notifications: [],
};

const StateContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

const stateReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cart: action.payload };
    case 'SET_SAVED_ITEMS':
      return { ...state, savedItems: action.payload };
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find((item) => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case 'SAVE_FOR_LATER': {
      const itemToSave = state.cart.find(item => item.id === action.payload);
      if (!itemToSave) return state;
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
        savedItems: [...state.savedItems, itemToSave]
      };
    }
    case 'MOVE_TO_CART': {
      const itemToMove = state.savedItems.find(item => item.id === action.payload);
      if (!itemToMove) return state;
      return {
        ...state,
        savedItems: state.savedItems.filter(item => item.id !== action.payload),
        cart: [...state.cart, itemToMove]
      };
    }
    case 'REMOVE_FROM_SAVED':
      return {
        ...state,
        savedItems: state.savedItems.filter(item => item.id !== action.payload)
      };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_SYNCING':
      return { ...state, isSyncing: action.payload };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, { id: Math.random().toString(), message: action.payload }]
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    default:
      return state;
  }
};

export const StateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(stateReducer, initialState, (initial) => {
    const localData = localStorage.getItem('amazon_clone_state');
    if (localData) {
      const parsed = JSON.parse(localData);
      return { ...initial, ...parsed, isSyncing: false, notifications: [] };
    }
    return initial;
  });

  useEffect(() => {
    const { isSyncing, notifications, ...persistentState } = state;
    localStorage.setItem('amazon_clone_state', JSON.stringify(persistentState));
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  return (
    <StateContext.Provider value={{ state, dispatch }}>
      {children}
    </StateContext.Provider>
  );
};

export const useGlobalState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a StateProvider');
  }
  return context;
};
