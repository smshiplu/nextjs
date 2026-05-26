import mongoose, { Schema } from "mongoose";

// Check if Todo model already exists or create new one
const Todo = mongoose.models.Todo || mongoose.model("Todo", {
  text: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    required: true,
    default: false
  },
  userId: {
    type: Schema.Types.ObjectId,
    required: true
  }
});

export default Todo;