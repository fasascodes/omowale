import dotenv from 'dotenv'
import express from 'express'
import errorHandler from './middlewares/errMid.js'
import connectDB from './config/connect.js'
import goalRoutes from './routes/routes.js'
dotenv.config()
const PORT = process.env.PORT || process.env.PORT2

connectDB()
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(errorHandler)
app.use('/api/goals', goalRoutes)
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))