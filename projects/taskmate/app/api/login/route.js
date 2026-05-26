import { getLoggedInUser, getSignedCookie } from "@/lib/auth";
import connectDB from "@/lib/connectDB";
import Session from "@/models/sessionModel";
import User from "@/models/userModel";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";

export async function POST(request) {
  try {
    await connectDB();

    const sessionUser = await getLoggedInUser();
    if(sessionUser) {
      throw { message: "User already logged in!", status: 400 };
    }

    const { username, password } = await request.json();
    
    if(!username || username.length === 0){
      throw { message: "Invalid username or password!", status: 401 }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^1[3-9]\d{8}$/; // valid: 1686183665

    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)) {
      if(!emailRegex.test(username)) throw { message: "Please enter a valid email address!", status: 400 };
    } 
    
    if(/^1[3-9]\d{8}$/.test(username)) {
      if(!mobileRegex.test(username)) throw { message: "Please enter a valid mobile address!", status: 400 };
    }

    if(!password || password.trim().length === 0){
      throw { message: "Invalid username or password!", status: 400 }
    }

    const user = await User.findOne({
      $or: [
        { phone_number: username },
        { email_address: username }
      ]
    }).select("+password");

    if(!user) {
      throw { message: "Invalid username or password!", status: 400 }
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if(!isValidPassword) {
      throw { message: "Invalid username or password!", status: 400 }
    }

    // count total sessions of the user
    const sessionCount = await Session.countDocuments({ user_id:  user._id});

    // check if user has more than two session then delete very old one
    if(sessionCount >= 2) {
      await Session.findOneAndDelete(
        { user_id: user._id },
        { sort: { createdAt: 1 } }  // very first item will be sorted and deleted
      );
    }

    const session = await Session.create({ user_id: user._id });
    if(!session) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    const cookieStore = await cookies();
    cookieStore.set("sid", getSignedCookie(session.id), {
      httpOnly: true,
      maxAge: 60 * 60 * 24 // 1 day
    })

    return Response.json(
      {
        success: true,
        user,
        message: "User logged in successfully!"
      },
      {
        status: 200
      }
    )

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message:error.message }), {
      status: error.status,
      headers: {
        "Content-Type": "application/json"
      }
    }); 
  } 
}