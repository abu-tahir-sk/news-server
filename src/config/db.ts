import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        // .env ফাইল থেকে URI নিয়ে MongoDB এর সাথে কানেক্ট করা
        const conn = await mongoose.connect(process.env.MONGODB_URI as string);
        console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
    } catch (error: any) {
        console.error(` MongoDB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;