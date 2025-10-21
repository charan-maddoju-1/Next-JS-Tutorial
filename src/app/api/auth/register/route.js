import connect from "@/utils/db.js";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs"
import User from "@/models/User";

export const POST=async(request)=>{
    const {name,email,password}=await request.json();
    await connect();
    const existingUser=await User.findOne({email:email});
    if(existingUser){
        return new NextResponse("User already exists",{status:400});
    }
    const hashedPassword=await bcrypt.hash(password,5);
    const newUser=new User({
        name,
        email,
        password:hashedPassword,
    });

    try{
        await newUser.save();
        return new NextResponse("User has been created successfully",{status:201});
    }catch(err){
        return new NextResponse(err.message,{
            status:500
        })
    }
}