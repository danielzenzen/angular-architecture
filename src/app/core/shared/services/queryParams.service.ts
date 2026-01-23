import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { QueryParams } from '../models/queryParams.interface';

@Injectable({
  providedIn: 'root',
})
export class QueryParamsService {
  setParams(queryParams: QueryParams | any): HttpParams {
    let params = new HttpParams();
    Object.keys(queryParams).forEach((key: any) => {
      if (queryParams[key] === undefined || queryParams[key] === null || queryParams[key] === '') return;
      params = params.append(key, queryParams[key]);
    });
    return params;
  }
}
