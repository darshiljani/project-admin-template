import createTheme from "@mui/material/styles/createTheme"

export const theme = createTheme({
  palette: {
    // primary: {
    //   "main": "#435585",
    //   "100": "#818FB4",
    //   "900": "#363062",
    // },
    // text: {
    //   primary: "#000",
    //   secondary: "#F5E8C7",
    // },
    primary: {
      100: "#ecf39e",
      light: "#90a955",
      main: "#4f772d",
      700: "#31572c",
      dark: "#132a13",
    },
    secondary: {
      light: "#f4d35e",
      main: "#ee964b",
      dark: "#f95738",
    },
    tonalOffset: { light: 0.6, dark: 0.4 },
  },
})
