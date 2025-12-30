export interface ApiError {
  message: string
  status?: number
}

export interface ApiResponse<T = unknown> {
  data: T
}
