import mongoose from 'mongoose';


const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://ab42485557_db_user:1234567890@cluster0.x9isl16.mongodb.net/saylani');
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

export default connectDB;