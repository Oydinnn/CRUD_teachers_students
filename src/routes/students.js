import express from 'express'
import studentController from '../controllers/students.js'
const router = express.Router()

router.get("/students", studentController.GET)
router.post("/students", studentController.POST)
router.put("/students", studentController.PUT)
router.delete("/students", studentController.DELETE)

export default router