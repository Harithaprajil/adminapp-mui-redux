import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface Product {
  id: number;
  title: string;
  price: number;
}

interface Category {
  id: number;
  name: string;
}

interface ProductsState {
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  page: number;
  rowsPerPage: number;
  totalProducts: number;
  openCategoryDialog: boolean;
  categoryName: string;
  editCategoryId: number | null;
}

const initialState: ProductsState = {
  products: [],
  categories: [],
  loading: false,
  error: null,
  page: 0,
  rowsPerPage: 10,
  totalProducts: 100, // Default guess
  openCategoryDialog: false,
  categoryName: "",
  editCategoryId: null,
};

// Fetch products with pagination
export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { state: { products: ProductsState } }
>("products/fetchProducts", async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  const offset = state.products.page * state.products.rowsPerPage;
  const limit = state.products.rowsPerPage;
  const response = await axios.get(
    `https://api.escuelajs.co/api/v1/products?limit=${limit}&offset=${offset}`
  );
  return response.data;
});

// Fetch categories
export const fetchCategories = createAsyncThunk<Category[]>(
  "products/fetchCategories",
  async () => {
    const response = await axios.get("https://api.escuelajs.co/api/v1/categories");
    return response.data;
  }
);

// Delete product
export const deleteProduct = createAsyncThunk<void, number>(
  "products/deleteProduct",
  async (id, thunkAPI) => {
    await axios.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
    // Optionally refetch products after deletion:
    thunkAPI.dispatch(fetchProducts());
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setRowsPerPage(state, action: PayloadAction<number>) {
      state.rowsPerPage = action.payload;
      state.page = 0; // reset page on rows per page change
    },
    openCategoryDialog(state) {
      state.openCategoryDialog = true;
    },
    closeCategoryDialog(state) {
      state.openCategoryDialog = false;
      state.categoryName = "";
      state.editCategoryId = null;
    },
    setCategoryName(state, action: PayloadAction<string>) {
      state.categoryName = action.payload;
    },
    setEditCategoryId(state, action: PayloadAction<number | null>) {
      state.editCategoryId = action.payload;
    },
    // Add or update category locally (simulate API)
    addOrUpdateCategory(state) {
      if (state.editCategoryId !== null) {
        state.categories = state.categories.map((cat) =>
          cat.id === state.editCategoryId ? { ...cat, name: state.categoryName } : cat
        );
      } else {
        const newId = state.categories.length
          ? Math.max(...state.categories.map((c) => c.id)) + 1
          : 1;
        state.categories.push({ id: newId, name: state.categoryName });
      }
      state.categoryName = "";
      state.editCategoryId = null;
      state.openCategoryDialog = false;
    },
    // Delete category locally (simulate API)
    deleteCategory(state, action: PayloadAction<number>) {
      state.categories = state.categories.filter((cat) => cat.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        if (action.payload.length < state.rowsPerPage) {
          // No more pages
          state.totalProducts = state.page * state.rowsPerPage + action.payload.length;
        } else {
          state.totalProducts = 100; // Assuming total count
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = "Failed to fetch products";
      })
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch categories";
      })
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteProduct.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to delete product";
      });
  },
});

export const {
  setPage,
  setRowsPerPage,
  openCategoryDialog,
  closeCategoryDialog,
  setCategoryName,
  setEditCategoryId,
  addOrUpdateCategory,
  deleteCategory,
} = productsSlice.actions;

export default productsSlice.reducer;
