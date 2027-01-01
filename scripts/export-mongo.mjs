#!/usr/bin/env node
/**
 * Copies every record from the old MongoDB database into a JSON file for `php artisan janatha:import`.
 * Read-only: it never changes MongoDB. The file contains customer details, so it goes to storage/app/private (gitignored).
 *
 *   npm run export:mongo
 */
import fs from 'node:fs';
import path from 'node:path';
import { BSON, MongoClient } from 'mongodb';

const out = path.resolve(process.argv[2] ?? 'storage/app/private/mongo-export.json');
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set in .env');

const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });
try {
  await client.connect();
  const db = client.db('janathanew');
  const data = {};
  for (const { name } of await db.listCollections().toArray()) {
    data[name] = await db.collection(name).find().sort({ _id: 1 }).toArray();
    console.log(`${name}: ${data[name].length}`);
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, BSON.EJSON.stringify(data, { relaxed: true }), { mode: 0o600 });
  console.log(`Saved to ${out}`);
} finally {
  await client.close();
}
