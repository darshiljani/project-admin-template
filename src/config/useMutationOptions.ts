export const useMutationOptions = (options: any) => ({
  ...options,
  retry: 1,
})
export default useMutationOptions
