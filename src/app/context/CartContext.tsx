// src/context/CartContext.tsx
'use client';

import React, { createContext, useContext, useState } from 'react';
import { PlannerConfiguration } from '../types/planner';

export interface CartItem {
  id: string;
  config: PlannerConfiguration;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (config: PlannerConfiguration) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (config: PlannerConfiguration) => {
    const newItem: CartItem = {
      id: Date.now().toString(),
      config,
      quantity: 1,
    };
    setCart((prevCart) => [...prevCart, newItem]);
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.config.totalPrice * item.quantity, 
    0
  );

  return React.createElement(
    CartContext.Provider,
    { value: { cart, addToCart, removeFromCart, clearCart, totalAmount } },
    children
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}