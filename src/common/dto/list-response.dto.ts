export interface ListResponseDto<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export interface ItemResponseDto<T> {
  item: T;
}
