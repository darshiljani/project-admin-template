import envs from '@/config/envs'
import { FailedToFetchAccessTokenError } from './FailedToFetchAccessToken'

export const fetchAccessToken = async (): Promise<string> => {
  const res = await fetch(`${envs.API_URL}`, {
    method: 'POST',
    mode: 'cors',
  })

  if (res.status !== 200) {
    throw new FailedToFetchAccessTokenError(res.status)
  }

  const json = await res.json()
  return json.access_token
}