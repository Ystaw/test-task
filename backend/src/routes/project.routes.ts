import { Router } from 'express'
import {
    createProject,
    getProjects,
    getProjectById,
    updateProject, getProjectChanges, deleteProject,
} from '../controllers/project.controller'
import {authMiddleware} from "../middleware/auth.middleware";


const router = Router()

router.use(authMiddleware)

router.post('/', createProject)
router.get('/', getProjects)
router.get('/:id', getProjectById)
router.put('/:id', updateProject)
router.get('/:id/changes', getProjectChanges)
router.delete('/:id', deleteProject)

export default router