import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "@/pages/HomePage";
import UserProducts from "@/pages/UserProducts";
import AdminLogin from "@/pages/AdminLogin";
import ProtectedAdminPanel from "@/pages/ProtectedAdminPanel";
import NotFound from "@/pages/not-found";

function Router() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsAdminLoggedIn(true);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
  };

  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/products" component={UserProducts} />
      <Route path="/admin-login">
        <AdminLogin onLoginSuccess={handleLogin} />
      </Route>
      <Route path="/admin">
        <ProtectedAdminPanel
          isAdminLoggedIn={isAdminLoggedIn}
          onLogout={handleLogout}
        />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
