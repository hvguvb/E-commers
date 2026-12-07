import userModel from "../models/userModle"
import { orderModel } from "../models/orderModel"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
interface registerData {
    firstName : string,
    lastName : string,
    email : string,
    password : string


}

export const register =async ({ firstName , lastName, email , password}: registerData)=>{
    if (!firstName || !lastName || !email || !password) {
        return { data: { error: 'Missing required fields' }, statusCode: 400 }
    }

    const findUser = await userModel.findOne({ email })
    if (findUser) {
        return { data: { error: 'user already exists' }, statusCode: 400 }
    }

    const hashedpassword = bcrypt.hashSync(password, 10)
    const newUser = new userModel({ email, password: hashedpassword, firstName, lastName })

    try {
        await newUser.save()
    } catch (err: any) {
        return { data: { error: err.message || 'Invalid user data' }, statusCode: 400 }
    }

    return { data: { token: generateToken({ firstName, lastName, email }) }, statusCode: 201 }
}

interface loginData {
    email : string,
    password : string
}

export const login = async ({email , password}: loginData)=>{
    const findUser = await userModel.findOne({email})

    if(!findUser){
        return {data : { error: "user not found" }, statusCode:400}
    }
    const isPasswordValid = await bcrypt.compare(password , findUser.password)

    if(isPasswordValid){
        return {data : { token: generateToken({email , firstName : findUser.firstName,lastName : findUser.lastName}) } , statusCode:200}
    }
    return {data : { error: "user not found" }, statusCode:400}
}


interface getMyOrdersData {
    userId : string
}

export const getMyOrders = async ({userId}: getMyOrdersData)=>{
    // newest orders first (ObjectIds sort by creation time)
    const orders = await orderModel.find({ userID: userId }).sort({ _id: -1 })
    return { data: orders, statusCode: 200 }
}

const generateToken = (data : any)=>{


    return jwt.sign(data, process.env.JWT_SECRET || '' )
}



