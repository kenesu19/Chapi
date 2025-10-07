import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MapPin, Store, Phone } from "lucide-react";

export default function HomePage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 page-transition">
      <div className="w-full max-w-4xl">
        <Card className="shadow-2xl border-2 border-primary/20 scale-in">
          <CardContent className="p-12 text-center">
            <div className="mb-6 slide-up">
              <div className="inline-block p-4 bg-primary/10 rounded-full mb-4 hover:scale-110 transition-transform duration-300">
                <Store className="w-12 h-12 text-primary" />
              </div>
            </div>
            
            <h1 className="text-8xl font-bold mb-6 gradient-text" data-testid="text-homepage-title">
              CHAPI
            </h1>
            
            <p className="text-2xl font-semibold text-foreground mb-3 slide-up" style={{ animationDelay: "100ms" }}>
              Product Inventory System
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 slide-up" style={{ animationDelay: "150ms" }}>
              Browse our available products
            </p>

            <div className="mb-10 p-6 bg-primary/5 rounded-lg border border-primary/20 hover:border-primary/40 transition-all duration-300 slide-up" style={{ animationDelay: "200ms" }}>
              <div className="flex items-center justify-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Store Location</h3>
              </div>
              <p className="text-muted-foreground">
                Jhocson Street, Sampaloc Manila
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Philippines
              </p>
            </div>

            <Button
              size="lg"
              onClick={() => setLocation("/products")}
              className="text-xl px-12 py-7 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 slide-up"
              style={{ animationDelay: "250ms" }}
              data-testid="button-start"
            >
              START BROWSING
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
