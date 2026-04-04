import type { AxiosError } from 'axios'

// Extracts a user-readable error message from an Axios error response.
// Falls back to `fallback` if no message is available from the server.
export function extractApiErrorMessage(err: unknown, fallback: string): string {
  const axiosErr = err as AxiosError<{ message?: string }>
  return axiosErr?.response?.data?.message ?? fallback
}
