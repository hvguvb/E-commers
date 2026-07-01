import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import userRoute from '../src/routs/userRout';
import { seedInitialProducts } from '../src/services/productService';
import productRoute from '../src/routs/productRout'
import cartRouter from '../src/routs/cartRout'

dotenv.config()

const app = express()
const PORT=3001
dotenv.config()
app.use(express.json())

mongoose
.connect(process.env.DATABASE_URL || "")
.then(()=>console.log("DB connected"))
.catch((err)=>console.log("DB connection error",err))
seedInitialProducts()
app.use('/user', userRoute)
app.use('/product',productRoute)
app.use('/cart', cartRouter)

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})