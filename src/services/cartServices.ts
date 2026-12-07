import mongoose from 'mongoose';
import {cartModel, IcardItem} from "../models/cartModel";
import productModel from '../models/productModel';
import { IorderItem } from '../models/orderModel';
import {orderModel} from '../models/orderModel';

const formatCartResponse = (cart: any) => {
  const cartObject = typeof cart?.toObject === 'function' ? cart.toObject() : cart

  return {
    _id: cartObject._id,
    userID: cartObject.userID,
    totalprice: cartObject.totalprice,
    status: cartObject.status,
    itmes: Array.isArray(cartObject.itmes)
      ? cartObject.itmes.map((item: any) => ({
          _id: item._id,
          product: item.product,
          uniprice: item.uniprice,
          quantaty: item.quantaty,
        }))
      : [],
  }
}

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
    populateProducts? :boolean
}

export const GetActiveCartForUser = async ({userID, populateProducts}:GetActiveCartForUser)=>{
  if (!mongoose.Types.ObjectId.isValid(userID)){
    throw new Error("Invalid userID format")
  }

  const objectId = new mongoose.Types.ObjectId(userID)
  let cart
  if (populateProducts) {
    cart = await cartModel.findOne({userID: objectId, status:'active'}).populate('itmes.product')
  } else {
    cart = await cartModel.findOne({userID: objectId, status:'active'})
  }

  if (!cart){
    cart = await creatCartForUser({userID})
  }
  return cart
}

interface ClearAllItems {
  userId: string

}
export const clearAllItems = async ({userId}:ClearAllItems)=>{

  const cart = await GetActiveCartForUser({userID: userId})
  cart.itmes = []
  cart.totalprice = 0
  const updatedCart = await cart.save()
  return {data: updatedCart, statusCode:200}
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
await cart.save()



return {
  data: await GetActiveCartForUser({userID:userId, populateProducts:true}),
  statusCode:200
}

}

interface updateItemInCart {
    productid : any,
    userId: string,
    quantity: number

}

export const updateItemInCart = async ({productid,quantity,userId}:updateItemInCart)=>{

const cart = await GetActiveCartForUser({userID:userId})
const existingItemIncart = cart.itmes.find((item:any)=>item.product.toString() === productid)
    if(!existingItemIncart){
        return {data: "Item not found in cart",statusCode:404}
      }
      const product = await productModel.findById(productid)

      if (!product){
          return {data: "Product not found",statusCode:404}
      }

      if(product.stock < quantity){
          return {data: "Insufficient stock",statusCode:400}
      }
    const otherCartItems = cart.itmes.filter((item:any)=>item.product.toString()!==productid)

    let total = calculatecartTOtalPrice({cartItems: otherCartItems})

        existingItemIncart.quantaty = quantity
    total += existingItemIncart.uniprice * quantity
    cart.totalprice = total  
    await cart.save()
    return {data:await GetActiveCartForUser({userID:userId, populateProducts:true}), statusCode:200}
  }

interface deleteItemFromCart {
    productid : any,
    userId: string,

}

export const deleteItemFromCart = async ({productid, userId}:deleteItemFromCart)=>{
  const cart = await GetActiveCartForUser({userID:userId})
  const existingItemIncart = cart.itmes.find((item:any)=>item.product.toString() === productid)
  
  if(!existingItemIncart){
        return {data: "Item not found in cart",statusCode:404}
      }
  const otherCartItems = cart.itmes.filter((item:any)=>item.product.toString()!==productid)

  let total = calculatecartTOtalPrice({cartItems: otherCartItems})

  cart.itmes = otherCartItems
  cart.totalprice = total
  await cart.save()
    return {data:await GetActiveCartForUser({userID:userId, populateProducts:true}), statusCode:200}
}


const calculatecartTOtalPrice = ({
  cartItems,
}:{
  cartItems: IcardItem[]
})=>{
    let total = cartItems.reduce((sum:any,product:any)=>{
      sum +=product.uniprice * product.quantaty
      return sum
        },0)
    return total
}

interface checkout {
    userId: string,
    address: string
}

export const checkout = async ({userId, address}:checkout)=>{

  if(!address){
    return {data:"Address is required",statusCode:400}
  }
  const orderItems: IorderItem[] = []
  const cart = await GetActiveCartForUser({userID:userId})

  for(const item of cart.itmes){
    const product = await productModel.findById(item.product)

    if(!product){
        return {data: "Product not found",statusCode:404}
    }

    const orderItem : IorderItem = { 
        productTitle : product.name,
        productImage: product.image,
        uniprice: item.uniprice,
        quantity : item.quantaty

    }
    orderItems.push(orderItem)
  }
  const orderData = await orderModel.create({
    orderItems,
    totalPrice : cart.totalprice,
    address,
    userID : userId,



  })
  cart.status = 'completed'
  await cart.save()
  return {data:orderData, statusCode:200}
}



