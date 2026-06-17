import express, { Request } from 'express'
import {addItemToCart, GetActiveCartForUser} from "../services/cartServices"
import validateJWT from '../middleware/vaildateJWT'
import mongoose from 'mongoose'

declare global {
  namespace Express {
    interface Request {
      user?: any
    }
  }
}

const router = express.Router()

router.get('/',
  validateJWT,
  async(req,res)=>{
    try {
      const userid = String(req.user?._id)
      if (!userid) {
        return res.status(401).send('Unauthorized')
      }
      if (!mongoose.Types.ObjectId.isValid(userid)) {
        return res.status(400).send({ error: 'Invalid user id in token' })
      }
      const cart = await GetActiveCartForUser({userID: userid})
      res.status(200).send(cart)
    } catch (error) {
      console.error('Cart error:', error)
      const message = error instanceof Error ? error.message : 'Internal server error'
      res.status(500).send({error: message})
    }
  })
  router.post('/items',validateJWT,async(req,res)=>{
     const userId= req?.user?._id
    const {productId, productid, quantity} = req.body
    const response = await addItemToCart({userId,productid: productId ?? productid,quantity})
     res.status(response.statusCode).send(response.data)
  })

export default router
