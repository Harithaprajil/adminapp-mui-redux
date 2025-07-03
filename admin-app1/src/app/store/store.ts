import { configureStore } from "@reduxjs/toolkit";
import categorySliceReducer from "../categories/Categories-slice";
import productsReducer from "../Products/productSlice"
import addProductReducer from "../Products/add/addProductSlice"
import editProductReducer from "../Products/edit/[id]/editProductSlice"


// Step 1: Create the store
const store = configureStore({
  reducer: {
    category: categorySliceReducer,
    products:productsReducer,
    addProduct:addProductReducer,
    editProduct:editProductReducer

  },
});

// Step 2: Export the store
export default store;

// Step 3: Export useful types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
