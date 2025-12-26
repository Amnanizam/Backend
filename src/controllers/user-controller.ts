import {Request,Response} from "express"
import userModel from "../models/user-model"

interface ReqBody{
    name:string
    email:string
    password:string
    age:number
    role:string
}

interface Payload{
    name?:string
    email?:string
    password?:string
    age?:number
    role?:string
}

export async function createdUser(req:Request<{},{},ReqBody>,res:Response){
    try{
        const {name,email,age,password}=req.body
        if(!name||!email||!age||!password){
            return res.status(400).json({
                success:false,
                message:"All fields are required!"
            })
        }
        const isFound=await userModel.findOne({email})
        if(isFound){
           return res.status(400).json({
                success:false,
                message:"User already exist with this email! Please try with different email"
            })
        }
        const user=new userModel(req.body);
        const newUser=await user.save();

       return res.status(200).json({
            success:true,
            message:"User created successfully!",
            data:newUser
        })
    }
    catch(error:any){
if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message // This will show the password error
      });
    }

        return res.status(500).json({
            success:false,
            message:"Internal server error"+error
         })
    }
}

export async function getAllUsers(req:Request,res:Response) {
    try{
const userList=await userModel.find()
res.status(200).json({
    success:true,
    message:"User created successfully",
    data:userList
})
    }
    catch(error){
res.status(500).json({
    success:false,
    message:"Internal server error"+error
})
    }
    
}

export async function getByID(
  req: Request<{ id: string }>,
  res: Response
) {
  try {
    const { id } = req.params;

    const user = await userModel.findOne({ _id: id });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found ):"
      });
    }

    res.status(200).json({
      success: true,
      message: "User found successfully",
      data: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error
    });
  }
}
export async function updateUser(
  req: Request<{ id: string }, {}, ReqBody>,
  res: Response
) {
  try {
    console.log("amna");

    const isUserFound = await userModel.findOne({ _id: req.params.id });

    if (!isUserFound) {
      return res.status(404).json({
        success: false,
        message: "User not found ):"
      });
    }

    let payload: any = {};

    if (req.body.name) {
      payload.userName = req.body.name;
    }

    if (req.body.email) {
      payload.email = req.body.email;
    }

    if (req.body.password) {
      payload.experience = req.body.password;
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      { _id: req.params.id },
      payload,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Updated successfully!",
      data: updatedUser
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error
    });
  }
}

export async function patchUser(
  req: Request<{ id: string }, {}, Partial<ReqBody>>,
  res: Response
) {
  try {
    const payload = req.body;

    const updatedUser = await userModel.findByIdAndUpdate(
      req.params.id,
      payload,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error: " + error,
    });
  }
}

export async function deleteUser(
  req: Request<{ id: string }>,
  res: Response
) {
  try {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error: " + error,
    });
  }
}



