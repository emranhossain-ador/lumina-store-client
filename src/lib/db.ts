import { Db, MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Missing MONGODB_URI in environment");
}

// Reuse one client across hot reloads in development
const globalWithMongo = globalThis as unknown as {
  _mongoClient?: MongoClient;
};

export const client =
  globalWithMongo._mongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  globalWithMongo._mongoClient = client;
}

export const db: Db = client.db("lumina_store");

/**
 * Case-insensitive username matching:
 * "Jane" === "jane"
 */
export const USERNAME_COLLATION = {
  locale: "en",
  strength: 2,
} as const;

let indexPromise: Promise<unknown> | null = null;

/**
 * Creates a unique index on username.
 * This guarantees username uniqueness even during concurrent sign-ups.
 */
export function ensureUsernameIndex(): Promise<unknown> {
  if (!indexPromise) {
    indexPromise = db
      .collection("user")
      .createIndex(
        { username: 1 },
        {
          unique: true,
          collation: USERNAME_COLLATION,
          name: "user_username_unique",
        }
      )
      .catch((err) => {
        indexPromise = null;
        console.error(
          "[mongo] failed to create unique username index:",
          err
        );
      });
  }

  return indexPromise;
}

ensureUsernameIndex();