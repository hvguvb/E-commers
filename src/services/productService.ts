import { get } from "mongoose";
import productModel from "../models/productModel";


export const getAllProducts = async ()=>{

    return await productModel.find()
} 


export const seedInitialProducts = async ()=>{
    try {const products =[
        {name : "ASUS Laptop",price : 1000,image : "https://www.paradigit.nl/picture/21764364/380/300",stock:30},
        {name : "Product 2",price : 10.99,image : "image2.jpg",stock:33},
        {name : "Product 3",price : 10.99,image : "image3.jpg",stock:99},
        {name : "Product 4",price : 10.99,image : "image4.jpg",stock:46},
        {name : "Product 5",price : 10.99,image : "image5.jpg",stock:200},
        {name : "Product 6",price : 10.99,image : "image6.jpg",stock:80},
        {name : "Product 7",price : 10.99,image : "image7.jpg",stock:700}


    ]

    const existingProducts = await getAllProducts()
    if(existingProducts.length === 0){
        await productModel.insertMany(products)
        
    }}
    catch (error) {
        console.error("Error seeding products:", error)
    }
    


}