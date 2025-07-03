"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store/store";
import {
  fetchProducts,
  fetchCategories,
  deleteProduct,
  setPage,
  setRowsPerPage,
  openCategoryDialog,
  closeCategoryDialog,
  setCategoryName,
  setEditCategoryId,
  addOrUpdateCategory,
  deleteCategory,
} from "../../Products/productSlice";

const ProductsList: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const {
    products,
    page,
    rowsPerPage,
    totalProducts,
    loading,
    categories,
    openCategoryDialog: isCategoryDialogOpen,
    categoryName,
    editCategoryId,
    error,
  } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [page, rowsPerPage, dispatch]);

  const handleDelete = (id: number) => {
    dispatch(deleteProduct(id));
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  const handleOpenCategoryDialog = () => {
    dispatch(fetchCategories());
    dispatch(openCategoryDialog());
  };

  const handleCloseCategoryDialog = () => {
    dispatch(closeCategoryDialog());
  };

  const handleSubmitCategory = () => {
    if (!categoryName.trim()) return;
    dispatch(addOrUpdateCategory());
  };

  const handleDeleteCategory = (id: number) => {
    dispatch(deleteCategory(id));
  };

  const handleEditCategory = (id: number, name: string) => {
    dispatch(setEditCategoryId(id));
    dispatch(setCategoryName(name));
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>
      <Button variant="contained" color="primary" onClick={() => router.push("/Products/add")}>
        Add Product
      </Button>
      <Button
        variant="contained"
        color="secondary"
        onClick={handleOpenCategoryDialog}
        style={{ marginLeft: "10px" }}
      >
        Manage Categories
      </Button>

      {loading ? (
        <CircularProgress sx={{ display: "block", margin: "20px auto" }} />
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : (
        <>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.title}</TableCell>
                  <TableCell>${product.price}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => router.push(`/Products/edit/${product.id}`)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton color="secondary" onClick={() => handleDelete(product.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <TablePagination
            component="div"
            count={totalProducts}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}

      {/* Category Management Dialog */}
      <Dialog open={isCategoryDialogOpen} onClose={handleCloseCategoryDialog} fullWidth maxWidth="sm">
        <DialogTitle>Manage Categories</DialogTitle>
        <DialogContent>
          {loading ? (
            <CircularProgress />
          ) : (
            <List>
              {categories.map((category) => (
                <ListItem
                  key={category.id}
                  secondaryAction={
                    <>
                      <IconButton
                        size="small"
                        onClick={() => handleEditCategory(category.id, category.name)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDeleteCategory(category.id)}>
                        <Delete />
                      </IconButton>
                    </>
                  }
                >
                  <ListItemText primary={category.name} />
                </ListItem>
              ))}
            </List>
          )}
          <TextField
            fullWidth
            label="Category Name"
            value={categoryName}
            onChange={(e) => dispatch(setCategoryName(e.target.value))}
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCategoryDialog}>Cancel</Button>
          <Button onClick={handleSubmitCategory} variant="contained">
            {editCategoryId !== null ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProductsList;
