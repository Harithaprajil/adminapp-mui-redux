"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store/store"; // adjust path
import { setField, createProduct, resetForm } from "../add/addProductSlice";
import { Container, TextField, Button, Typography, Box, CircularProgress, Alert } from "@mui/material";

const AddProduct = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { title, price, description, category, image, loading, error } = useSelector(
    (state: RootState) => state.addProduct
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setField({ field: e.target.name, value: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(
        createProduct({ title, price, description, category, image })
      ).unwrap();
      dispatch(resetForm());
      router.push("/products");
    } catch {
      // error handled by slice state, optionally do more here
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Add Product
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={title}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Price"
          name="price"
          type="number"
          value={price}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Description"
          name="description"
          value={description}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Category"
          name="category"
          value={category}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Image URL"
          name="image"
          value={image}
          onChange={handleChange}
          margin="normal"
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : "Add Product"}
        </Button>
      </Box>
    </Container>
  );
};

export default AddProduct;
