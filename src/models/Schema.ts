import {
  boolean,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';

export const counterSchema = pgTable('counter', {
  id: serial('id').primaryKey(),
  count: integer('count').default(0),
  updatedAt: timestamp('updated_at', { mode: 'date' })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
  createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
});

export const cabinetConfigSchema = pgTable('cabinet_config', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 256 }).notNull(),
  name: varchar('name', { length: 256 }).notNull().default('未命名橱柜'),
  width: real('width').notNull().default(800),
  height: real('height').notNull().default(2000),
  depth: real('depth').notNull().default(400),
  material: varchar('material', { length: 64 }).notNull().default('solid_oak'),
  colorHex: varchar('color_hex', { length: 7 }).notNull().default('#8B4513'),
  finishType: varchar('finish_type', { length: 64 }).notNull().default('matte'),
  doorStyle: varchar('door_style', { length: 64 }).notNull().default('glass_door'),
  doorCount: integer('door_count').notNull().default(2),
  shelves: jsonb('shelves').$type<number[]>().notNull().default([0.25, 0.5, 0.75]),
  panelThickness: real('panel_thickness').notNull().default(18),
  isPublic: boolean('is_public').notNull().default(false),
  shareToken: varchar('share_token', { length: 64 }),
  screenshotUrl: text('screenshot_url'),
  updatedAt: timestamp('updated_at', { mode: 'date' })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
  createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
});
