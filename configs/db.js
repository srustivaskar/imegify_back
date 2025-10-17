import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI); // no options needed
    mongoose.connection.on("connected", () =>
      console.log("Database Connected")
    );
  } catch (error) {
    console.error("DB Connection Error:", error.message);
  }
};

export default connectDB;
