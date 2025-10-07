import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ArrowUp, ArrowDown, Clock, History, SortAsc, Search, Package } from "lucide-react";

const formatPHP = (price) => {
  const numPrice = parseFloat(price) || 0;
  return `PHP ${numPrice.toFixed(2)}`;
};

const getStockStatus = (stockQuantity) => {
  const stock = stockQuantity || 0;
  if (stock === 0) {
    return { label: "Out of Stock", variant: "destructive", color: "bg-red-500" };
  } else if (stock <= 10) {
    return { label: "Low Stock", variant: "secondary", color: "bg-yellow-500" };
  } else {
    return { label: "In Stock", variant: "default", color: "bg-green-500" };
  }
};

// Bubble Sort Algorithm - Ascending (Low to High)
const bubbleSortAscending = (arr) => {
  const sorted = [...arr];
  const n = sorted.length;
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (sorted[j].price > sorted[j + 1].price) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  
  return sorted;
};

// Bubble Sort Algorithm - Descending (High to Low)
const bubbleSortDescending = (arr) => {
  const sorted = [...arr];
  const n = sorted.length;
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (sorted[j].price < sorted[j + 1].price) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  
  return sorted;
};

// Bubble Sort Algorithm - Alphabetical A-Z
const bubbleSortAlphabetical = (arr) => {
  const sorted = [...arr];
  const n = sorted.length;
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (sorted[j].name.toLowerCase() > sorted[j + 1].name.toLowerCase()) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  
  return sorted;
};

// Quick Sort Algorithm - Sort by Stock Status
// Priority: In Stock (stock > 10) -> Low Stock (0 < stock <= 10) -> Out of Stock (stock === 0)
const getStockPriority = (stockQuantity) => {
  const stock = stockQuantity || 0;
  if (stock === 0) return 3; // Out of Stock - lowest priority
  if (stock <= 10) return 2; // Low Stock - medium priority
  return 1; // In Stock - highest priority
};

const quickSortByStock = (arr) => {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const pivotPriority = getStockPriority(pivot.stockQuantity);
  
  const left = arr.filter(item => getStockPriority(item.stockQuantity) < pivotPriority);
  const middle = arr.filter(item => getStockPriority(item.stockQuantity) === pivotPriority);
  const right = arr.filter(item => getStockPriority(item.stockQuantity) > pivotPriority);
  
  return [...quickSortByStock(left), ...middle, ...quickSortByStock(right)];
};

export default function UserProductTable({ products }) {
  const [sortBy, setSortBy] = useState("latest");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter products based on search query
  let filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  let sortedProducts = [];

  if (sortBy === "price-asc") {
    sortedProducts = bubbleSortAscending(filteredProducts);
  } else if (sortBy === "price-desc") {
    sortedProducts = bubbleSortDescending(filteredProducts);
  } else if (sortBy === "alphabetical") {
    sortedProducts = bubbleSortAlphabetical(filteredProducts);
  } else if (sortBy === "stock-status") {
    // Sort by stock status: In Stock -> Low Stock -> Out of Stock
    sortedProducts = quickSortByStock(filteredProducts);
  } else if (sortBy === "latest") {
    // Latest products first (default view - newest at top based on createdAt)
    sortedProducts = [...filteredProducts].sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateB - dateA;
    });
  } else if (sortBy === "oldest") {
    // Oldest products first (based on createdAt)
    sortedProducts = [...filteredProducts].sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateA - dateB;
    });
  }

  return (
    <Card className="shadow-lg hover:shadow-xl transition-all duration-300 scale-in">
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-xl gradient-text">
                Available Products
              </CardTitle>
              <p className="text-sm text-muted-foreground slide-up">
                Browse our current inventory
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
                data-testid="input-search-products"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={sortBy === "stock-status" ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy("stock-status")}
                data-testid="button-sort-stock-status"
                className="transition-all duration-200 hover:scale-105"
              >
                <Package className="w-4 h-4 mr-2" />
                Stock Status
              </Button>
              <Button
                variant={sortBy === "alphabetical" ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy("alphabetical")}
                data-testid="button-sort-alphabetical"
                className="transition-all duration-200 hover:scale-105"
              >
                <SortAsc className="w-4 h-4 mr-2" />
                A-Z
              </Button>
              <Button
                variant={sortBy === "price-asc" ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy("price-asc")}
                data-testid="button-sort-price-asc"
                className="transition-all duration-200 hover:scale-105"
              >
                <ArrowUp className="w-4 h-4 mr-2" />
                Price: Low to High
              </Button>
              <Button
                variant={sortBy === "price-desc" ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy("price-desc")}
                data-testid="button-sort-price-desc"
                className="transition-all duration-200 hover:scale-105"
              >
                <ArrowDown className="w-4 h-4 mr-2" />
                Price: High to Low
              </Button>
              <Button
                variant={sortBy === "latest" ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy("latest")}
                data-testid="button-sort-latest"
                className="transition-all duration-200 hover:scale-105"
              >
                <Clock className="w-4 h-4 mr-2" />
                Latest Product
              </Button>
              <Button
                variant={sortBy === "oldest" ? "default" : "outline"}
                size="sm"
                onClick={() => setSortBy("oldest")}
                data-testid="button-sort-oldest"
                className="transition-all duration-200 hover:scale-105"
              >
                <History className="w-4 h-4 mr-2" />
                Oldest Product
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {sortedProducts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No products available</p>
            <p className="text-sm mt-2">Products will appear here once added</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-xs font-semibold uppercase text-muted-foreground">
                    Product Name
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-semibold uppercase text-muted-foreground">
                    Stock Status
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold uppercase text-muted-foreground">
                    <div className="flex items-center justify-end gap-1">
                      Price
                      {sortBy === "price-asc" && <ArrowUp className="w-3 h-3" />}
                      {sortBy === "price-desc" && <ArrowDown className="w-3 h-3" />}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((product, index) => {
                  const stockStatus = getStockStatus(product.stockQuantity);
                  const isOutOfStock = product.stockQuantity === 0;
                  return (
                    <tr
                      key={product.id}
                      className={`border-b hover-elevate transition-all duration-200 slide-up ${isOutOfStock ? 'opacity-40' : ''}`}
                      data-testid={`row-product-${product.id}`}
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      <td className="py-4 px-4 font-medium" data-testid={`text-name-${product.id}`}>
                        {product.name}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${stockStatus.color}`}></div>
                          <Badge 
                            variant={stockStatus.variant}
                            className="text-xs"
                            data-testid={`badge-stock-${product.id}`}
                          >
                            {stockStatus.label}
                          </Badge>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-2xl font-mono font-semibold text-primary" data-testid={`text-price-${product.id}`}>
                          {formatPHP(product.price)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
