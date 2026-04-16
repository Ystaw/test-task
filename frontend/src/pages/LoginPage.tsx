import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { setToken } from '../utils/token'
import React from "react"
import {login} from "../ api/auth.api.ts";

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const navigate = useNavigate()

    const handleLogin = async () => {
        try {
            if (!email.includes("@")) {
                setError("Некорректный email")
                return
            }

            if (password.length < 6) {
                setError("Пароль должен быть минимум 6 символов")
                return
            }
            setLoading(true)
            setError(null)

            const data = await login({ email, password })
            setToken(data.token)

            navigate('/')
        } catch {
            setError("Неверный email или пароль")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

            <div className="w-full max-w-sm bg-white border border-gray-100 rounded-xl shadow-sm p-6">

                <h1 className="text-2xl font-semibold text-center text-gray-900">
                    Вход в систему
                </h1>

                <p className="text-sm text-gray-500 text-center mt-1 mb-6">
                    Войдите, чтобы продолжить работу с проектами
                </p>

                {error && (
                    <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-100 p-2 rounded">
                        {error}
                    </div>
                )}

                <label className="text-sm text-gray-600">Email</label>
                <input
                    className="border border-gray-200 p-2 w-full mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-100"
                    placeholder="Введите email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label className="text-sm text-gray-600">Пароль</label>
                <input
                    type="password"
                    className="border border-gray-200 p-2 w-full mb-5 rounded focus:outline-none focus:ring-2 focus:ring-blue-100"
                    placeholder="Введите пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    disabled={loading}
                    onClick={handleLogin}
                    className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition disabled:opacity-50"
                >
                    {loading ? "Вход..." : "Войти"}
                </button>

                <p className="mt-4 text-sm text-center text-gray-600">
                    Нет аккаунта?{" "}
                    <Link className="text-blue-600 hover:underline" to="/register">
                        Зарегистрироваться
                    </Link>
                </p>

            </div>
        </div>
    )
}