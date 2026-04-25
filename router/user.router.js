import { signup } from "../controller/user.controller.js";
import express from 'express'
const userRouter = express.Router()

userRouter.post('/signup', signup)

export default userRouter