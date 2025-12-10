import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  useAddProductMutation, 
  useGetProductsByIdQuery,
  useUpdateProductMutation,
  useDeleteProductMutation 
} from "@/features/product/productApi";

export function ProductDialog({ open, onOpenChange, product, onSave, mode = "add" }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  const [addProduct, { 
    data: addProductData, 
    isLoading: addProductLoading, 
    isSuccess: addProductSuccess,
    isError: addProductError, 
  }] = useAddProductMutation();

  // Fetch product by ID when in edit mode
  const { 
    data: getProductsByIdData, 
    isLoading: getProductsByIdLoading, 
    isSuccess: getProductsByIdSuccess,
    isError: getProductsByIdError, 
  } = useGetProductsByIdQuery(
    product?.id,
    {
      refetchOnMountOrArgChange: true,
      skip: !product?.id || mode === "add", // Skip fetching when adding or no product ID
    }
  );

  // Log product data in edit mode
  // useEffect(() => {
  //   if (mode === "edit") {
  //     console.log("product", product);
  //     console.log("getProductsByIdData", getProductsByIdData);
  //   }
  // }, [mode, product, getProductsByIdData]);

  const [updateProduct, { 
    data: updateProductData, 
    isLoading: updateProductLoading, 
    isSuccess: updateProductSuccess,
    isError: updateProductError, 
  }] = useUpdateProductMutation();

  const [deleteProduct, { 
    data: deleteProductData, 
    isLoading: deleteProductLoading, 
    isSuccess: deleteProductSuccess,
    isError: deleteProductError, 
  }] = useDeleteProductMutation();

  useEffect(() => {
    if (product && mode === "edit" && getProductsByIdSuccess) {
      console.log("getProductsByIdData", getProductsByIdData);
      setFormData({
        // name: product.name || "",
        // category: product.category || "",
        // price: product.price || "",
        // stock: product.stock || "",
        name: getProductsByIdData.name || "",
        category: getProductsByIdData.category || "",
        price: getProductsByIdData.price || "",
        stock: getProductsByIdData.stock || "",
      });
    } else {
      setFormData({
        name: "",
        category: "",
        price: "",
        stock: "",
      });
    }
  }, [product, mode, open, getProductsByIdData, getProductsByIdSuccess]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // onSave({
    //   ...formData,
    //   id: product?.id || Date.now(),
    // });
    console.log("formData", formData);
    if (mode === "edit" && getProductsByIdSuccess) {
      updateProduct({
        id: product?.id,
        ...formData,
      });
    } else {
      addProduct(formData);
    }
    onOpenChange(false);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <>
      {getProductsByIdLoading || updateProductLoading || addProductLoading || deleteProductLoading ?
        (
          <div className="flex flex-col space-y-3">
            <Skeleton className="h-[125px] w-[100%] rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[100%]" />
              <Skeleton className="h-4 w-[100%]" />
            </div>
          </div>
        )
      : (
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {mode === "add" ? "Add New Product" : "Edit Product"}
              </DialogTitle>
              <DialogDescription>
                {mode === "add"
                  ? "Fill in the details to add a new product."
                  : "Update the product information."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Product Name
                  </label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Enter product name"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="category" className="text-sm font-medium">
                    Category
                  </label>
                  <Input
                    id="category"
                    value={formData.category}
                    onChange={(e) => handleChange("category", e.target.value)}
                    placeholder="Enter category"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="price" className="text-sm font-medium">
                    Price
                  </label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => handleChange("price", e.target.value)}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="stock" className="text-sm font-medium">
                    Stock
                  </label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => handleChange("stock", e.target.value)}
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {mode === "add" ? "Add Product" : "Save Changes"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
