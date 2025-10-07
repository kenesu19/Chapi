import { sql } from "drizzle-orm";
import { pgTable, text, varchar, numeric, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  stockQuantity: integer("stock_quantity").notNull().default(0),
  expirationDate: timestamp("expiration_date"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(1, "Product name is required").trim(),
  price: z.string().min(1, "Price is required").refine((val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num > 0;
  }, "Price must be a positive number"),
  stockQuantity: z.number().int().min(0, "Stock quantity must be at least 0"),
  expirationDate: z.string().optional().transform((val) => {
    if (!val) return undefined;
    return new Date(val);
  }),
});

export const updateProductSchema = z.object({
  name: z.string().min(1, "Product name is required").trim().optional(),
  price: z.string().refine((val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num > 0;
  }, "Price must be a positive number").optional(),
  stockQuantity: z.number().int().min(0, "Stock quantity must be at least 0").optional(),
  expirationDate: z.string().optional().transform((val) => {
    if (!val) return undefined;
    return new Date(val);
  }),
}).refine((data) => data.name || data.price || data.stockQuantity !== undefined || data.expirationDate, {
  message: "At least one field must be provided",
});
