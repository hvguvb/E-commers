import mongoose,{Schema,ObjectId,Document} from "mongoose";

export interface IorderItem {
    productTitle :String
    productImage:String
    uniprice:Number
    quantity : Number
}


export interface Iorder extends Document {
    orderItems: IorderItem[]
    totalPrice: Number
    address: String
    userID: ObjectId | String
}

const OrderItemSchema = new Schema<IorderItem>({
    productTitle: { type: String, required: true },
    productImage: { type: String, required: true },
    uniprice: { type: Number, required: true },
    quantity: { type: Number, required: true },
})
const orderSchema = new Schema<Iorder>({
    orderItems: [OrderItemSchema],
    totalPrice: { type: Number, required: true },
    address: { type: String, required: true },
    userID: { type: Schema.Types.ObjectId, ref: 'User', required: true },
})

export const orderModel = mongoose.model<Iorder>('Order', orderSchema)