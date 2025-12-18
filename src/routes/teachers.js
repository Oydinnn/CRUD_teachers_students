import express from 'express'
import teacherController from "../controllers/teachers.js"
const router = express.Router()

router
  .get("/teachers", teacherController.GET_ALL)
  .get("/teachers/:id", teacherController.GET_ONE)
  .post("/teachers", teacherController.POST)
  .put("/teachers/:id", teacherController.PUT)
  .delete("/teachers/:id", teacherController.DELETE)

export default router