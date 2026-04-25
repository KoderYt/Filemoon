import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB_URL)

import express from 'express'
import userRouter from './router/user.router.js'
const app = express()
app.listen(process.env.PORT || 8080, ()=>console.log(`server is running on - ${process.env.PORT}`))

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(express.static('view'))
app.use('/auth', userRouter)

