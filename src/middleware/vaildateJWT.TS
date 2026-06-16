import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken'
import userModel from '../models/userModle';

interface CustomRequest extends Request {
    user?: any
}


const validateJWT = (req : CustomRequest, res : Response, next : NextFunction) => { 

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

    jwt.verify(token,"e*Ha-sR}XW7`bhz",async (err,payload)=>{
      if (err){
        res.status(403).send("invalid token")
        return
      }
      if (!payload){
        res.status(403).send("invalid token")
        return
      }
      const userpayload = payload as {email : string , firstName : string , lastName : string}
    const user =await userModel.findOne({ email : userpayload.email})
    req.user = user
    next()
    })
  }


  export default validateJWT