import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken'
import userModel from '../models/userModle';

interface CustomRequest extends Request {
    user?: any
}

const validateJWT = async (req : CustomRequest, res : Response, next : NextFunction) => {
  try {
    const authorizationheader = req.get("authorization")
    if(!authorizationheader){
      res.status(401).send("authorization header was not provided")
      return
    }

    const token = authorizationheader.split(" ")[1]
    if (!token){
      res.status(401).send("token was not provided")
      return
    }


    const payload = jwt.verify(token, process.env.JWT_SECRET || '') as any
    if (!payload){
      res.status(403).send("invalid token")
      return
    }

    const user = await userModel.findOne({ email: payload.email })
    if (!user){
      res.status(403).send("user not found")
      return
    }

    req.user = user
    next()
  } catch (error) {
    console.error('JWT validation error:', error)
    res.status(403).send("invalid token")
  }
}

export default validateJWT