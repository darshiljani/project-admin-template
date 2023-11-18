type NavigationChildren = {
  path: string
  label: string
}

export type NavigationObj = {
  path: string
  label: string
  children: {
    [key: string]: NavigationChildren
  }
}

type Navigation = {
  [key: string]: NavigationObj
}

export const navigation: Navigation = {
  dashboard: {
    path: "/dashboard",
    label: "Dashboard",
    children: {},
  },
}
