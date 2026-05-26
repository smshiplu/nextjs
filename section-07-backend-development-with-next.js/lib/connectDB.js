import mongoose from "mongoose";

const DB_URI = "mongodb://localhost:27017/todosWithNextJs";

export const connectDB = async () => {
  try {
    // check if DB already connected!
    if(mongoose.connection.readyState === 1) {
      return;
    }

    await mongoose.connect(DB_URI)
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