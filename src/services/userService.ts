import userModel from "../models/userModle"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
interface registerData {
    firstName : string,
    lastName : string,
    email : string,
    password : string


}

export const register =async ({ firstName , lastName, email , password}: registerData)=>{
    const findUser =await userModel.findOne({email})
    if(findUser){
        return {data: "user already exists", statusCode:400}
    }
    const hashedpassword = await bcrypt.hashSync(password,10)
    const newUser =   new userModel({email , password:hashedpassword , firstName , lastName})

    await newUser.save()

    return {data : generateToken({firstName,lastName,email}) , statusCode:201}
}

interface loginData {
    email : string,
    password : string
}

export const login = async ({email , password}: loginData)=>{
    const findUser = await userModel.findOne({email})

    if(!findUser){
        return {data : "user not found", statusCode:400}
    }
    const isPasswordValid = await bcrypt.compare(password , findUser.password)

    if(isPasswordValid){
        return {data : generateToken({email , firstName : findUser.firstName,lastName : findUser.lastName})  , statusCode:200}
    }
    return {data : "user not found", statusCode:400}
}


const generateToken = (data : any)=>{

    return jwt.sign(data,"e*Ha-sR}XW7`bhz")
}



