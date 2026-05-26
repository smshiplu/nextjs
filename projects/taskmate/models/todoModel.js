import mongoose, { Schema } from "mongoose";

// Check if Todo model already exists or create new one
const Todo = mongoose.models.Todo || mongoose.model("Todo", {
  text: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false,
    required: true
  },
  user_id: {
    type: Schema.Types.ObjectId,
    required: true
  },
  cratedAt: {
    type: String,
    default: Date.now()
  }
});

export default Todo;