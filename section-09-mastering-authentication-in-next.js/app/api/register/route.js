import { connectDB } from "@/lib/connectDB";
import User from "@/models/userModel";

import bcrypt from "bcrypt";

export async function POST(request) {
  await connectDB();

  const userData = await request.json();

  try {
    if(!userData.name || userData.name.trim() === "" || userData.name.trim().length > 15) {
      throw {message: "Please enter a valid user name!", status: 400};
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!userData.email || userData.email.trim() === "" || !emailRegex.test(userData.email)) {
      throw {message: "Please enter a valid email address!", status: 422};
    }

    const existingEmail = await User.findOne({ email: userData.email });
    if(existingEmail) {
      throw {message: "Email address already in use!", status: 409};
    }

    // const mobileRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/; // valid: 01711223344, 8801711223344, +8801711223344
    // const mobileRegex = /^01[3-9]\d{8}$/; // valid: 01686183665

    const mobileRegex = /^(?:\+88)(01[3-9]\d{8})$/; // valid: +8801686183665

    const userMobile = `${userData.countryCode}${userData.mobile}`;
  
    if(!userMobile || userMobile.trim() === "" || isNaN(userMobile) || !mobileRegex.test(userMobile) || userMobile.trim().length > 15 || userMobile.trim().length < 10) {
      throw {message: "Please enter a valid mobile number!", status: 422};
    }

    const existingMobile = await User.findOne({ mobile: userMobile });
    if(existingMobile) {
      throw {message: "Mobile number already in use!", status: 409};
    }
    userData.mobile = userMobile;

    if(!userData.password || userData.password.trim() === "" || userData.password.trim().length < 6) {
      throw {message: "Please enter minimum 6 character long password!", status: 400};
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    userData.password = hashedPassword;

    const {_id: id, name, email, mobile } = await User.create(userData).select("-password");
    const user = { id, name, email, mobile };

    // return Response.json(user, 
    //   { status: 201 },
    //   {message: "User created successfully!"}
    // );
    
    return Response.json(
      { 
        user: user, 
        message: "User created successfully!" 
      }, 
      { status: 201 }
    );

  } catch (error) {
    return new Response(JSON.stringify({message: error.message}), {
      status: error.status,
      headers: { "Content-Type": "application/json" }
    });
  }
}