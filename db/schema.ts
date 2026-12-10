import { pgTable, integer, text, timestamp } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export const collections = pgTable("collections", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    name: text().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const items = pgTable("items", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    collectionId: integer("collection_id").references(() => collections.id, {
        onDelete: "set null",
    }),
    type: text().notNull(),
    title: text().notNull(),
    url: text(),
    notes: text(),
    secret: text(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});