import express from "express";
import { getAllProducts } from "../services/productService";



const router = express.Router()



router.get('/', async (req, res) => {
    try {
            const product  = await getAllProducts()
            res.status(200).send(product)
        }
    catch (error) {
            console.error('Error fetching products:', error)
            res.status(500).send({ error: 'Internal server error' })
        }
})
    

export default router