import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Clock, Pencil, Trash2, Calendar, Package, Search, SortAsc } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const formatPHP = (price) => {
  const numPrice = parseFloat(price) || 0;
  return `PHP ${numPrice.toFixed(2)}`;
};

const formatDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const formatDateInput = (date) => {
  if (!date) return "";
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

// Selection Sort Algorithm - Alphabetical A-Z
const selectionSortAlphabetical = (arr) => {
  const sorted = [...arr];
  const n = sorted.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (sorted[j].name.toLowerCase() < sorted[minIndex].name.toLowerCase()) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [sorted[i], sorted[minIndex]] = [sorted[minIndex], sorted[i]];
    }
  }
  
  return sorted;
};

export default function AdminProductList({ products }) {
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState(0);
  const [editExpiration, setEditExpiration] = useState("");
  const { toast } = useToast();

  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }) => {
      return await apiRequest("PATCH", `/api/products/${id}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Product updated",
        description: "The product has been successfully updated.",
      });
      setEditingProduct(null);
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to update product.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Product deleted",
        description: "The product has been successfully removed.",
      });
      setDeletingProduct(null);
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete product.",
      });
    },
  });

  // Filter products based on search query
  let filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort products based on selected option
  let sortedProducts = [...filteredProducts];
  if (sortBy === "alphabetical") {
    // Alphabetical A-Z using Selection Sort
    sortedProducts = selectionSortAlphabetical(filteredProducts);
  } else if (sortBy === "exp-latest") {
    // Latest expiration (furthest expiration date first)
    sortedProducts.sort((a, b) => {
      if (!a.expirationDate && !b.expirationDate) return 0;
      if (!a.expirationDate) return 1;
      if (!b.expirationDate) return -1;
      return new Date(b.expirationDate) - new Date(a.expirationDate);
    });
  } else if (sortBy === "exp-oldest") {
    // Oldest expiration (nearest expiration date first)
    sortedProducts.sort((a, b) => {
      if (!a.expirationDate && !b.expirationDate) return 0;
      if (!a.expirationDate) return 1;
      if (!b.expirationDate) return -1;
      return new Date(a.expirationDate) - new Date(b.expirationDate);
    });
  }

  const handleEdit = (product) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditPrice(product.price);
    setEditStock(product.stockQuantity || 0);
    setEditExpiration(formatDateInput(product.expirationDate));
  };

  const handleSaveEdit = () => {
    if (!editName.trim() || !editPrice || parseFloat(editPrice) <= 0) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please provide valid name and price.",
      });
      return;
    }

    if (editStock < 0) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Stock quantity must be at least 0.",
      });
      return;
    }

    updateMutation.mutate({
      id: editingProduct.id,
      updates: {
        name: editName.trim(),
        price: editPrice,
        stockQuantity: parseInt(editStock) || 0,
        expirationDate: editExpiration || undefined,
      },
    });
  };

  const handleDelete = () => {
    deleteMutation.mutate(deletingProduct.id);
  };

  return (
    <>
      <Card className="shadow-lg hover:shadow-xl transition-all duration-300 scale-in">
        <CardHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-xl gradient-text">
                  Recent Products
                </CardTitle>
                <p className="text-sm text-muted-foreground slide-up">
                  Manage your recently added products
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 transition-all duration-200"
                  data-testid="input-search-admin-products"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={sortBy === "alphabetical" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("alphabetical")}
                  data-testid="button-sort-alphabetical-admin"
                  className="transition-all duration-200 hover:scale-105"
                >
                  <SortAsc className="w-4 h-4 mr-2" />
                  A-Z
                </Button>
                <Button
                  variant={sortBy === "default" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("default")}
                  data-testid="button-sort-default"
                  className="transition-all duration-200 hover:scale-105"
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Default
                </Button>
                <Button
                  variant={sortBy === "exp-latest" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("exp-latest")}
                  data-testid="button-sort-exp-latest"
                  className="transition-all duration-200 hover:scale-105"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Latest Exp.
                </Button>
                <Button
                  variant={sortBy === "exp-oldest" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("exp-oldest")}
                  data-testid="button-sort-exp-oldest"
                  className="transition-all duration-200 hover:scale-105"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Oldest Exp.
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {sortedProducts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No products added yet</p>
              <p className="text-sm mt-2">Add your first product above</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 rounded-md border hover-elevate transition-all duration-200 slide-up"
                  data-testid={`product-item-${product.id}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {index === 0 && sortBy === "default" && (
                      <Badge className="gap-1 bg-primary/10 text-primary border-primary/20 shrink-0">
                        <Clock className="w-3 h-3" />
                        New
                      </Badge>
                    )}
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-medium truncate" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </span>
                      <div className="flex flex-wrap gap-2 items-center mt-1">
                        <span className="text-lg font-mono font-semibold text-primary" data-testid={`text-product-price-${product.id}`}>
                          {formatPHP(product.price)}
                        </span>
                        <Badge variant="outline" className="gap-1 text-xs">
                          <Package className="w-3 h-3" />
                          Stock: {product.stockQuantity || 0}
                        </Badge>
                        {product.expirationDate && (
                          <Badge variant="outline" className="gap-1 text-xs">
                            <Calendar className="w-3 h-3" />
                            Exp: {formatDate(product.expirationDate)}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4 shrink-0">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleEdit(product)}
                      data-testid={`button-edit-${product.id}`}
                      className="transition-all duration-200 hover:scale-110"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setDeletingProduct(product)}
                      data-testid={`button-delete-${product.id}`}
                      className="transition-all duration-200 hover:bg-destructive hover:text-destructive-foreground hover:scale-110"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
              Edit Product
            </DialogTitle>
            <DialogDescription>
              Update the product details below
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label htmlFor="edit-name" className="text-sm font-medium">
                Product Name
              </label>
              <Input
                id="edit-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Product name"
                data-testid="input-edit-name"
                className="transition-all duration-200"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-price" className="text-sm font-medium">
                Price (PHP)
              </label>
              <Input
                id="edit-price"
                type="number"
                step="0.01"
                min="0"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                placeholder="0.00"
                className="font-mono transition-all duration-200"
                data-testid="input-edit-price"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-stock" className="text-sm font-medium">
                Stock Quantity
              </label>
              <Input
                id="edit-stock"
                type="number"
                min="0"
                step="1"
                value={editStock}
                onChange={(e) => setEditStock(e.target.value)}
                placeholder="0"
                className="transition-all duration-200"
                data-testid="input-edit-stock"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="edit-expiration" className="text-sm font-medium">
                Expiration Date (Optional)
              </label>
              <Input
                id="edit-expiration"
                type="date"
                value={editExpiration}
                onChange={(e) => setEditExpiration(e.target.value)}
                className="transition-all duration-200"
                data-testid="input-edit-expiration"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditingProduct(null)}
              data-testid="button-cancel-edit"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              disabled={updateMutation.isPending}
              data-testid="button-save-edit"
              className="transition-all duration-200"
            >
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingProduct} onOpenChange={() => setDeletingProduct(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{deletingProduct?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              data-testid="button-confirm-delete"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
