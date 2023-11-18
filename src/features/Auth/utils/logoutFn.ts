import secureLocalStorage from "react-secure-storage"

const logoutFn = () => {
  secureLocalStorage.clear()
  window.location.href = "/sign-in"
}

export default logoutFn
