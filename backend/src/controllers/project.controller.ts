import { Request, Response } from 'express'
import prisma from '../lib/prisma'
import { ProjectStatus } from '@prisma/client'

export const createProject = async (req: Request, res: Response) => {
    try {
        const { name, description } = req.body

        // @ts-ignore
        const userId = req.user.userId

        if (!name || !name.trim()) {
            return res.status(400).json({ message: 'Name is required' })
        }

        const project = await prisma.project.create({
            data: {
                name: name.trim(),
                description,
                status: ProjectStatus.planned,
                userId,
            },
        })

        return res.status(201).json(project)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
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

        return res.status(200).json(projects)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}

export const getProjectById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        // @ts-ignore
        const userId = req.user.userId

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

        if (project.userId !== userId) {
            return res.status(403).json({ message: 'Forbidden' })
        }

        return res.status(200).json(project)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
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

        // @ts-ignore
        const userId = req.user.userId

        const project = await prisma.project.findUnique({
            where: { id: Number(id) },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        if (project.userId !== userId) {
            return res.status(403).json({ message: 'Forbidden' })
        }

        if (project.status === ProjectStatus.completed) {
            return res.status(400).json({ message: 'Project is completed' })
        }

        if (!name && !description && !status) {
            return res.status(400).json({ message: 'No fields to update' })
        }

        if (name !== undefined && !name.trim()) {
            return res.status(400).json({ message: 'Name cannot be empty' })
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

            if (name !== undefined) data.name = name.trim()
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

        return res.status(200).json(updatedProject)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}

export const deleteProject = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        // @ts-ignore
        const userId = req.user.userId

        const project = await prisma.project.findUnique({
            where: { id: Number(id) },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        if (project.userId !== userId) {
            return res.status(403).json({ message: 'Forbidden' })
        }

        await prisma.project.delete({
            where: { id: Number(id) },
        })

        return res.sendStatus(204)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}

export const getProjectChanges = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        // @ts-ignore
        const userId = req.user.userId

        const project = await prisma.project.findUnique({
            where: { id: Number(id) },
        })

        if (!project) {
            return res.status(404).json({ message: 'Project not found' })
        }

        if (project.userId !== userId) {
            return res.status(403).json({ message: 'Forbidden' })
        }

        const changes = await prisma.projectChangeLog.findMany({
            where: { projectId: Number(id) },
            orderBy: { changedAt: 'desc' },
        })

        return res.status(200).json(changes)
    } catch (error) {
        return res.status(500).json({ message: 'Server error' })
    }
}