import { Request, Response } from 'express'
import prisma from '../lib/prisma'

export const addComment = async (req: Request, res: Response) => {
    try {
        const { projectId, content } = req.body

        // @ts-ignore
        const userId = req.user.userId

        const comment = await prisma.projectComment.create({
            data: {
                projectId: Number(projectId),
                userId,
                content,
            },
            include: {
                user: true,
            },
        })

        res.json(comment)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const getComments = async (req: Request, res: Response) => {
    try {
        const { projectId } = req.params

        const comments = await prisma.projectComment.findMany({
            where: {
                projectId: Number(projectId),
            },
            orderBy: {
                createdAt: 'desc',
            },
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                    },
                },
            },
        })

        res.json(comments)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const deleteComment = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        await prisma.projectComment.delete({
            where: { id: Number(id) },
        })

        res.json({ message: 'Deleted' })
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

