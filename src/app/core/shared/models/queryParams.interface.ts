export interface QueryParams {
  [key: string]: string | number | boolean | Array<string | number | boolean>;
}

export const initialQueryParams: QueryParams = {
  skip: 0,
  take: 50,
  sortOrder: 'asc',
  sortBy: 'name',
};
