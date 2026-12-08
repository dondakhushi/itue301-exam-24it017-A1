import mongoose from 'mongoose';

export default async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not configured.');
  }

  const connection = await mongoose.connect(process.env.MONGO_URI);
  console.info(`MongoDB connected: ${connection.connection.host}`);
  return connection;
}
