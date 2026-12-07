import express, { Request } from 'express';
import { getMyOrders, login, register } from '../services/userService';
import validateJWT from '../middleware/vaildateJWT';

    const router =  express.Router()

    router.post('/register',async(req,res)=>{
        try{
        const {firstName , lastName , email , password} = req.body
        const missing: string[] = []
        if (!firstName) missing.push('firstName')
        if (!lastName) missing.push('lastName')
        if (!email) missing.push('email')
        if (!password) missing.push('password')
        if (missing.length > 0) {
            return res.status(400).send({ error: 'Missing required fields', missing })
        }

        const {statusCode , data} = await register({firstName , lastName , email, password})
        res.status(statusCode).json(data)
        }
            catch (error) {
                console.error('Error registering user:', error)
                res.status(500).send({ error: 'Internal server error' })
            }
    })


    router.post('/login',async(req,res)=>{
        try{
        const {email , password}= req.body
        const {statusCode , data} = await login({email , password})
        res.status(statusCode).json(data)
        }
         catch (error) {
            console.error('Error logging in user:', error)
            res.status(500).send({ error: 'Internal server error' })
        }
    })

    router.get('/my-orders', validateJWT, async (req: Request, res) => {
        try {
            const userId = req?.user?._id
            const { statusCode, data } = await getMyOrders({ userId })
            res.status(statusCode).send(data)
        }
        catch (error) {
            console.error('Error fetching orders:', error)
            res.status(500).send({ error: 'Internal server error' })
        }
    })


export default router
