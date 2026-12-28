import { MongoClient } from "mongodb"

const globalForMongo = globalThis as typeof globalThis & {
  __velourMongoClient?: MongoClient
  __velourMongoConnectPromise?: Promise<MongoClient>
}

export function getMongoClient(): MongoClient {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error("MONGODB_URI is not configured")
  }

  if (!globalForMongo.__velourMongoClient) {
    globalForMongo.__velourMongoClient = new MongoClient(uri, {
      maxIdleTimeMS: 10000,
      serverSelectionTimeoutMS: 5000,
    })
  }

  return globalForMongo.__velourMongoClient
}

export async function ensureMongoConnected(): Promise<MongoClient> {
  const client = getMongoClient()
  if (!globalForMongo.__velourMongoConnectPromise) {
    globalForMongo.__velourMongoConnectPromise = client.connect().catch((err) => {
      globalForMongo.__velourMongoConnectPromise = undefined
      throw err
    })
  }
  return globalForMongo.__velourMongoConnectPromise
}

export function getMongoDb() {
  const client = getMongoClient()
  const dbName = process.env.MONGODB_DB_NAME || "velourcomb"
  return client.db(dbName)
}
