import { faker } from "@faker-js/faker"
import { localStorageKeys } from "@/config/localStorageKeys"
import secureLocalStorage from "react-secure-storage"

export const setTestLoginData = () => {
  const localStorageTestAuthData = [
    [localStorageKeys.AUTH_TOKEN, faker.internet.password({ length: 20 })],
    [localStorageKeys.NAME, faker.person.fullName()],
  ]

  localStorageTestAuthData.map((keyPair) =>
    secureLocalStorage.setItem(keyPair[0], keyPair[1]),
  )
}
