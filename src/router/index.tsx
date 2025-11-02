import { lazy } from "react"
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom"

// Lazy loading of pages
const DashboardPage = lazy(() => import("../modules/dashboard/principal/presentation/pages/DashboardPage").then(module => ({ default: module.DashboardPage })))
const LoginPage = lazy(() => import("../modules/auth/login/presentation/pages/LoginPage").then(module => ({ default: module.LoginPage })))
const RegisterPage = lazy(() => import("../modules/auth/register/presentation/pages/RegisterPage").then(module => ({ default: module.RegisterPage })))
const NotFoundPage = lazy(() => import("../modules/public/presentation/pages/NotFoundPage").then(module => ({ default: module.NotFoundPage })))

export const routes = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </>
  )
)