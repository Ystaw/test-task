import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.routes'
import projectRoutes from './routes/project.routes'
import commentRoutes from "./routes/comment.routes";

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use('/auth', authRoutes)
app.use('/projects', projectRoutes)
app.use('/comments', commentRoutes)

app.get('/', (req, res) => {
  res.send('API is running')
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})