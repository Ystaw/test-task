import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {createProject} from "../ api/project.api.ts";

export default function CreateProjectPage() {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const navigate = useNavigate()

    const handleCreate = async () => {
        const trimmedName = name.trim()

        if (!trimmedName) {
            setError("Введите название проекта")
            return
        }

        if (trimmedName.length < 3) {
            setError("Название должно быть минимум 3 символа")
            return
        }

        try {
            setLoading(true)
            setError(null)

            await createProject({ name, description })
            navigate('/')
        } catch {
            setError("Не удалось создать проект. Попробуйте снова.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-xl mx-auto">

            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">

                <h1 className="text-2xl font-semibold text-gray-900 mb-1">
                    Создание проекта
                </h1>

                <p className="text-sm text-gray-500 mb-6">
                    Заполните данные нового проекта
                </p>

                {error && (
                    <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 p-2 rounded">
                        {error}
                    </div>
                )}

                <label className="text-sm text-gray-600">Название проекта</label>
                <input
                    className="border border-gray-200 p-2 w-full mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
                    placeholder="Например: CRM система"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label className="text-sm text-gray-600">Описание</label>
                <textarea
                    className="border border-gray-200 p-2 w-full mb-5 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
                    placeholder="Краткое описание проекта..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                />

                <button
                    disabled={loading}
                    onClick={handleCreate}
                    className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition disabled:opacity-50"
                >
                    {loading ? "Создание..." : "Создать проект"}
                </button>
            </div>
        </div>
    )
}