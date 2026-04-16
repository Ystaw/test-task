import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate()

    const handleLogout = () => {
        navigate('/login')
    }

    return (
        <header className="bg-blue-50 border-b border-blue-100">
            <div className="mx-auto flex items-center justify-between px-20 py-3">

                <div className="flex items-center gap-6">
                    <Link
                        to="/"
                        className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition"
                    >
                        Проекты
                    </Link>

                    <Link
                        to="/create"
                        className="text-lg text-gray-600 hover:text-blue-600 transition"
                    >
                        Создать проект
                    </Link>
                </div>

                <div className="flex items-center">
                    <button
                        onClick={handleLogout}
                        className="text-sm px-4 py-1.5 rounded-md bg-blue-900 text-white hover:bg-blue-800 transition"
                    >
                        Выйти
                    </button>
                </div>

            </div>
        </header>
    )
}