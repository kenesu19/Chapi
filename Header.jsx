import { Link, useLocation } from "wouter";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="border-b bg-background sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity" data-testid="text-app-title">
                CHAPI
              </h1>
            </Link>
            <nav className="hidden sm:flex items-center gap-2">
              <Link href="/products">
                <Button 
                  variant={location === "/products" ? "default" : "ghost"} 
                  size="sm"
                  data-testid="link-products"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Products
                </Button>
              </Link>
            </nav>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
