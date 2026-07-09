// test-db.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function testConnection() {
  const uri = process.env.MONGODB_URI; 
  console.log("Connecting to:", uri);
  try {
    await mongoose.connect(uri as string);
    console.log("✅ BERHASIL KONEK KE DATABASE!");
    process.exit(0);
  } catch (error) {
    console.error("❌ GAGAL KONEK:", error);
    process.exit(1);
  }
}

testConnection();