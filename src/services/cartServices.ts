import mongoose from 'mongoose';
import {cartModel} from "../models/cartModel";

interface IcartForUser{
    userID: string
}
const creatCartForUser = async ({userID}:IcartForUser)=>{
  const objectId = new mongoose.Types.ObjectId(userID)
  const cart = await cartModel.create({ userID: objectId, totalprice: 0, itmes: [], status: 'active' })
    await cart.save()
    return cart
} 

interface GetActiveCartForUser{
    userID: string 
}

export const GetActiveCartForUser = async ({userID}:GetActiveCartForUser)=>{
  if (!mongoose.Types.ObjectId.isValid(userID)){
    throw new Error("Invalid userID format")
  }

  const objectId = new mongoose.Types.ObjectId(userID)
  let cart = await cartModel.findOne({userID: objectId, status:'active'})

  if (!cart){
    cart = await creatCartForUser({userID})
  }
  return cart
}



