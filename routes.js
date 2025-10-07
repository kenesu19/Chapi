import { createServer } from "http";
import { storage } from "./storage.js";
import { insertProductSchema, updateProductSchema } from "../shared/schema.js";

export async function registerRoutes(app) {
  // Get all products (FIFO order)
  app.get("/api/products", async (_req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // Get products sorted by Binary Search Tree (price order)
  app.get("/api/products/bst-sorted", async (_req, res) => {
    try {
      const products = await storage.getProductsSortedByBST();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch BST sorted products" });
    }
  });

  // Check if product name exists using Hash Table
  app.get("/api/products/check-name/:name", async (req, res) => {
    try {
      const exists = storage.checkDuplicateName(req.params.name);
      res.json({ exists, algorithm: "Hash Table (ASCII % 100)" });
    } catch (error) {
      res.status(500).json({ error: "Failed to check product name" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      
      // Check for duplicate using Hash Table
      const isDuplicate = storage.checkDuplicateName(validatedData.name);
      if (isDuplicate) {
        return res.status(400).json({ 
          error: "Product with this name already exists" 
        });
      }
      
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      if (error.errors) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const validatedData = updateProductSchema.parse(req.body);
      const product = await storage.updateProduct(req.params.id, validatedData);
      
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      res.json(product);
    } catch (error) {
      if (error.errors) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const success = await storage.deleteProduct(req.params.id);
      
      if (!success) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
