import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseData } from '../interface/basis.interface';
import { PromoterForm, PromoterFavorForm, PromoterShareForm, promoterMergeForm, bindCustomerForm } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class PromoterManagementService {
  private URL: string = '/promoter/list';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }


  /**
* 查看推广人信息
* @param {number} id
* @returns {ResponseData}
*/
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/promoter/get/${id}`).pipe(
      map((m) => {
        m.data.operator_id = m.data.operator && m.data.operator.id;
        return m;
      })
    );
  }

  /**
   * 新增
   * @param {PromoterForm} item
   */
  addPromoter(item: PromoterForm): Observable<ResponseData> {
    return this._http.post('/promoter/add', item);
  }

  /**
   * 保存数据
   * @param {number} id
   * @param {PromoterForm} item
   * @returns {ResponseData}
   */
  editPromoter(id: number, item: PromoterForm): Observable<ResponseData> {
    return this._http.post(`/promoter/edit/${id}`, item);
  }

  /**
 * 删除数据
 * @param {number[]} id
 * @returns {ResponseData}
 */
  removedPromoter(ids: number[]): Observable<ResponseData> {
    return this._http.post('/promoter/delete', { ids: ids });
  }

  /**
   * 收录客户
   * @param {PromoterFavorForm} item
   */
  promoterFavor(item: PromoterFavorForm): Observable<ResponseData> {
    return this._http.post('/promoter/favor', item);
  }

  /**
   * 推广人变更记录
   * @param {any} item
   * @returns {ResponseData}
   */
  promoterChangeList(item: { id: number }): Observable<ResponseData> {
    return this._http.get('/promoter/change_list', item);
  }

  /**
   * 共享推广人
   * @param {PromoterShareForm} item
   * @returns {ResponseData}
   */
  promoterShare(item: PromoterShareForm): Observable<ResponseData> {
    return this._http.post('/promoter/share', item);
  }

  /**
 * 终端合并
 * @param {number} id
 * @param {promoterMergeForm} params
 * @returns {ResponseData}
 */
  promoterMerge(id: number, params: promoterMergeForm): Observable<ResponseData> {
    return this._http.post(`/promoter/merge/${id}`, params);
  }


  /**
   * 绑定客户
   * @param {number} id
   * @param {bindCustomerForm} params
   * @returns {ResponseData}
   */
  bindCustomer(id: number, params: bindCustomerForm): Observable<ResponseData> {
    return this._http.post(`/promoter/relation_customers/${id}`, params);
  }
}
