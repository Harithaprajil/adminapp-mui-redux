"use client";
import { useState, useEffect } from "react";
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, IconButton 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/store";
import { addCategory, updateCategory, Category } from "../categories/Categories-slice";

interface CategoryDialogProps {
  open: boolean;
  onClose: () => void;
  category: Category | null;
}

export default function CategoryDialog({
  open,
  onClose,
  category
}: CategoryDialogProps) {
  const dispatch = useDispatch<AppDispatch>();
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    setCategoryName(category?.name || "");
  }, [category]);

  const handleSubmit = () => {
    if (!categoryName.trim()) return;

    const updatedCategory: Category = {
      id: category?.id ?? Date.now(), // Use Date.now() for a temp ID
      name: categoryName,
    };

    if (category) {
      dispatch(updateCategory(updatedCategory));
    } else {
      dispatch(addCategory(updatedCategory));
    }

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        {category ? "Edit Category" : "Add Category"}
        <IconButton
          onClick={onClose}
          style={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Category Name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          margin="dense"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {category ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
