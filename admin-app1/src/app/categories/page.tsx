"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import {
  fetchCategories,
  deleteCategory,
  Category,
} from "../categories/Categories-slice";

import {
  Container, Typography, Button, Table, TableHead,
  TableRow, TableCell, TableBody, IconButton
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import CategoryDialog from "./CategoryDialog";

export default function CategoriesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, loading, error } = useSelector((state: RootState) => state.category);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleOpenDialog = (category?: Category) => {
    setSelectedCategory(category || null);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCategory(null);
  };

  const handleDelete = (id: number) => {
    dispatch(deleteCategory(id));
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Categories</Typography>
      <Button variant="contained" onClick={() => handleOpenDialog()}>Add Category</Button>

      {loading && <Typography>Loading...</Typography>}
      {error && <Typography color="error">{error}</Typography>}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell>{category.id}</TableCell>
              <TableCell>{category.name}</TableCell>
              <TableCell>
                <IconButton onClick={() => handleOpenDialog(category)}><Edit /></IconButton>
                <IconButton onClick={() => handleDelete(category.id)}><Delete /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <CategoryDialog
        open={openDialog}
        onClose={handleCloseDialog}
        category={selectedCategory}
      />
    </Container>
  );
}
