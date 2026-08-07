"use client";

import { createContext, useContext, useReducer, useMemo } from "react";
import { PROMO_CODES } from "@/lib/utils";

const CartContext = createContext(null);

const initialState = {
  items: [], // { key, id, name, price, image, tone, color, size, qty }
  promoCode: null,
  promoRate: 0,
};

function lineKey(id, color, size) {
  return `${id}__${color}__${size}`;
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { id, name, price, tone, color, size, qty } = action.payload;
      const key = lineKey(id, color, size);
      const existing = state.items.find((item) => item.key === key);

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { key, id, name, price, tone, color, size, qty }],
      };
    }

    case "INCREASE_QTY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.key === action.payload ? { ...item, qty: item.qty + 1 } : item
        ),
      };

    case "DECREASE_QTY":
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.key === action.payload ? { ...item, qty: item.qty - 1 } : item
          )
          .filter((item) => item.qty > 0),
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.key !== action.payload),
      };

    case "APPLY_PROMO": {
      const code = action.payload.trim().toUpperCase();
      const rate = PROMO_CODES[code];
      if (!rate) {
        return { ...state, promoCode: null, promoRate: 0, promoError: true };
      }
      return { ...state, promoCode: code, promoRate: rate, promoError: false };
    }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const derived = useMemo(() => {
    const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = subtotal * state.promoRate;
    const deliveryFee = state.items.length === 0 ? 0 : subtotal > 200 ? 0 : 15;
    const total = Math.max(subtotal - discount + deliveryFee, 0);
    const itemCount = state.items.reduce((sum, item) => sum + item.qty, 0);

    return { subtotal, discount, deliveryFee, total, itemCount };
  }, [state.items, state.promoRate]);

  const value = useMemo(
    () => ({
      ...state,
      ...derived,
      addItem: (payload) => dispatch({ type: "ADD_ITEM", payload }),
      increaseQty: (key) => dispatch({ type: "INCREASE_QTY", payload: key }),
      decreaseQty: (key) => dispatch({ type: "DECREASE_QTY", payload: key }),
      removeItem: (key) => dispatch({ type: "REMOVE_ITEM", payload: key }),
      applyPromo: (code) => dispatch({ type: "APPLY_PROMO", payload: code }),
      clearCart: () => dispatch({ type: "CLEAR_CART" }),
    }),
    [state, derived]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
