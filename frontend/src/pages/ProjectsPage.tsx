import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Loader from '../components/ui/Loader'
import {getProjects} from "../ api/project.api.ts";


export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()

    useEffect(() => {
        getProjects()
            .then(setProjects)
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <Loader />

    if (!projects.length) {
        return (
            <div className="text-center mt-20 text-gray-500">
                <p className="text-lg">Проектов пока нет</p>
                <p className="text-sm mt-1">Создайте первый проект, чтобы начать работу</p>

                <button
                    onClick={() => navigate('/create')}
                    className="mt-4 bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition"
                >
                    Создать проект
                </button>
            </div>
        )
    }

    return (
        <div className="grid md:grid-cols-3 gap-4">

            {projects.map((p) => {

                const statusColor =
                    p.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : p.status === "active"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600"

                return (
                    <div
                        key={p.id}
                        onClick={() => navigate(`/projects/${p.id}`)}
                        className="group bg-white border border-gray-100 rounded-xl p-5 cursor-pointer
               shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200
               flex flex-col min-h-[180px]"
                    >
                        {/* TOP CONTENT */}
                        <div>
                            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition">
                                {p.name}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                                {p.description || "Описание отсутствует"}
                            </p>

                            <div className="flex justify-between items-center mt-4">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor}`}>
                {p.status === "planned" && "Запланирован"}
                {p.status === "active" && "В работе"}
                {p.status === "completed" && "Завершён"}
            </span>
                            </div>
                        </div>

                        <div className="text-xs text-gray-400 mt-auto pt-4">
                            <p>Создан: {new Date(p.createdAt).toLocaleString('ru-RU')}</p>
                            <p>Обновлён: {new Date(p.updatedAt).toLocaleString('ru-RU')}</p>
                        </div>
                    </div>
                )
            })}

        </div>
    )
}