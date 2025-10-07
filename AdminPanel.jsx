import { useQuery, useMutation } from "@tanstack/react-query";
import ProductForm from "@/components/ProductForm";
import AdminProductList from "@/components/AdminProductList";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { LogOut } from "lucide-react";

export default function AdminPanel({ onLogout }) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/products"],
  });

  const addProductMutation = useMutation({
    mutationFn: async (product) => {
      return await apiRequest("POST", "/api/products", product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Product added",
        description: "The product has been successfully added.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to add product. Please try again.",
      });
    },
  });

  const handleLogout = () => {
    onLogout();
    setLocation("/products");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                Admin Panel
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage your product inventory and add new items
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-muted-foreground">Loading...</p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <ProductForm
                onSubmit={(product) => addProductMutation.mutate(product)}
                isPending={addProductMutation.isPending}
              />
            </div>
            <div>
              <AdminProductList products={products} />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
