import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"

const AuthErrorPage = () => {
  return (
    <Stack
      justifyContent="center"
      alignItems="center"
      className="h-screen-no-nav"
      gap={2}
    >
      <Typography variant="h3" className="bold" color="error">
        Unauthorised!
      </Typography>
      <Typography>
        You do not have the proper credentials to access this page!
      </Typography>
    </Stack>
  )
}

export default AuthErrorPage
