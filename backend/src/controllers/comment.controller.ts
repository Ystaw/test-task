import { Request, Response } from 'express'
import prisma from '../lib/prisma'

export const addComment = async (req: Request, res: Response) => {
    try {
        const { projectId, content } = req.body

        // @ts-ignore
        const userId = req.user.userId

        if (!projectId) {
            return res.status(400).json({ message: 'projectId is required' })
        }

        if (!content || !content.trim()) {
            return res.status(400).json({ message: 'Content is required' })
        }

        const project = await prisma.project.findUnique({
            where: { id: Number(projectId) },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        const comment = await prisma.projectComment.create({
            data: {
                projectId: Number(projectId),
                userId,
                content: content.trim(),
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

        return res.status(201).json(comment)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}

export const getComments = async (req: Request, res: Response) => {
    try {
        const { projectId } = req.params

        if (!projectId) {
            return res.status(400).json({ message: 'projectId is required' })
        }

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

        return res.status(200).json(comments)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}

export const deleteComment = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({ message: 'Comment id is required' })
        }

        const comment = await prisma.projectComment.findUnique({
            where: { id: Number(id) },
        })

        if (!comment) {
            return res.status(404).json({ message: 'Comment not found' })
        }

        await prisma.projectComment.delete({
            where: { id: Number(id) },
        })

        return res.sendStatus(204)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}