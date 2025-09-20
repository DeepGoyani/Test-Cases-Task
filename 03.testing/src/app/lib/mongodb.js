// lib/mongodb.js
import { MongoClient } from 'mongodb';

// lib/mongodb.js
const MONGODB_URI = 'mongodb+srv://deepgoyani77:dg8866595339@nextjs.hwo5zld.mongodb.net/Nextjs';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is required.');
}

let client;
let clientPromise;

if (process.env.NODE_ENV === 'development') {
  // preserve across module reloads
  if (!global._mongoClientPromise) {
    client = new MongoClient(MONGODB_URI);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(MONGODB_URI);
  clientPromise = client.connect();
}

export default clientPromise;
