import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import userRoute from './routs/userRout';
import { seedInitialProducts } from './services/productService';
import productRoute from './routs/productRout'
import cartRouter from './routs/cartRout'
import cors from 'cors'
dotenv.config()

const app = express()
const PORT=3001
dotenv.config()
app.use(express.json())
app.use(cors());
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