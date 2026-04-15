import { Request, Response } from 'express'
import prisma from '../lib/prisma'

export const createProject = async (req: Request, res: Response) => {
    try {
        const { name, description } = req.body

        // @ts-ignore
        const userId = req.user.userId

        const project = await prisma.project.create({
            data: {
                name,
                description,
                status: 'planned',
                userId,
            },
        })

        res.json(project)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const getProjects = async (req: Request, res: Response) => {
    // @ts-ignore
    const userId = req.user.userId

    const projects = await prisma.project.findMany({
        where: { userId },
        include: {
            comments: true,
            changes: true,
        },
    })

    res.json(projects)
}

export const getProjectById = async (req: Request, res: Response) => {
    const { id } = req.params

    const project = await prisma.project.findUnique({
        where: { id: Number(id) },
        include: {
            comments: true,
            changes: true,
        },
    })

    res.json(project)
}

export const updateProject = async (req: Request, res: Response) => {
    const { id } = req.params
    const { name, description, status } = req.body

    const project = await prisma.project.findUnique({
        where: { id: Number(id) },
    })

    if (!project) {
        return res.status(404).json({ message: 'Not found' })
    }

    if (project.status === 'completed') {
        return res.status(400).json({ message: 'Project is completed' })
    }

    const updated = await prisma.project.update({
        where: { id: Number(id) },
        data: { name, description, status },
    })

    res.json(updated)
}