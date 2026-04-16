import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { setToken } from '../utils/token'
import React from "react"
import {register} from "../ api/auth.api.ts";

export default function RegisterPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const navigate = useNavigate()

    const handleRegister = async () => {
        try {
            if (!email.trim() || !password.trim()) {
                setError("Заполните все поля")
                return
            }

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

            const data = await register({ email, password })
            setToken(data.token)

            navigate('/')
        } catch {
            setError("Не удалось создать аккаунт. Возможно, email уже занят.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

            <div className="w-full max-w-sm bg-white border border-gray-100 rounded-xl shadow-sm p-6">

                <h1 className="text-2xl font-semibold text-center text-gray-900">
                    Создание аккаунта
                </h1>

                <p className="text-sm text-gray-500 text-center mt-1 mb-6">
                    Зарегистрируйтесь, чтобы начать работу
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
                    placeholder="Придумайте пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    disabled={loading}
                    onClick={handleRegister}
                    className="w-full bg-cyan-600 text-white py-2 rounded-md hover:bg-cyan-700 transition disabled:opacity-50"
                >
                    {loading ? "Создание..." : "Создать аккаунт"}
                </button>

                <p className="mt-4 text-sm text-center text-gray-600">
                    Уже есть аккаунт?{" "}
                    <Link className="text-blue-600 hover:underline" to="/login">
                        Войти
                    </Link>
                </p>

            </div>
        </div>
    )
}