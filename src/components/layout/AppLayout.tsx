import { FC } from "react"
import AppHeader from "./AppHeader"
import Sidebar from "./Sidebar"
import { Outlet } from "react-router-dom"
import useAuth from "@/routes/hooks/useAuth"

const AppLayout: FC = () => {
  const hasAuth = useAuth()

  return (
    <div className="min-h-screen max-w-screen m-0 p-0">
      <AppHeader />
      {hasAuth && <Sidebar />}
      <Outlet />
    </div>
  )
}

export default AppLayout
