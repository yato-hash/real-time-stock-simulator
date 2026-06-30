import { pgTable, text, timestamp, varchar, uniqueIndex, decimal, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// 1. WATCHLISTS TABLE
// Tracks what assets users are actively monitoring
export const watchlists = pgTable('watchlists', {
  id: varchar('id', { length: 191 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text('user_id').notNull(),
  symbol: varchar('symbol', { length: 10 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  // Prevents a user from adding the same stock to their watchlist twice
  userSymbolIdx: uniqueIndex('user_symbol_idx').on(table.userId, table.symbol),
}));

// 2. PAPER TRADING LEDGER TABLE
// Records transactional buys and sells with strict numeric scales
export const paperTrades = pgTable('paper_trades', {
  id: varchar('id', { length: 191 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text('user_id').notNull(),
  symbol: varchar('symbol', { length: 10 }).notNull(),
  sector: varchar('sector', { length: 50 }).notNull().default('Unknown'), // For our Risk Thermometer
  orderType: varchar('order_type', { length: 4 }).notNull(), // 'BUY' or 'SELL'
  quantity: decimal('quantity', { precision: 10, scale: 4 }).notNull(),
  executionPrice: decimal('execution_price', { precision: 10, scale: 2 }).notNull(),
  executedAt: timestamp('executed_at').defaultNow().notNull(),
});

// 3. AI EARNINGS SCORECARDS TABLE
// Caches AI-translated earnings metrics to reduce API compute overhead
export const earningsScorecards = pgTable('earnings_scorecards', {
  id: varchar('id', { length: 191 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
  symbol: varchar('symbol', { length: 10 }).notNull(),
  quarter: varchar('quarter', { length: 10 }).notNull(), // e.g., 'Q1 2026'
  beatEstimates: boolean('beat_estimates').notNull(),
  profitGrew: boolean('profit_grew').notNull(),
  debtReduced: boolean('debt_reduced').notNull(),
  aiSummary: text('ai_summary').notNull(),
  reportedAt: timestamp('reported_at').defaultNow().notNull(),
}, (table) => ({
  symbolQuarterIdx: uniqueIndex('symbol_quarter_idx').on(table.symbol, table.quarter),
}));


export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_userId_idx").on(table.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("account_userId_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));
