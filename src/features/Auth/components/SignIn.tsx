import { FC } from "react"
import { useForm } from "react-hook-form"
import {
  SignInCredentialsSchema,
  SignInCredentialsSchemaType,
} from "@/models/api.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { SubmitHandler } from "node_modules/react-hook-form/dist/types"
import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import { setTestLoginData } from "../utils/setTestLogin"
import { useNavigate, useSearchParams } from "react-router-dom"
import useAuth from "@/routes/hooks/useAuth"
import { navigation } from "@/config/path"

export const SignIn: FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const hasAuth = useAuth()

  if (hasAuth) {
    navigate(navigation.dashboard.path, {})
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInCredentialsSchemaType>({
    resolver: zodResolver(SignInCredentialsSchema),
  })

  const onSubmit: SubmitHandler<SignInCredentialsSchemaType> = (data) => {
    console.info(data)
    setTestLoginData()
    navigate(searchParams.get("redirect") ?? navigation.home.path)
  }

  return (
    <Box className="h-screen-no-nav w-screen-1/2 mx-auto">
      <Stack justifyContent="center" className="h-screen-no-nav">
        <Stack
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          justifyContent="center"
          gap={4}
          p={8}
          className="rounded"
        >
          <TextField
            label="Email"
            placeholder="abc@xyz.com"
            error={!!errors?.email}
            helperText={errors?.email?.message}
            {...register("email")}
          />
          <TextField
            label="Password"
            helperText={errors?.password?.message}
            {...register("password")}
          />
          <Button type="submit" variant="contained" color="success">
            Log in
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
