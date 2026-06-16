import mongoose , { Document, ObjectId, Schema } from 'mongoose';
import { Iprodoct } from './productModel';

const cartStatusEnum = ['active', 'completed']
export interface IcardItem{

    product : Iprodoct
    uniprice : number 
    quantaty :number

}


export interface Icart extends Document{

    userID : ObjectId | string
    itmes : IcardItem[]
    totalprice :number
    status : 'active' | 'completed' 
    totalAmount : number
}
const cartItemSchema : Schema = new Schema<IcardItem>({

    product : {type:Schema.Types.ObjectId,ref:"product",required:true},
    uniprice : {type:Number,required:true},
    quantaty : {type:Number,required:true,default:1}})



const IcartSchema : Schema = new Schema<Icart>({

    userID : {type:Schema.Types.ObjectId,ref:"user",required:true},
    itmes : [cartItemSchema],
    totalprice : {type:Number, default:0},
    status : {type:String,enum:cartStatusEnum,default:'active'},
    totalAmount : {type:Number,default:0}

})


export const cartModel = mongoose.model<Icart>("cart",IcartSchema)