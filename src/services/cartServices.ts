import mongoose from 'mongoose';
import {cartModel} from "../models/cartModel";
import productModel from '../models/productModel';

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
interface addItemToCartData {
    productid : any,
    userId: string,
    quantity: number

}
export const addItemToCart = async ({userId, productid, quantity}:addItemToCartData)=>{

if (!productid || !mongoose.Types.ObjectId.isValid(productid)){
  return {data: "Invalid product id", statusCode: 400}
}

const cart = await GetActiveCartForUser({userID:userId})
const existingItemIncart = cart.itmes.find((item:any)=>item.product.toString() === productid)

if(existingItemIncart){
  return {data: "Item already in cart",statusCode:400}
}

const product = await productModel.findById(productid)

if (!product){
  return {data: "Product not found",statusCode:404}
}
if(product.stock < quantity){
  return {data: "Insufficient stock",statusCode:400}
}
cart.itmes.push({product: productid, uniprice: product.price, quantaty: quantity})

cart.totalprice += product.price * quantity
const updatedCart = await cart.save()



return {
  data: {
    message: "Item added to cart",
    item: {
      product: product.toObject(),
      quantity,
      uniprice: product.price,
      totalprice: product.price * quantity
    }
  },
  statusCode:200
}

}
