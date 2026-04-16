import { Routes, Route } from 'react-router-dom'
import React from "react"
import Layout from "../components/layout/Layout.tsx";
import ProjectsPage from "../pages/ProjectsPage.tsx";
import ProjectDetailsPage from "../pages/ProjectDetailsPage.tsx";
import CreateProjectPage from "../pages/CreateProjectPage.tsx";
import LoginPage from "../pages/LoginPage.tsx";
import RegisterPage from "../pages/RegisterPage.tsx";

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<ProjectsPage />} />
                <Route path="/projects/:id" element={<ProjectDetailsPage />} />
                <Route path="/create" element={<CreateProjectPage />} />
            </Route>

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
        </Routes>
    )
}