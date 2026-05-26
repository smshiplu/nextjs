export const cartReducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_TO_CART":
      return { ...state, cartList: payload.cartProducts };
    
    case "REMOVE_FROM_CART":
      return { ...state, cartList: payload.cartProducts};
    
    
    case "INCREASE_QUANTITY":
      return { ...state, cartList: payload.cartProducts }

    case "DECREASE_QUANTITY":
      return { ...state, cartList: payload.cartProducts }

    case "UPDATE_TOTAL":
      return { ...state, total: payload.total }

    default:
      throw new Error("No case found in cart reducer!")
  }

}