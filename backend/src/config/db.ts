import mongoose from 'mongoose';
import { env } from './env';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(env.MONGO_URI, {
            // Each API replica keeps its own pool; size it per instance
            maxPoolSize: 20,
            serverSelectionTimeoutMS: 10000,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error: any) {
        console.error(`MongoDB connection error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;
