import mongoose from "mongoose";
import {UserTypes} from '../types/user-types';

const userSchema=new mongoose.Schema<UserTypes>(
    {
       name:{type:String,required:true,trim:true},
       email:{type:String,required:true,unique:true,lowercase:true},
       password:{type:String,required:true,minlength:[6,"Password must be at least 6 characters long"]},
       age:{type:Number,required:true,min:0},
       role:{type:String,default:"user"}

    },{
        timestamps:true
    }
    
)
export default mongoose.model<UserTypes>("User",userSchema);