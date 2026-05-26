"use client";

import { cartReducer } from "@/reducers/cartReducer";
import { createContext, useContext, useReducer } from "react";

const initialState = {
  cartList: [],
  total: 0
}

const CartContext = createContext(initialState);

export const  CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product) => {
    product.quantity = 1;
    const updatedCartList = state.cartList.concat(product);

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        cartProducts: updatedCartList
      }
    });
    updateTotal(updatedCartList);
  }

  const removeFromCart = (product) => {
    const updatedCartList = state.cartList.filter(item => item.id !== product.id);
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: {
        cartProducts: updatedCartList
      }
    });
    updateTotal(updatedCartList);
  }

  const increaseQuantity = (product) => {
    const updatedCartList = state.cartList.map(item => {
      if(item.id === product.id) {
        item.quantity += 1;
      }
      return item;
    });
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: {
        cartProducts: updatedCartList
      }
    });
    updateTotal(updatedCartList);
  }

  const decreaseQuantity = (product) => {
    const updatedCartList = state.cartList.map(item => {
      if(item.id === product.id) {
        item.quantity -= 1;
        if( item.quantity === 0) {
          item.quantity = 1
        }
      }
      return item;
    });

    dispatch({
      type: "DECREASE_QUANTITY",
      payload: {
        cartProducts: updatedCartList
      }
    });
    updateTotal(updatedCartList);
  }

  const updateTotal = (products) => {
    let total = 0;
    products.forEach(product => {

      total += product.quantity > 1 ?  (product.price * product.quantity) : product.price;
      // total = total + product.price;
    });

    dispatch({
      type: "UPDATE_TOTAL",
      payload: {
        total
      }
    })
  }

  const value = {
    total: state.total,
    cartList: state.cartList,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext);
  return context;
}