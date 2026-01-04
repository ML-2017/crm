import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';

@Injectable({
  providedIn: 'root',
})
export class PureMarketService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = _http;
  }

  /**
   * 部门指标完成
   * @param {month|year|quarter} target
   * @returns {ResponseListData}
   */
  cabinCoreDepartTarget(
    target: 'month|year|quarter',
  ): Observable<ResponseListData> {
    return this._http.get('/cabin/core/depart_target', { target });
  }

  /**
   * 销售额趋势/分值趋势
   * @param {1|2} type 类型 1金额 2分值
   * @return {ResponseData}
   */
  cabinCoreSaleTrend(type: 1 | 2): Observable<ResponseData> {
    return this._http.get('/cabin/core/sale_trend', { type });
  }

  /**
   * 月度年度季度达成
   */
  cabinCorePerformanceInfo(): Observable<ResponseData> {
    return this._http.get('/cabin/core/performance_info');
  }
}
