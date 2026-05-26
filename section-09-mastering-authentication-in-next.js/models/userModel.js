import mongoose from "mongoose";

const User = mongoose.models.User || mongoose.model("User", {
  name: {
    type: String,
    trim: [true, 'Full name is required'],
    required: true
  },
  email: {
    type: String,
    required: [true, 'Email address is required'],
    unique: true, 
    lowercase: true,
    trim: true, 
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
  },
  mobile: {
    type: String, // Use String, not Number
    required: [true, "Mobile number required"],
    trim: true, // Removes whitespace
    unique: true, // Ensures unique phone numbers
    match: [/^(?:\+88)(01[3-9]\d{8})$/, "Please fill a valid mobile number"] // 10-15 digits
  },
  password: {
    type: String, 
    required: [true, 'Password is required'], 
    select: false // Excludes from default query results
  },
  createdAt: {
    type: String,
    default: Date.now()
  },
  avatar: {
    type: String,
    default: ""
  },
  isAdmin: {
    type: Boolean,
    default: false
  }
});

export default User;