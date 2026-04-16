import { api } from './axios'

export const getComments = async (projectId: number) => {
    const res = await api.get(`/comments/${projectId}`)
    return res.data
}

export const addComment = async (
    projectId: number,
    content: string
) => {
    const res = await api.post('/comments', {
        projectId,
        content,
    })
    return res.data
}

export const deleteComment = async (commentId: number) => {
    const res = await api.delete(`/comments/${commentId}`)
    return res.data
}