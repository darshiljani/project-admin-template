export const useQueryOptions = (options: any) => ({
  ...options,
  staleTime: 60000,
  cacheTime: 300000, // default
})
export default useQueryOptions