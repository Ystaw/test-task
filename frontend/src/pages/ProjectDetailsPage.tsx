import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'

import Loader from '../components/ui/Loader'
import ChangeLog from '../components/project/ChangeLog'
import {deleteProject, getProjectById, getProjectChanges, updateProject} from "../ api/project.api.ts";
import {addComment, getComments, deleteComment} from "../ api/comment.api.ts";


export default function ProjectDetailsPage() {
    const { id } = useParams()

    const [project, setProject] = useState<any>(null)
    const [changes, setChanges] = useState<any[]>([])
    const [comments, setComments] = useState<any[]>([])

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const [edit, setEdit] = useState(false)

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [status, setStatus] = useState('planned')

    const [newComment, setNewComment] = useState('')

    const load = async () => {
        setLoading(true)

        const proj = await getProjectById(Number(id))
        const ch = await getProjectChanges(Number(id))
        const comm = await getComments(Number(id))

        setProject(proj)
        setChanges(ch)
        setComments(comm)

        setName(proj.name)
        setDescription(proj.description)
        setStatus(proj.status)

        setLoading(false)
    }

    useEffect(() => {
        load()
    }, [])

    const isLocked = project?.status === 'completed'

    const handleUpdate = async () => {
        const trimmedName = name.trim()

        if (!trimmedName) return

        if (trimmedName.length < 3) {
            alert("Название должно быть минимум 3 символа")
            return
        }

        setSaving(true)

        const updated = await updateProject(Number(id), {
            name,
            description,
            status
        })

        setProject(updated)
        setEdit(false)

        setSaving(false)
        load()
    }

    const handleAddComment = async () => {
        if (!newComment.trim()) return

        const c = await addComment(Number(id), newComment)
        setComments(prev => [c, ...prev])
        setNewComment('')
    }

    const handleDeleteComment = async (commentId: number) => {
        await deleteComment(commentId)
        setComments(prev => prev.filter(c => c.id !== commentId))
    }

    const navigate = useNavigate()

    const handleDeleteProject = async () => {
        const confirmDelete = window.confirm("Удалить проект?")

        if (!confirmDelete) return

        await deleteProject(Number(id))
        navigate("/")
    }

    if (loading) return <Loader />

    const statusStyle =
        project.status === "completed"
            ? "bg-green-100 text-green-700"
            : project.status === "active"
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100 text-gray-600"

    const statusText: any = {
        planned: "Запланирован",
        active: "В работе",
        completed: "Завершён"
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">

            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">

                {edit ? (
                    <div className="space-y-3">

                        <input
                            className="border border-gray-200 p-2 w-full rounded focus:ring-2 focus:ring-blue-100"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Название проекта"
                        />

                        <textarea
                            className="border border-gray-200 p-2 w-full rounded focus:ring-2 focus:ring-blue-100"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Описание проекта"
                            rows={4}
                        />

                        <select
                            className="border border-gray-200 p-2 w-full rounded"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="planned">Запланирован</option>
                            <option value="active">В работе</option>
                            <option value="completed">Завершён</option>
                        </select>

                        <button
                            disabled={saving}
                            onClick={handleUpdate}
                            className="w-full bg-blue-300 text-white py-2 rounded hover:bg-blue-400 transition disabled:opacity-50"
                        >
                            {saving ? "Сохранение..." : "Сохранить изменения"}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-start">
                            <h1 className="text-2xl font-semibold text-gray-900">
                                {project.name}
                            </h1>

                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusStyle}`}>
                                {statusText[project.status]}
                            </span>
                        </div>

                        <p className="text-gray-600 mt-2">
                            {project.description || "Описание отсутствует"}
                        </p>

                        <div className="mt-4 flex gap-3 items-center">
                            {!isLocked ? (
                                <button
                                    onClick={() => setEdit(true)}
                                    className="bg-cyan-100 text-black px-3 py-1.5 rounded hover:bg-cyan-200 transition"
                                >
                                    Редактировать
                                </button>
                            ) : (
                                <p className="text-sm text-red-500">
                                    Проект завершён и недоступен для редактирования
                                </p>
                            )}

                            {!isLocked && (
                                <button
                                    onClick={handleDeleteProject}
                                    className="bg-red-50 text-red-600 px-3 py-1.5 rounded hover:bg-red-100 transition"
                                >
                                    Удалить
                                </button>
                            )}
                        </div>
                    </>
                )}
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                <h2 className="font-semibold mb-3 text-gray-900">
                    История изменений
                </h2>

                <ChangeLog changes={changes} />
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                <h2 className="font-semibold mb-3 text-gray-900">
                    Комментарии
                </h2>

                <div className="space-y-3">
                    {comments.length === 0 ? (
                        <p className="text-sm text-gray-400 text-center py-4">
                            Комментариев пока нет
                        </p>
                    ) : (
                        comments.map((c: any) => (
                            <div
                                key={c.id}
                                className="border border-gray-100 rounded-lg p-3 flex justify-between"
                            >
                                <div>
                                    <div className="flex items-center gap-3">
                                        <p className="text-xs text-gray-500">
                                            {c.user?.email}
                                        </p>

                                        <p className="text-xs text-gray-400">
                                            {new Date(c.createdAt).toLocaleString('ru-RU')}
                                        </p>
                                    </div>

                                    <p className="text-gray-800">
                                        {c.content}
                                    </p>
                                </div>

                                <button
                                    onClick={() => handleDeleteComment(c.id)}
                                    className="flex items-center gap-1 text-red-500 text-sm px-2 py-1 rounded-md
                    hover:bg-red-50 hover:text-red-600 transition"
                                >
                                    удалить
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="mt-4 flex gap-2">
                    <input
                        className="border border-gray-200 p-2 flex-1 rounded focus:ring-2 focus:ring-blue-100"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Написать комментарий..."
                    />

                    <button
                        onClick={handleAddComment}
                        className="bg-blue-900 text-white px-4 rounded hover:bg-blue-800 transition"
                    >
                        Отправить
                    </button>
                </div>
            </div>

        </div>
    )
}