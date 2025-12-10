import React, { useState, useMemo } from "react";
import { DataTable } from "./DataTable";
import { ProductDialog } from "./ProductDialog";
import { DeleteDialog } from "./DeleteDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";

import { useGetProductsQuery } from "@/features/product/productApi";
import { useEffect } from "react";

// Sample initial data
// const initialProducts = [
//   { id: 1, name: "Laptop", category: "Electronics", price: 999.99, stock: 50 },
//   { id: 2, name: "Mouse", category: "Electronics", price: 29.99, stock: 150 },
//   { id: 3, name: "Keyboard", category: "Electronics", price: 79.99, stock: 100 },
//   { id: 4, name: "Monitor", category: "Electronics", price: 299.99, stock: 75 },
//   { id: 5, name: "Headphones", category: "Audio", price: 149.99, stock: 200 },
// ];

function Product() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogMode, setDialogMode] = useState("add");

  const { data: product_data, isLoading, isSuccess, isError, error } = useGetProductsQuery();
  

  useEffect(() => {
    if (product_data && product_data?.products?.length > 0) {
      setProducts(product_data.products);
    }
  }, [product_data]);

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // Handle add product
  const handleAddProduct = () => {
    setDialogMode("add");
    setSelectedProduct(null);
    setDialogOpen(true);
  };

  // Handle edit product
  const handleEditProduct = (product) => {
    setDialogMode("edit");
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  // Handle delete product
  const handleDeleteProduct = (product) => {
    setSelectedProduct(product);
    setDeleteDialogOpen(true);
  };

  // Save product (add or edit)
  const handleSaveProduct = (productData) => {
    if (dialogMode === "add") {
      setProducts([...products, productData]);
    } else {
      setProducts(
        products.map((p) => (p.id === productData.id ? productData : p))
      );
    }
  };

  // Confirm delete
  const handleConfirmDelete = (product) => {
    setProducts(products.filter((p) => p.id !== product.id));
  };

  // Define table columns
  const columns = [
    {
      accessorKey: "name",
      header: "Name",
      headerClassName: "",
      cellClassName: "",
    },
    {
      accessorKey: "category",
      header: "Category",
      headerClassName: "hidden md:table-cell",
      cellClassName: "hidden md:table-cell",
    },
    {
      accessorKey: "price",
      header: "Price",
      headerClassName: "",
      cellClassName: "",
      cell: ({ row }) => {
        const price = parseFloat(row.price);
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(price);
        return formatted;
      },
    },
    {
      accessorKey: "stock",
      header: "Stock",
      headerClassName: "hidden sm:table-cell",
      cellClassName: "hidden sm:table-cell",
    },
    {
      id: "actions",
      header: "Actions",
      headerClassName: "",
      cellClassName: "",
      cell: ({ row }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleEditProduct(row)}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleDeleteProduct(row)}
                className="text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  return (
    <div className="container mx-auto py-4 px-4 sm:py-6 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Products</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Manage your product inventory
          </p>
        </div>
        <Button onClick={handleAddProduct} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="mb-4">
        {isError && <p className="text-sm text-red-600">Error: {error.message}</p>}
        {isLoading && (
          <div className="flex flex-col space-y-3">
            <Skeleton className="h-[125px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        )}
        {isSuccess && (
          <p className="text-sm sm:text-base text-muted-foreground">
            <span>Total Number of Products: </span>
            <span className="font-semibold">{product_data?.count}</span>
          </p>
        )}
      </div>

      {isSuccess && (
        <>
          <DataTable
            columns={columns}
            data={filteredProducts}
            onSearch={setSearchTerm}
          />
          <ProductDialog
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            product={selectedProduct}
            onSave={handleSaveProduct}
            mode={dialogMode}
          />
          <DeleteDialog
            open={deleteDialogOpen}
            onOpenChange={setDeleteDialogOpen}
            product={selectedProduct}
            onConfirm={handleConfirmDelete}
          />
        </>
      )}
    </div>
  );
}

export default Product;