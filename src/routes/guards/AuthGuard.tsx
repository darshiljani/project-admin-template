import React from "react"
import { useLocation, Navigate } from "react-router-dom"
import useAuth from "@/routes/hooks/useAuth"
import AuthErrorPage from "@/components/error/AuthErrorPage"

export type AuthGuardProps = React.PropsWithChildren & {
  redirect?: boolean
}

const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  redirect = false,
}) => {
  const location = useLocation()
  const hasAuth = useAuth()
  if (hasAuth) {
    return children
  } else {
    if (redirect) {
      return <Navigate to={`/sign-in?redirect=${location.pathname}`} replace />
    }
    return <AuthErrorPage />
  }
}

export default AuthGuard
