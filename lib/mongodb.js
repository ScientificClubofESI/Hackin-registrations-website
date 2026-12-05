import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

let clientPromise;

/**
 * Returns a cached MongoClient promise to reuse connections across Server Actions.
 */
export function getMongoClient() {
  if (!uri) {
    throw new Error("Missing MONGODB_URI environment variable.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    if (!clientPromise) {
      const client = new MongoClient(uri);
      clientPromise = client.connect();
    }
  }

  return clientPromise;
}
