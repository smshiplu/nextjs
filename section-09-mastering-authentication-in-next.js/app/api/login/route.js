import { connectDB } from "@/lib/connectDB";
import { signedCookie } from "@/lib/getLoggedInUser";
import Session from "@/models/sessionModel";
import User from "@/models/userModel";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";

export async function POST(request) {
  try {
    await connectDB();
    const userData = await request.json();
    
    // check if user exists in DB
    const user = await User.findOne({
      $or: [
        { email: userData.username },
        { mobile: userData.username }
      ]
    }).select("+password");

    if (!user) {
      throw {message: "Invalid username or password!", status: 500};
    }

    const isValidUser = await bcrypt.compare(userData.password, user.password);

    if (!isValidUser) {
      throw {message: "Invalid username or password!", status: 500};
    }

    // const hashedUserId = crypto
    //   .createHash("sha256")
    //   .update(String(user._id))
    //   .digest("hex");
    // user._id = hashedUserId;

    // hash userId using crypto
    // const signature = createHmac("sha256", process.env.COOKIE_SECRET).update(user.id).digest("hex");
    // const signedUserId = `${user.id}.${signature}`;

    // keep only the latest two sessions per user
    const sessionCount = await Session.countDocuments({ userId: user._id });

    if (sessionCount >= 2) {
      await Session.findOneAndDelete(
      { userId: user._id },
      { sort: { createdAt: 1 } } // very first item will be sorted and deleted
      );
    }
    

    // store session in DB
    const session = await Session.create({userId: user._id})
    
    if(!session) {
      throw {message: "Invalid username or password!", status: 500};
    }
    
    // set cookie 
    const cookieStore = await cookies();
    cookieStore.set("sid", signedCookie(session.id), {
      httpOnly: true,
      maxAge: (60 * 60 * 24) // 1 day
    });

    // delete user.password;

    return Response.json(
      {
        user: user,
        message: "Login successful!"
      },
      {
        status: 200
      }
    );

  } catch (error) {
    // console.error(error);
    return new Response(JSON.stringify({message: error.message}), {
      status: error.status,
      headers: { "Content-Type": "application/json" }
    });
  }
}
