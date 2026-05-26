import { connectDB } from "@/lib/connectDB";
import User from "@/models/userModel";
import bcrypt from "bcrypt";

export async function POST(request) {
  await connectDB();

  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ isAdmin: true });
    if (existingAdmin) {
      throw { message: "Admin user already exists!", status: 409 };
    }

    const adminData = {
      name: "Admin User",
      email: "nasiruddinshiplu@gmail.com",
      mobile: "+8801686183665",
      password: "Admin@1234",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
      isAdmin: true
    };

    // Hash the password
    const hashedPassword = await bcrypt.hash(adminData.password, 10);
    adminData.password = hashedPassword;

    const admin = await User.create(adminData);
    
    return Response.json(
      { 
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          mobile: admin.mobile,
          avatar: admin.avatar,
          isAdmin: admin.isAdmin
        },
        message: "Admin user created successfully!" 
      }, 
      { status: 201 }
    );

  } catch (error) {
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
