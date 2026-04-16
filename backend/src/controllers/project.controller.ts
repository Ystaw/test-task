import { Request, Response } from 'express'
import prisma from '../lib/prisma'
import { ProjectStatus } from '@prisma/client'

export const createProject = async (req: Request, res: Response) => {
    try {
        const { name, description } = req.body

        if (!name || !name.trim()) {
            return res.status(400).json({ message: 'Name is required' })
        }

        // @ts-ignore
        const userId = req.user.userId

        const project = await prisma.project.create({
            data: {
                name,
                description,
                status: ProjectStatus.planned,
                userId,
            },
        })

        return res.status(201).json(project)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const getProjects = async (req: Request, res: Response) => {
    try {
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
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const getProjectById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const project = await prisma.project.findUnique({
            where: { id: Number(id) },
            include: {
                comments: true,
                changes: true,
            },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        res.json(project)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const updateProject = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const { name, description, status } = req.body as {
            name?: string
            description?: string
            status?: ProjectStatus
        }

        if (!name && !description && !status) {
            return res.status(400).json({ message: 'No fields to update' })
        }

        const project = await prisma.project.findUnique({
            where: { id: Number(id) },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        if (project.status === ProjectStatus.completed) {
            return res.status(400).json({ message: 'Project is completed' })
        }

        type ChangeInput = {
            fieldName: string
            oldValue: string
            newValue: string
        }

        const changes: ChangeInput[] = []

        if (name && name !== project.name) {
            changes.push({
                fieldName: 'name',
                oldValue: project.name,
                newValue: name,
            })
        }

        if (description && description !== project.description) {
            changes.push({
                fieldName: 'description',
                oldValue: project.description,
                newValue: description,
            })
        }

        if (status && status !== project.status) {
            changes.push({
                fieldName: 'status',
                oldValue: project.status,
                newValue: status,
            })
        }

        const updatedProject = await prisma.$transaction(async (tx) => {
            const data: any = {}

            if (name !== undefined) data.name = name
            if (description !== undefined) data.description = description
            if (status !== undefined) data.status = status

            const updated = await tx.project.update({
                where: { id: Number(id) },
                data,
            })

            if (changes.length > 0) {
                await tx.projectChangeLog.createMany({
                    data: changes.map((c) => ({
                        projectId: Number(id),
                        fieldName: c.fieldName,
                        oldValue: c.oldValue,
                        newValue: c.newValue,
                    })),
                })
            }

            return updated
        })

        res.json(updatedProject)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const deleteProject = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const project = await prisma.project.findUnique({
            where: { id: Number(id) },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        await prisma.project.delete({
            where: { id: Number(id) },
        })

        return res.sendStatus(204)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

export const getProjectChanges = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const changes = await prisma.projectChangeLog.findMany({
            where: { projectId: Number(id) },
            orderBy: { changedAt: 'desc' },
        })

        res.json(changes)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}