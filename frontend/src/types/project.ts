export type ProjectStatus = 'planned' | 'active' | 'completed'

export interface Project {
    id: number
    name: string
    description: string
    status: ProjectStatus
    userId: number
    createdAt: string
    updatedAt: string
}