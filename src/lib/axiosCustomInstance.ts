import { localStorageKeys } from "@/config/localStorageKeys"
import { fetchAccessToken } from "@/features/Auth/utils/fetchAccessToken"
import Axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios"

const createAxiosInstance = () => {
  const instance = Axios.create({
    baseURL: process.env.API_URL,
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
    },
  })

  instance.interceptors.request.use(async (config) => {
    const accessToken = await (async () => {
      const existingToken = localStorage.getItem(localStorageKeys.AUTH_TOKEN)
      if (existingToken) return existingToken

      const fetchedToken = await fetchAccessToken()
      localStorage.setItem(
        localStorageKeys.AUTH_TOKEN,
        JSON.stringify(fetchedToken),
      )
      return fetchedToken
    })()

    config.headers.authorization = `Token ${JSON.parse(accessToken)}`

    return config
  })

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response.status === 401) {
        localStorage.removeItem(localStorageKeys.AUTH_TOKEN)
      }
      return Promise.reject(error)
    },
  )

  return instance
}

const instance = createAxiosInstance()

export const axiosCustomInstance = async <T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig,
): Promise<AxiosResponse<T>> => {
  const source = Axios.CancelToken.source()

  const promise = instance({
    ...config,
    ...options,
    cancelToken: source.token,
  })

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  promise.cancel = () => {
    source.cancel("Query was cancelled")
  }

  return promise
}

export default axiosCustomInstance

export type ErrorType<Error> = AxiosError<Error>
