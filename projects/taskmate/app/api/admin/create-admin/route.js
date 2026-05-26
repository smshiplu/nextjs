import connectDB from "@/lib/connectDB";
import User from "@/models/userModel";
import bcrypt from "bcrypt";

export async function POST(request) {
  await connectDB();
  try {
    // check if admin user already exist
    const isAdminExist = await User.findOne({ isAdmin: true });
    
    if(isAdminExist) {
      throw { message: "Admin user already exists!", status: 409 }
    }

    const adminData = {
      full_name: "Admin User",
      email_address: "nasiruddinshiplu@gmail.com",
      country_code: "+880",
      phone_number: "1686183665",
      password: "Admin@1234",
      avatar: "",
      isAdmin: true,
      createdAt: Date.now()
    }

    const hashedPassword = await bcrypt.hash(adminData.password, 10);
    adminData.password = hashedPassword;

    const admin = await User.create(adminData);
    if(!admin) {
      throw { message: "Something went wrong!", status: 400 }
    }

    delete admin.password;

    return Response.json(
     {
        admin : {
          full_name: admin.full_name,
          email_address: admin.email_address,
          country_code: admin.country_code,
          phone_number: admin.phone_number,
          avatar: admin.avatar,
          isAdmin: admin.isAdmin,
          createdAt: admin.createdAt,
          _id: admin._id,
        },
        message: "Admin user created successfully!"
     },
     {
        status: 201
     }
    )

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), 
      {
        status: error.status,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
}