import secureLocalStorage from "react-secure-storage"
import { localStorageKeys } from "@/config/localStorageKeys"

const useAuth = () => {
  const hasAuth = secureLocalStorage.getItem(localStorageKeys.AUTH_TOKEN)
  return !!hasAuth
}

export default useAuth
