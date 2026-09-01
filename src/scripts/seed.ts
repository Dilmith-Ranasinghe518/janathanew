import mongoose from 'mongoose';
import Part from '../models/Part';
import VehicleModel from '../models/VehicleModel';
import { initialParts, initialVehicleModels } from '../lib/seedData';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://admin:Cj1fYopndjY6fCmz@cluster0.z3zgd.mongodb.net/janathanew?retryWrites=true&w=majority&appName=cluster0';

async function seed() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI, { dbName: 'janathanew' });
  console.log('Connected!');

  console.log('Clearing old collections...');
  await Part.deleteMany({});
  await VehicleModel.deleteMany({});

  console.log('Inserting Vehicle Models...');
  const modelsResult = await VehicleModel.insertMany(initialVehicleModels);
  console.log(`Inserted ${modelsResult.length} vehicle models.`);

  console.log('Inserting Genuine Parts...');
  const partsResult = await Part.insertMany(initialParts);
  console.log(`Inserted ${partsResult.length} genuine spare parts.`);

  console.log('Database seeding completed successfully!');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
