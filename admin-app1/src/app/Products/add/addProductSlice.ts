import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface AddProductState {
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
  loading: boolean;
  error: string | null;
}

const initialState: AddProductState = {
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
  loading: false,
  error: null,
};

// Async thunk to create product
export const createProduct = createAsyncThunk(
  "addProduct/createProduct",
  async (productData: Omit<AddProductState, "loading" | "error">, thunkAPI) => {
    try {
      const response = await axios.post("https://api.escuelajs.co/api/v1/products/", productData);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message || "Failed to create product");
    }
  }
);

const addProductSlice = createSlice({
  name: "addProduct",
  initialState,
  reducers: {
    setField(state, action: PayloadAction<{ field: string; value: string }>) {
      const { field, value } = action.payload;
      // @ts-ignore
      state[field] = value;
    },
    resetForm(state) {
      state.title = "";
      state.price = "";
      state.description = "";
      state.category = "";
      state.image = "";
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setField, resetForm } = addProductSlice.actions;
export default addProductSlice.reducer;
