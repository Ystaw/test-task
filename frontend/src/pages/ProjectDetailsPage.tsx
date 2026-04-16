import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
    getProjectById,
    updateProject,
    getProjectChanges,
} from '../ api/project.api.ts'
import Navbar from '../components/Navbar'
import Loader from '../components/Loader'
import {addComment, getComments} from "../ api/comment.api.ts";
import React from "react"

export default function ProjectDetails() {
    const { id } = useParams()

    const [project, setProject] = useState<any>(null)
    const [changes, setChanges] = useState<any[]>([])
    const [comments, setComments] = useState<any[]>([])

    const [newComment, setNewComment] = useState('')
    const [loading, setLoading] = useState(true)

    const [edit, setEdit] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    const fetchData = async () => {
        const proj = await getProjectById(Number(id))
        setProject(proj)
        setName(proj.name)
        setDescription(proj.description)

        const ch = await getProjectChanges(Number(id))
        setChanges(ch)

        const comm = await getComments(Number(id))
        setComments(comm)
    }

    useEffect(() => {
        fetchData().finally(() => setLoading(false))
    }, [id])

    const handleUpdate = async () => {
        await updateProject(Number(id), { name, description })
        setEdit(false)
        fetchData()
    }

    const handleAddComment = async () => {
        const newC = await addComment(Number(id), newComment)
        setComments((prev) => [...prev, newC])
        setNewComment('')
    }

    if (loading) return <Loader />

    return (
        <>
            <Navbar />

            <div className="p-6 max-w-2xl mx-auto">
                {edit ? (
                    <>
                        <input
                            className="border p-2 w-full mb-2"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <textarea
                            className="border p-2 w-full mb-2"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <button
                            className="bg-green-500 text-white px-4 py-2"
                            onClick={handleUpdate}
                        >
                            Save
                        </button>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl">{project.name}</h1>
                        <p>{project.description}</p>
                        <p>Status: {project.status}</p>

                        {project.status !== 'completed' && (
                            <button
                                className="mt-2 bg-yellow-400 px-3 py-1"
                                onClick={() => setEdit(true)}
                            >
                                Edit
                            </button>
                        )}
                    </>
                )}

                {/* CHANGES */}
                <h2 className="mt-6 text-xl">Changes</h2>
                {changes.map((c) => (
                    <p key={c.id}>
                        {c.fieldName}: {c.oldValue} → {c.newValue}
                    </p>
                ))}

                {/* COMMENTS */}
                <h2 className="mt-6 text-xl">Comments</h2>

                {comments.map((c) => (
                    <p key={c.id} className="border-b py-1">
                        {c.content}
                    </p>
                ))}

                <input
                    className="border p-2 w-full mt-3"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                />

                <button
                    className="bg-blue-500 text-white px-4 py-2 mt-2"
                    onClick={handleAddComment}
                >
                    Add Comment
                </button>
            </div>
        </>
    )
}