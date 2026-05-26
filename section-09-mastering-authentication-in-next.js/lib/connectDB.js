import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // check if DB already connected!
    if(mongoose.connection.readyState === 1) {
      return;
    }

    await mongoose.connect(process.env.DB_URI)
      .then(() => console.log("Database connection successful!"))
      .catch((err) => {
        throw(err);
      });

  } catch(err) {
    console.log(err);
    console.log("Database connection failed!");
    process.exit(1); //stop node process
  }
}