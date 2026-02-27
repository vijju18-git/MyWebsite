import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    add(state, action) {
      const item = state.find(i => i._id === action.payload._id);
      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    increase(state, action) {
      const item = state.find(i => i._id === action.payload);
      if (item) item.quantity += 1;
    },
    decrease(state, action) {
      const item = state.find(i => i._id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
    remove(state, action) {
      return state.filter(item => item._id !== action.payload);
    },
    clearCart() {
      return [];
    }
  }
});

export const { add, increase, decrease, remove, clearCart } = cartSlice.actions;
export default cartSlice.reducer;