import axios, { AxiosError } from 'axios'
import { env } from '@/lib/env'
import { useSession } from '@/stores/session'

/** Error type every API call rejects with, so screens only deal with one shape. */
export class ApiError extends Error {
  readonly status: number
  constructor(message: string, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 60_000,
  headers: { Accept: 'application/json' },
})

http.interceptors.request.use((config) => {
  const token = useSession.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (response) => {
    // The Laravel API sometimes answers HTTP 200 with { status: false, message }.
    const body = response.data as { status?: unknown; message?: unknown } | undefined
    if (body && typeof body === 'object' && body.status === false) {
      throw new ApiError(String(body.message ?? 'Request failed'), response.status)
    }
    return response
  },
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status ?? 0
    if (status === 401) {
      useSession.getState().signOut()
      return Promise.reject(new ApiError('Unauthorized! Please login again.', 401))
    }
    const serverMessage = error.response?.data?.message
    if (serverMessage) return Promise.reject(new ApiError(serverMessage, status))
    if (error.code === 'ECONNABORTED') return Promise.reject(new ApiError('The server took too long to respond.', status))
    if (!error.response) return Promise.reject(new ApiError('Cannot reach the server. Check your connection.', 0))
    return Promise.reject(new ApiError('Something went wrong with the server!', status))
  },
)

export function errorMessage(error: unknown, fallback = 'Something went wrong!'): string {
  if (error instanceof ApiError) return error.message
  if (error instanceof Error && error.message) return error.message
  return fallback
}
