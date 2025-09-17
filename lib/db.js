
import mongoose from 'mongoose';

const uri = "mongodb+srv://khamars_db_user:VtUj32WLVTtztoZi@cluster0.uvao32s.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

export async function dbConnect() {
  if (mongoose.connection.readyState >= 1) return;
  return mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
}
