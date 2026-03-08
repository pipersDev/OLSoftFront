import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { HELPER_CONST } from '../helper/helper-const'
import { Observable } from 'rxjs';
import { Merchant } from '../models/merchant.model';

@Injectable({
  providedIn: 'root',
})
export class MerchantService {

  constructor(private http: HttpClient) {}

  getMerchants(): Observable<any> {
    return this.http.get(`${HELPER_CONST.ApiUrl}/Merchants`)
    .pipe(tap(res => res));
  }

  createMerchant(data: Merchant): Observable<any> {
    return this.http.post(`${HELPER_CONST.ApiUrl}/Merchants`, data)
    .pipe(tap(res => res));
  }

  updateMerchant(merchantId: number, data: Merchant): Observable<any> {
    return this.http.put(`${HELPER_CONST.ApiUrl}/Merchants/${merchantId}`, data)
    .pipe(tap(res => res));
  }

  deleteMerchant(id: number): Observable<any> {
    return this.http.delete(`${HELPER_CONST.ApiUrl}/Merchants/${id}`)
    .pipe(tap(resp => resp))
  }
}
