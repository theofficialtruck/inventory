import { pgTable, integer, text, timestamp } from "drizzle-orm/pg-core";

export const collections = pgTable("collections", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull(),
    name: text().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const items = pgTable("items", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull(),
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