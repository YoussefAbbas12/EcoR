import { createContext, useContext, useState, ReactNode } from "react";
import type { Craft } from "../schema";

interface CartItem {
  craft: Craft;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (craft: Craft, quantity?: number) => void;
  removeFromCart: (craftId: string) => void;
  updateQuantity: (craftId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (craft: Craft, quantity: number = 1) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.craft.id === craft.id);
      
      if (existingItem) {
        return prevItems.map((item) =>
          item.craft.id === craft.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, craft.stock) }
            : item
        );
      }
      
      return [...prevItems, { craft, quantity: Math.min(quantity, craft.stock) }];
    });
  };

  const removeFromCart = (craftId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.craft.id !== craftId));
  };

  const updateQuantity = (craftId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(craftId);
      return;
    }
    
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.craft.id === craftId 
          ? { ...item, quantity: Math.min(quantity, item.craft.stock) } 
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.craft.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
