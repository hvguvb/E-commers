import express, { Request } from 'express'
import {GetActiveCartForUser} from "../services/cartServices"
//import validateJWT from '../middleware/vaildateJWT'

declare global {
  namespace Express {
    interface Request {
      user?: { _id: string }
    }
  }
}

const router = express.Router()


router.get (
    '/',
    // validateJWT,  // Remove temporarily for testing
    async(req,res)=>{
    const userID = req.user?._id || "test-user-id"
    const cart = await GetActiveCartForUser({ userID })
    res.status(200).send(cart)

})

export default router
