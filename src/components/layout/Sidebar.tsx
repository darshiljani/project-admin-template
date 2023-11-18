import { FC } from "react"
import useAuth from "@/routes/hooks/useAuth"
import Collapse from "@mui/material/Collapse"
import Stack from "@mui/material/Stack"
import Button from "@mui/material/Button"
import Link from "@mui/material/Link"
import { navigation } from "@/config/path"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft"
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight"
import { NavLink } from "react-router-dom"
import { useAtom } from "jotai"
import { openMenuAtom } from "@/store/localStorageAtoms"

const Sidebar: FC = () => {
  const hasAuth = useAuth()
  if (!hasAuth) {
    return null
  }
  const [menuOpen, setMenuOpen] = useAtom(openMenuAtom)

  const toggleSidebar = () => {
    setMenuOpen(!menuOpen)
  }

  return (
    <Stack direction="row" zIndex={999}>
      <Collapse orientation="horizontal" in={menuOpen} className="not-rounded">
        <Stack
          alignItems="center"
          columnGap={1}
          py={4}
          width="15vw"
          position="static"
          className="h-screen-no-nav w-screen-1/4 border"
          id="side-nav"
          sx={{ backgroundColor: "black", color: "white" }}
        >
          <Link
            component={NavLink}
            to={navigation.dashboard.path}
            textAlign="center"
          >
            {navigation.dashboard.label}
          </Link>
        </Stack>
      </Collapse>
      <Button
        size="small"
        variant="contained"
        color="info"
        onClick={toggleSidebar}
        className="not-rounded border"
      >
        {menuOpen ? <ChevronLeftIcon /> : <KeyboardDoubleArrowRightIcon />}
      </Button>
    </Stack>
  )
}

export default Sidebar
