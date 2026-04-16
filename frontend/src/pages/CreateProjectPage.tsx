import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import {createProject} from "../ api/project.api.ts";
import React from "react";

export default function CreateProject() {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    const navigate = useNavigate()

    const handleCreate = async () => {
        await createProject({ name, description })
        navigate('/projects')
    }

    return (
        <>
            <Navbar />

            <div className="p-6 max-w-md mx-auto">
                <h1 className="text-2xl mb-4">Create Project</h1>

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Name"
                    onChange={(e) => setName(e.target.value)}
                />

                <textarea
                    className="border p-2 w-full mb-3"
                    placeholder="Description"
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={handleCreate}
                >
                    Create
                </button>
            </div>
        </>
    )
}