import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertProductSchema } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

export default function ProductForm({ onSubmit, isPending = false }) {
  const form = useForm({
    resolver: zodResolver(insertProductSchema),
    defaultValues: {
      name: "",
      price: "",
      stockQuantity: 0,
      expirationDate: "",
    },
  });

  const handleSubmit = (data) => {
    onSubmit(data);
    form.reset({
      name: "",
      price: "",
      stockQuantity: 0,
      expirationDate: "",
    });
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-all duration-300 scale-in">
      <CardHeader>
        <CardTitle className="text-xl gradient-text">
          Add New Product
        </CardTitle>
        <p className="text-sm text-muted-foreground slide-up">
          Add products to your inventory
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Fish, Rice, Chicken"
                      {...field}
                      data-testid="input-product-name"
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary placeholder:opacity-50"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price (PHP)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="e.g., 20.00, 35.50, 30.25"
                      className="font-mono transition-all duration-200 focus:ring-2 focus:ring-primary placeholder:opacity-50"
                      {...field}
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value);
                      }}
                      data-testid="input-product-price"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="stockQuantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Stock Quantity</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="e.g., 50"
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary placeholder:opacity-50"
                      {...field}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 0;
                        field.onChange(value);
                      }}
                      data-testid="input-product-stock"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="expirationDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expiration Date (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      className="transition-all duration-200 focus:ring-2 focus:ring-primary"
                      {...field}
                      data-testid="input-product-expiration"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
              disabled={isPending}
              data-testid="button-add-product"
            >
              <Plus className="w-4 h-4 mr-2" />
              {isPending ? "Adding..." : "Add Product"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
