import { connectDB } from "@/lib/connectDB";
import getLoggedInUser from "@/lib/getLoggedInUser";
import User from "@/models/userModel";
import { access, mkdir, unlink, writeFile } from "fs/promises";
import path, { join } from "path";

export async function PUT(request, { params }) {

  try {
    await connectDB();
   
    const user = await getLoggedInUser();
    if(!user) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    const { id } = await params;

    // compare session's userId and params id 
    if(user._id.toString() !== id) {
      throw { message: "Unauthorized access, please login!", status: 401 }
    }

    // 1. Get the actual FormData object (DON'T destructure with {})
    const data = await request.formData(); 
    
    // 2. Extract your fields using .get()
    const name = data.get("name");
    const email = data.get("email");
    const mobile = data.get("mobile");
    const file = data.get("avatar"); // This will be the File object

    // console.log("Received:", { name, email, mobile, avatarName: avatar?.name });
    
    
    // Validate inputs
    if (!name || !email || !mobile) {
      throw { message: "Name and email are required", status: 400 }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!email || email.trim() === "" || !emailRegex.test(email)) {
      throw {message: "Please enter a valid email address!", status: 422};
    }

    const mobileRegex = /^(?:\+88)(01[3-9]\d{8})$/;
    if(!mobile || mobile.trim() === "" || isNaN(mobile) || !mobileRegex.test(mobile) || mobile.trim().length > 15 || mobile.trim().length < 10) {
      throw {message: "Please enter a valid mobile number!", status: 422};
    }

    // Check if email is already taken by another user
    const existingEmail = await User.findOne({ email, _id: { $ne: user._id } });
    if (existingEmail) {
      throw { message: "Email is already in use", status: 400 }
    }
    const existingMobile = await User.findOne({ mobile, _id: { $ne: user._id } });
    if(existingMobile) {
      throw {message: "Mobile number already in use!", status: 400};
    }

    let avatarPath = "";
    if (file && typeof file !== "string") {
      const bytes =  await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Create a unique filename
      const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");
      const uploadDir = path.join(process.cwd(), "public/uploads");
      
      // Ensure the directory exists  
      await mkdir(uploadDir, { recursive: true });

      const filePath = path.join(uploadDir, filename);
      await writeFile(filePath, buffer);

      // This path will be saved in the database
      avatarPath  = `/uploads/${filename}`;
    }
    

    // Update user
    const updatedData = { name, email, mobile };
    if(avatarPath) updatedData.avatar = avatarPath;

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      updatedData,
      { new: true, runValidators: true }
    );

    // if image is changed then delete previous image
    if(updatedUser.avatar && updatedUser.avatar !== user?.avatar && user?.avatar) {
      const filePath = join(process.cwd(), 'public', user.avatar);
      // Check if the file actually exists before trying to delete
      await access(filePath);
      await unlink(filePath);
    }

    return Response.json(
      {
        user: updatedUser,
        message: "Profile updated successfully!"
      },
      {
        status: 200
      }
    );

  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ message: error.message }), {
      status: error.status || 500,
      headers: {
        "Content-type": "application/json"
      }
    });
  }
}