import { boolean, integer, jsonb, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

import Script from "next/script";


export const Users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    imageUrl: varchar('image_url', { length: 500 }), 
    subscription: boolean('subscription').default(false),
    credits: integer('credits').default(30),
    // Halkan si fudud u qor:
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});
export const VideoData = pgTable('videoData', {
    id: serial('id').primaryKey(),
    videoTitle: varchar('videoTitle').notNull(), 
    Script: jsonb('script').notNull(), 
    audioFileUrl: varchar('audioFileUrl').notNull(),
    captions: jsonb('captions').notNull(),
    imageList: varchar('imageList').array(),
    createdBy: varchar('createdBy').notNull()
});