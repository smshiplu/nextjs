import mongoose from "mongoose";

export default async function connectDB() {

  try {
    if(mongoose.connection.readyState === 1) {
      return;
    }

    await mongoose
      .connect(process.env.DB_URI)
      .then(() => console.log("Database connection successful!"))
      .catch(err => {
        throw(err);
      });

  } catch (error) {
    console.log(error);
    console.log("Database connection error!");
    process.exit(1);
  }
} 