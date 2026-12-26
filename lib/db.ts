import { MongoClient } from "mongodb"

const globalForMongo = globalThis as typeof globalThis & {
  __velourMongoClient?: MongoClient
}

export function getMongoClient(): MongoClient {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error("MONGODB_URI is not configured")
  }

  if (!globalForMongo.__velourMongoClient) {
    globalForMongo.__velourMongoClient = new MongoClient(uri)
  }

  return globalForMongo.__velourMongoClient
}

export function getMongoDb() {
  const client = getMongoClient()
  const dbName = process.env.MONGODB_DB_NAME || "velourcomb"
  return client.db(dbName)
}
