import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { twoRateForm } from '../interface/from.interface';
@Injectable({
  providedIn: 'root',
})
export class twoRateService {
  public http: _HttpClient;
  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }
  /**============================================ 两率表管理 =============================================== */
  /**
   * 新增
   * @param {twoRateForm} item
   * @returns {ResponseData}
   */
  addTwoRate(item: twoRateForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/two_rate/add', item);
  }

  /**
* 编辑
* @param {number} id
* @param {twoRateForm} item
* @returns {ResponseData}
*/
  editTwoRate(id: number, item: twoRateForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/two_rate/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   */
  viewTwoRate(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/two_rate/get/${id}`);
  }

  /**
* 删除
* @param {number[]} ids
*/
  removeTwoRate(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/two_rate/delete', { ids: ids });
  }

  /**
* 查看关联流向
* @param {number} id
*/
  viewTwoRateFlow(id: number, params: any): Observable<ResponseData> {
    return this._http.get(`/alias/two_rate/getFlowData/${id}`, params);
  }

  /**
* 查看提报销量
* @param {number} id
*/
  viewTwoRateTb(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/two_rate/getTb/${id}`);
  }


  /**
* 编辑
* @param {number} id
* @returns {ResponseData}
*/
  editTwoRateTb(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/two_rate/editTb/${id}`, item);
  }

}
