import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { FC } from "react"
import { RouterProvider } from "react-router-dom"
import { CssBaseline, ThemeProvider } from "@mui/material"
import { theme } from "@/config/theme"
import { router } from "@/routes"
import { Suspense } from "react"
import AppLoading from "@/components/loading/AppLoading"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
})

export const AppProvider: FC = () => {
  return (
    <Suspense fallback={AppLoading}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </ThemeProvider>
    </Suspense>
  )
}
