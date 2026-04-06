import mongoose,{Schema, Document} from "mongoose";


export interface Iprodoct extends Document {
    name : string
    price :number
    image :string 
    stock :number
}

const productSchema : Schema = new Schema<Iprodoct>({
    name : {type:String,required:true},
    price : {type:Number,required:true},
    image : {type:String,required:true},
    stock : {type:Number,required:true, default :0}
})


const productModel = mongoose.model<Iprodoct>("product",productSchema)

export default productModel