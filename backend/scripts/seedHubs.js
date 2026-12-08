import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Hub from '../models/Hub.js';

dotenv.config();

const seedHubs = [
  {
    name: 'SwiftParcel Ahmedabad Central',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'SwiftParcel Surat Central',
    city: 'Surat',
    pincode: '395003',
    isOperational: true,
  },
  {
    name: 'SwiftParcel Vadodara Demo',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: false,
  },
];

try {
  await connectDB();

  for (const hub of seedHubs) {
    const now = new Date();
    await Hub.updateOne(
      { name: hub.name, city: hub.city },
      { $setOnInsert: { ...hub, createdAt: now, updatedAt: now } },
      { upsert: true, runValidators: true, timestamps: false },
    );
  }

  console.info(`Seeded ${seedHubs.length} demo hubs (existing matching hubs were preserved).`);
} catch (error) {
  console.error(`Hub seeding failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
