import { Router } from 'express'
import { addComment, getComments, deleteComment } from '../controllers/comment.controller'
import {authMiddleware} from "../middleware/auth.middleware";

const router = Router()

router.use(authMiddleware)

router.post('/', addComment)
router.get('/:projectId', getComments)
router.delete('/:id', deleteComment)

export default router