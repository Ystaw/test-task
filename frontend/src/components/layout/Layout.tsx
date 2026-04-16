import React from "react"
import { Outlet } from 'react-router-dom'
import Navbar from "./Navbar.tsx";

export default function Layout() {
    return (
        <>
            <Navbar />
            <div className="p-6 max-w-5xl mx-auto">
                <Outlet />
            </div>
        </>
    )
}