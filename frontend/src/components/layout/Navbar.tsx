import React from "react"
import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <div className="flex justify-between items-center p-4 bg-gray-900 text-white">
            <div className="flex gap-4">
                <Link to="/" className="font-bold text-lg">
                    Projects
                </Link>
                <Link to="/create">Create</Link>
            </div>

            <button
                className="bg-red-500 px-3 py-1 rounded"
                onClick={() => {
                    localStorage.removeItem('token')
                    window.location.href = '/login'
                }}
            >
                Logout
            </button>
        </div>
    )
}