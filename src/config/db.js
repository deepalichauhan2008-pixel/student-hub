import mongoose from 'mongoose';

export async function connectDB(uri) {
  if (!uri) throw new Error('MONGODB_URI is missing. Add it to backend/.env.');
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}
