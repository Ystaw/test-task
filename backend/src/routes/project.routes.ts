import { Router } from 'express'
import {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
} from '../controllers/project.controller'
import {authMiddleware} from "../middleware/auth.middleware";


const router = Router()

router.use(authMiddleware)

router.post('/', createProject)
router.get('/', getProjects)
router.get('/:id', getProjectById)
router.put('/:id', updateProject)

export default router