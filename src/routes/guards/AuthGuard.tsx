import React from "react"
import useAuth from "@/routes/hooks/useAuth"

export type AuthGuardProps = React.PropsWithChildren & {
  errorComponent?: React.ReactNode
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children, errorComponent }) => {
  const hasAuth = useAuth()
  return hasAuth ? children : errorComponent
}

export default AuthGuard
