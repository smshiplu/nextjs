import mongoose from "mongoose";

const User = mongoose.models.User || mongoose.model("User", {
  full_name: {
    type: String,
    trim: true,
    required: [true, "Fullname is a required field!"],
  },
  email_address: {
    type: String,
    required: [true, "Email is a required field!"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address!']
  },
  country_code: {
    type: String,
    require: [true, "Country code is a required field!"],
    trim: true,
    match: [/^(\+880)$/, "Please fill valid country code!"] // +88
  },
  phone_number: {
    type: String,
    required: [true, "Phone number is a required filled!"],
    trim: true,
    unique: true,
    match: [/^1[3-9]\d{8}$/, "Please fill a valid phone number!"] // 1686183665
  },
  password: {
    type: String,
    required: [true, "Password is required!"],
    select: true
  },
  avatar: {
    type: String,
    default: ""
  },
  isAdmin: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: String,
    default: Date.now()
  }
});

export default User;