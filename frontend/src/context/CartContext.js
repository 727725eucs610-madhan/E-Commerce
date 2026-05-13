import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find(i => i._id === action.payload._id);
      const items = exists
        ? state.items.map(i => i._id === action.payload._id
            ? { ...i, qty: Math.min(i.qty + 1, i.countInStock) } : i)
        : [...state.items, { ...action.payload, qty: 1 }];
      return { ...state, items };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i._id !== action.payload) };
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(i =>
          i._id === action.payload.id ? { ...i, qty: action.payload.qty } : i
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'SET_SHIPPING':
      return { ...state, shippingAddress: action.payload };
    case 'SET_PAYMENT':
      return { ...state, paymentMethod: action.payload };
    default:
      return state;
  }
};

const initialState = {
  items: JSON.parse(localStorage.getItem('cartItems') || '[]'),
  shippingAddress: JSON.parse(localStorage.getItem('shippingAddress') || '{}'),
  paymentMethod: localStorage.getItem('paymentMethod') || 'PayPal',
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(state.items));
  }, [state.items]);

  useEffect(() => {
    localStorage.setItem('shippingAddress', JSON.stringify(state.shippingAddress));
  }, [state.shippingAddress]);

  const itemsPrice = state.items.reduce((acc, i) => acc + i.price * i.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = +(itemsPrice * 0.1).toFixed(2);
  const totalPrice = +(itemsPrice + shippingPrice + taxPrice).toFixed(2);
  const cartCount = state.items.reduce((acc, i) => acc + i.qty, 0);

  return (
    <CartContext.Provider value={{
      ...state, dispatch, itemsPrice, shippingPrice, taxPrice, totalPrice, cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
