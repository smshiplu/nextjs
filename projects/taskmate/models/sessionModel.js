import mongoose, { Schema } from "mongoose";

const Session = mongoose.models.Session || mongoose.model("Session", {
  user_id: {
    type: Schema.Types.ObjectId,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    expires: 3600 * 24 // 1 day
  }
});

export default Session;