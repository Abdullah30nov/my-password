import mongoose from "mongoose";

const uri = process.env.MONGODB_URI as string;
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
let cached = (global as any).mongoose || { conn: null, promise: null };
(global as any).mongoose = cached;

export async function connectDB() {
  if (!uri) throw new Error("MONGODB_URI .env mein set nahi hai");
  if (cached.conn) return cached.conn;
  cached.promise ||= mongoose.connect(uri);
  cached.conn = await cached.promise;
  return cached.conn;
}