import { useQuery, useMutation } from "@tanstack/react-query"
import type {
  UseQueryOptions,
  UseMutationOptions,
  QueryFunction,
  MutationFunction,
  UseQueryResult,
  QueryKey,
} from "@tanstack/react-query"

import { SignInCredentialsSchemaType } from "./api.schema"

import { axiosCustomInstance } from "../lib/axiosCustomInstance"
import type { ErrorType } from "../lib/axiosCustomInstance"
import { useMutationOptions } from "../config/useMutationOptions"
import { useQueryOptions } from "../config/useQueryOptions"

type AwaitedInput<T> = PromiseLike<T> | T

type Awaited<O> = O extends AwaitedInput<infer T> ? T : never

export const loginUser = (credentials: SignInCredentialsSchemaType) => {
  return axiosCustomInstance<string>({
    url: `/auth/login`,
    method: "post",
    data: credentials,
  })
}
