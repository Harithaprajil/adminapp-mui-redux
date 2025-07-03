"use client";
import React, { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductById,
  updateProduct,
  updateField,
  resetEditState,
} from "./editProductSlice";
import { RootState ,AppDispatch} from "../../../store/store";

const EditProduct = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const id = String(params.id);

  const { title, price, category, image, loading, error } = useSelector(
    (state: RootState) => state.editProduct
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }

    return () => {
      dispatch(resetEditState());
    };
  }, [id, dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(updateField({ field: e.target.name, value: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(
      updateProduct({
        id,
        updatedData: {
          title,
          price: parseFloat(price),
          category,
          images: [image],
        },
      })
    );
    router.push("/Products");
  };
  if (loading) return <CircularProgress sx={{ display: "block", margin: "20px auto" }} />;
  if (error) return <Typography color="error">{error}</Typography>;


  return (
    <Container maxWidth="sm">
      <Typography variant="h4">Edit Product</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField fullWidth label="Title" name="title" value={title} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Price" name="price" type="number" value={price} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Category" name="category" value={category} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Image URL" name="image" value={image} onChange={handleChange} margin="normal" />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
          Update Product
        </Button>
      </Box>
    </Container>
  );
};

export default EditProduct;
