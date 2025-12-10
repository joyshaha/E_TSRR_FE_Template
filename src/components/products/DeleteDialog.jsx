import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDeleteProductMutation } from "@/features/product/productApi";

export function DeleteDialog({ open, onOpenChange, product, onConfirm }) {
  const [deleteProduct, { 
    data: deleteProductData, 
    isLoading: deleteProductLoading, 
    isSuccess: deleteProductSuccess,
    isError: deleteProductError, 
  }] = useDeleteProductMutation();

  const handleDelete = () => {
    // onConfirm(product);
    deleteProduct(product?.id);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Delete Product</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{product?.name}"? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
