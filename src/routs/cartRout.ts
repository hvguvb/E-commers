import express from 'express'
import {GetActiveCartForUser} from "../services/cartServices"
const router = express.Router()


router.get ('/',async(req,res)=>{

    const cart = await GetActiveCartForUser({userID : "xxx"})
    res.status(200).send(cart)

})




export default router
