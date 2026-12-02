import express, { Request } from 'express'
import { addItemToCart, GetActiveCartForUser, updateItemInCart, deleteItemFromCart ,clearAllItems , checkout} from '../services/cartServices'
import validateJWT from '../middleware/vaildateJWT'
import mongoose from 'mongoose'

const formatCartResponse = (cart: any) => {
  const cartObject = typeof cart?.toObject === 'function' ? cart.toObject() : cart

  return {
    _id: cartObject._id,
    userID: cartObject.userID,
    totalprice: cartObject.totalprice,
    status: cartObject.status,
    itmes: Array.isArray(cartObject.itmes)
      ? cartObject.itmes.map((item: any) => ({
          _id: item._id,
          product: item.product,
          uniprice: item.uniprice,
          quantaty: item.quantaty,
        }))
      : [],
  }
}
declare global {
  namespace Express {
    interface Request {
      user?: any
    }
  }
}

const router = express.Router()

router.get('/',validateJWT,async (req, res) => {
    try {
          const userid = String(req.user?._id)
            if (!userid) {
                return res.status(401).send('Unauthorized')
              }

            if (!mongoose.Types.ObjectId.isValid(userid)) {
                return res.status(400).send({ error: 'Invalid user id in token' })
              }

          const cart = await GetActiveCartForUser({ userID: userid , populateProducts: true })
          res.status(200).send(formatCartResponse(cart))
    } 
    catch (error) {
          console.error('Cart error:', error)
          const message = error instanceof Error ? error.message : 'Internal server error'
          res.status(500).send({ error: message })
    }
  })

router.post('/items', validateJWT, async (req, res) => {
  try { 
    const userId = req?.user?._id
    const { productId, productid, quantity } = req.body
    const response = await addItemToCart({ userId, productid: productId ?? productid, quantity })
    res.status(response.statusCode).send(response.data)
}
  catch (error){
    console.error('Add to cart error:', error)
    res.status(500).send({ error: 'Internal server error' })
  }
})

router.put('/items', validateJWT, async (req: Request, res) => {
  try {
        const userId = req?.user?._id
        const { productId, quantity } = req.body
        const response = await updateItemInCart({ userId, productid: productId, quantity })
        res.status(response.statusCode).send(response.data)
  } 
  catch (error) {
        console.error('Update cart error:', error)
        const message = error instanceof Error ? error.message : 'Internal server error'
        res.status(500).send({ error: message })
  }
})

router.delete('/items/:productId', validateJWT,async (req: Request, res)=>{
  try {
      const userId = req?.user?._id
      const { productId } = req.params
      const response = await deleteItemFromCart({userId, productid: productId})
        res.status(response.statusCode).send(response.data)  
      } 
  catch (error) {
      console.error('Delete from cart error:', error)
      res.status(500).send({ error: 'Internal server error' })
    }
})


router.delete('/', validateJWT, async (req: Request, res: express.Response) => {
  try {
      const userId = req?.user?._id
      const response = await clearAllItems({ userId })
      res.status(response.statusCode).send(response.data)
      }
  catch (error){
      console.error('Clear cart error:', error)
      res.status(500).send({ error: 'Internal server error' })
  }
})


router.post('/checkout', validateJWT, async (req:Request , res)=>{
  try {
      const userId = req?.user?._id
      const {address} = req.body
      const response = await checkout({userId, address})
       res.status(response.statusCode).send(response.data)
      }
  catch (error){
    console.error('Checkout error:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    res.status(500).send({ error: message })
  }
})

export default router
