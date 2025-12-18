import express from 'express'
import studentController from '../controllers/students.js'
const router = express.Router()

router
  .get("/students", studentController.GET_ALL)
  .post("/students", studentController.POST)
  .get("/students/:id", studentController.GET_ONE)
  .put("/students/:id", studentController.PUT)
  .delete("/students/:id", studentController.DELETE)

export default router