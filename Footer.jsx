import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, MapPin } from "lucide-react";

export default function Footer() {
  const [, setLocation] = useLocation();

  return (
    <footer className="border-t bg-background mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Jhocson Street, Sampaloc Manila, Philippines</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/admin-login")}
              data-testid="button-admin-access"
            >
              <Shield className="w-4 h-4 mr-2" />
              Admin
            </Button>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground" data-testid="text-footer">
              © {new Date().getFullYear()} CHAPI Product Inventory System. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
