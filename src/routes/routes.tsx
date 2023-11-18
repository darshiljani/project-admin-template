import AppLayout from "@/components/layout/AppLayout"
import { navigation } from "@/config/path"
import { SignIn } from "@/features/Auth/components/SignIn"
import { RouteObject } from "react-router-dom"
import AuthGuard from "./guards/AuthGuard"

export const allRoutes: RouteObject[] = [
  {
    path: "",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <AuthGuard redirect></AuthGuard>,
      },
      {
        path: "/sign-in",
        element: <SignIn />,
      },
      {
        path: "/login",
        element: <></>,
      },
      {
        path: navigation.dashboard.path,
        element: <AuthGuard></AuthGuard>,
      },
    ],
  },
]
