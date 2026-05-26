import { getLoggedInUser } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import User from "@/models/userModel";
import bcrypt from "bcrypt";
export async function POST(request) {
  try {
    await connectDB();
    
    const loggedInUser = await getLoggedInUser();
    if(loggedInUser) {
      throw { message: "User already registered, please login!", status: 400 }
    }

    const userData = await request.json();
    // validations
    if(!userData.full_name || userData.full_name.trim() === "" || userData.full_name.trim().length > 15) {
      throw {message: "Please enter a valid Fullname!", status: 400};
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!userData.email_address || userData.email_address.trim() === "" || !emailRegex.test(userData.email_address)) {
      throw {message: "Please enter a valid email address!", status: 422};
    }

    const existingEmail = await User.findOne({ email_address: userData.email_address });
    if(existingEmail) {
      throw {message: "Email address already in use!", status: 409};
    }

    const countryCodeRegex = /^(\+880)$/; // valid: +880
    if(!userData.country_code || userData.country_code.trim() === "" || !countryCodeRegex.test(userData.country_code)) {
      throw {message: "Please enter a valid country code!", status: 422};
    }

    // const mobileRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/; // valid: 01711223344, 8801711223344, +8801711223344
    // const mobileRegex = /^01[3-9]\d{8}$/; // valid: 01686183665

    const mobileRegex = /^1[3-9]\d{8}$/; // valid: 1686183665
  
    if(!userData.phone_number || userData.phone_number.trim() === "" || isNaN(userData.phone_number) || !mobileRegex.test(userData.phone_number)) {
      throw {message: "Please enter a valid phone number!", status: 422};
    }

    const existingMobile = await User.findOne({ phone_number: userData.phone_number });
    if(existingMobile) {
      throw {message: "Phone number already in use!", status: 409};
    }


    if(!userData.password || userData.password.trim() === "" || userData.password.trim().length < 6) {
      throw {message: "Please enter minimum 6 character long password!", status: 400};
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    userData.password = hashedPassword;

    const {_id: id, name, email, mobile } = await User.create(userData);
    const user = { id, name, email, mobile };

    if(Object.keys(user).length === 0) {
      throw { message: "There was a server side error!", status: 500 }
    }

    return Response.json(
      {
        success: true,
        user,
        message: "User created successfully!",
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status,
      headers: {
        "Content-Type": "application/json"
      }
    })
  }
}