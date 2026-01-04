import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData, ResponseTargetListData, ResponseMajorListData } from 'app/interface/basis.interface';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }
  /** ==============================  统计区块  ================================ */
  blockData(): Observable<ResponseData> {
    return this.http.get('/dashboard/block_data');
  }

  getCalendarVisit(year: number, month: number): Observable<ResponseListData> {
    return this.http.get('/dashboard/calendar_data', { y: year, m: month });
  }

  getTargetMoney(): Observable<ResponseTargetListData> {
    return this.http.get('/cabin/core/target.achieve', { target: 'year' });
  }

  getMajorProduct(): Observable<ResponseMajorListData> {
    return this.http.get('/cabin/product/rate.of.sale');
  }

  /**
   * 问题查询
   * @param {params} object
   * @returns {ResponseData}
   */
  queryCheck(params: object): Observable<ResponseData> {
    return this.http.get('/admin/check', params);
  }


  /**
   * 获取预警信息
   * @returns {ResponseData}
   */
  getWarningInfo(): Observable<ResponseData> {
    return this.http.get('/dashboard/business_warning_data');
  }
}
