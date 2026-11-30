
export interface ApiResponse<T> {
  data: T
}

export interface ApiPaginationResponse<T> {
  data: T[]
  meta: {
    totalCount: number
    page: number
    limit: number
    pageCount: number
  }
}

export interface ApiError {
  errors: {
    message: string
  }[]
}
