import express from 'express'
const router = express.Router()
import {getGoals, setGoals, updateGoal, deleteGoal} from '../controllers/goalController.js'


router.get('/',getGoals)
router.post('/',setGoals)
router.put('/:id', updateGoal)
router.delete('/:id',deleteGoal)

export default router 
