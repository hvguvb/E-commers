import { get } from "mongoose";
import productModel from "../models/productModel";


export const getAllProducts = async ()=>{

    return await productModel.find()
} 


export const seedInitialProducts = async ()=>{
    try {const products =[
        {
            name : "Dell Laptop",
            price : 200,
            image : "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
            stock : 24
        },

        {
            name : "Asus Laptop",
            price : 5600,
            image : "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400",
            stock : 25
        },
        {
            name : " Razer Laptop",
            price : 230,
            image : "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
            stock : 29
        },

    ]

    const existingProducts = await getAllProducts()
    if(existingProducts.length === 0){
        await productModel.insertMany(products)
        
    }}
    catch (error) {
        console.error("Error seeding products:", error)
    }
    


}