import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const properties = pgTable("properties", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  bedrooms: integer("bedrooms").notNull(),
  bathrooms: integer("bathrooms").notNull(),
  area: integer("area").notNull(), // in square meters
  address: text("address").notNull(),
  city: text("city").notNull(),
  propertyType: text("property_type").notNull(), // casa, apartamento, terreno
  status: text("status").notNull().default('available'), // available, sold
  images: text("images").array().notNull(), // array of image URLs/paths
  featured: boolean("featured").notNull().default(false),
});

export const admins = pgTable("admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
}).extend({
  price: z.number().min(0, "Preço deve ser maior que zero"),
  bedrooms: z.number().min(0, "Número de quartos inválido"),
  bathrooms: z.number().min(0, "Número de banheiros inválido"),
  area: z.number().min(1, "Área deve ser maior que zero"),
  images: z.array(z.string()).min(1, "Adicione pelo menos uma imagem"),
});

export const updatePropertySchema = createInsertSchema(properties).omit({
  id: true,
}).partial();

export const insertAdminSchema = createInsertSchema(admins).pick({
  username: true,
  password: true,
});

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type UpdateProperty = z.infer<typeof updatePropertySchema>;
export type Admin = typeof admins.$inferSelect;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;
