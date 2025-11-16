export interface ApiResponse<T> {
  message: string;
  resource?: T;
  status: number;
}
