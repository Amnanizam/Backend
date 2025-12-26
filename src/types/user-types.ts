import mongoose,{Document} from "mongoose";

export interface UserTypes extends Document{
    name:String,
    email:String,
    password:String,
    age:Number,
    role:String
}


const userSchema=new mongoose.Schema<UserTypes>(
    {
       name:{type:String,required:true,trim:true},
       email:{type:String,required:true,unique:true,lowercase:true},
       password:{type:String,required:true},
       age:{type:Number,required:true},
       role:{type:String,default:"user"}

    },{
        timestamps:true
    }
    
)


export default mongoose.model<UserTypes>("User",userSchema);