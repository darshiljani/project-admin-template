import { FC } from "react"
import AppHeader from "./AppHeader"
import Sidebar from "./Sidebar"
import { Outlet, ScrollRestoration } from "react-router-dom"

const AppLayout: FC = () => {
  return (
    <div className="min-h-screen max-w-screen m-0 p-0">
      <ScrollRestoration />
      <AppHeader />
      <div className="h-screen-no-nav">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout
