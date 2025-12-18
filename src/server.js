import express from 'express'
import { teacherRouter,  studentRouter } from './routes/index.js'

const PORT = process.env.PORT || 4000

const server = express()
server.use(express.json())
server.use(teacherRouter)
server.use(studentRouter)


server.listen(PORT, ()=>console.log('server is running...'))