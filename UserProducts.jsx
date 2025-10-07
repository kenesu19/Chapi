import { useQuery } from "@tanstack/react-query";
import UserProductTable from "@/components/UserProductTable";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function UserProducts() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/products"],
  });

  return (
    <div className="min-h-screen bg-background flex flex-col page-transition">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
            Product Inventory
          </h1>
          <p className="text-muted-foreground">
            Browse our complete product catalog with advanced sorting options
          </p>
        </div>
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-muted-foreground">Loading products...</p>
          </div>
        ) : (
          <UserProductTable products={products} />
        )}
      </main>

      <Footer />
    </div>
  );
}
