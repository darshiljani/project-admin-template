/**
 * Use environment variables via this `envs` object.
 * When we need a new environment variable, make sure to add it here.
 *
 * NOTE: We can't use the `process.env.meta['name']` way. See: https://vitejs.dev/guide/env-and-mode.html#production-replacement.
 */

const envs = {
  API_URL: process.env.API_URL || '',
}

/**
 * Throws an error when any of environment variables are unset.
 * Execute this function before rendering.
 */
export const init = (): void => {
  console.debug('Environment variables: ', envs)
  const undefineds = Object.entries(envs).filter(
    ([, value]) => value === undefined
  )
  if (undefineds.length !== 0) {
    throw new Error(
      'Some environment variables are unset. To see the details, check the debug-level logs.'
    )
  }
}

export default envs
