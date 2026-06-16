import {cartModel} from "../models/cartModel";

interface IcartForUser{
    userID: string
}
const creatCartForUser = async ({userID}:IcartForUser)=>{

    const cart = await cartModel.create({ userID, totalAmount :0})
    await cart.save()
    return cart

} 

interface GetActiveCartForUser{

    userID:string 
}


export const GetActiveCartForUser = async ({userID}:GetActiveCartForUser)=>{

let cart = await cartModel.findOne({userID,status:'active'})

if (!cart){
        cart = await creatCartForUser({userID})

}
return cart

}



