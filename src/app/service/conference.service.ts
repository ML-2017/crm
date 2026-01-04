import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  public URL: string = '/sale_request/list';
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * 新增会议
   * @param {any} item
   * @returns {ResponseData}
   */
  addMeeting(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_pc/add', item);
  }

  /**
   * 编辑会议
   * @param {any} item
   * @returns {ResponseData}
   */
  editMeeting(id, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_pc/edit/${id}`, item);
  }
  /**
   * 判断角色
   * @returns {ResponseData}
   */
  getIsManager(): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/conferences_pc/is_manager`);
  }
  /**
* 现存量查询
* @param {any} params
* @returns {ResponseListData}
*/
  goodsStockList(params: any): Observable<ResponseListData> {
    return this._http.get('/goods/stock/list', params);
  }
  /**
   * 单个会议详情
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/conferences_pc/get/${id}`);
  }

  /**
   * 新增协访记录
   * @param {any} item
   * @returns {ResponseData}
   */
  addCovisitRecord(item: any): Observable<ResponseData> {
    return this._http.post(
      '/sales_behavior/conferences_pc/add_covisit_record',
      item,
    );
  }
  /**
   * 编辑协访记录
   * @param {any} item
   * @returns {ResponseData}
   */
  editCovisitRecord(id, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_pc/edit_covisit_record/${id}`, item);
  }
  /**
   * 删除协访记录
   * @param {number[]} id
   * @returns {ResponseData}
   */
  removeCovisitRecord(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_pc/delete_covisit_record`, { ids: ids });
  }
  /**
   * 单个协访记录详情
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
  getCovisitRecord(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/conferences_pc/get_covisit_record/${id}`);
  }

  /**
   * 新增会议总结
   * @param {any} item
   * @returns {ResponseData}
   */
  addSummary(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_pc/add_summary', item);
  }

  /**
   * 编辑会议总结
   * @param {any} item
   * @param {number} id
   * @returns {ResponseData}
   */
  editSummary(id: number, item: any): Observable<ResponseData> {
    return this._http.post(
      `/sales_behavior/conferences_pc/edit_summary/${id}`,
      item,
    );
  }

  /**
   * 会议提交OA审批
   * @param {number} id 会议ID
   * @returns {ResponseData}
   */
  conferencesOaCheck(id: number): Observable<ResponseData> {
    return this._http.get(
      `/sales_behavior/conferences_pc/submit_conferences/${id}`,
    );
  }

  /**
   * 总结提报OA
   * @param {number} id 会议ID
   * @returns {ResponseData}
   */
  summaryConferencesOACheck(id: number): Observable<ResponseData> {
    return this._http.get(
      `/sales_behavior/conferences_pc/submit_summary/${id}`,
    );
  }
  /**
   * 开始会议
   * @param {any} item
   * @returns {ResponseData}
   */
  startMeeting(id, item: any): Observable<ResponseData> {
    return this._http.post(
      `/sales_behavior/conferences_pc/start_meeting/${id}`,
      item,
    );
  }

  /**
   * 结束会议
   * @param {any} item
   * @returns {ResponseData}
   */
  endMeeting(id, item: any): Observable<ResponseData> {
    return this._http.post(
      `/sales_behavior/conferences_pc/end_meeting/${id}`,
      item,
    );
  }

  /**
   * 复制会议申请
   * @param {number} id
   */
  copyConference(id: number): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_pc/copy/${id}`);
  }

  /**
   * 新增领料信息
   * @param {any} item
   * @returns {ResponseData}
   */
  addConferencesMaterial(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_pc/add_conferences_material', item);
  }

  /**
   * 编辑领料信息
   * @param {any} item
   * @param {number} id
   * @returns {ResponseData}
   */
  editConferencesMaterial(id: number, item: any): Observable<ResponseData> {
    return this._http.post(
      `/sales_behavior/conferences_pc/edit_conferences_material/${id}`,
      item,
    );
  }

  /**
 * 单个领料信息
 * @param {number} id 主单ID
 * @returns {ResponseData}
 */
  getConferencesMaterial(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/conferences_pc/get_conferences_material/${id}`);
  }


  /**
 * 删除领料信息
 * @param {number[]} id
 * @returns {ResponseData}
 */
  deleteConferencesMaterial(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_pc/delete_conferences_material`, { ids: ids });
  }



  /**
 * 新增补领料信息
 * @param {any} item
 * @returns {ResponseData}
 */
  addReplenishConferencesMaterial(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_pc/add_conferences_meeting_summary_material', item);
  }

  /**
   * 编辑补领料信息
   * @param {any} item
   * @param {number} id
   * @returns {ResponseData}
   */
  editReplenishConferencesMaterial(id: number, item: any): Observable<ResponseData> {
    return this._http.post(
      `/sales_behavior/conferences_pc/edit_conferences_meeting_summary_material/${id}`,
      item,
    );
  }

  /**
 * 单个补领料信息
 * @param {number} id 主单ID
 * @returns {ResponseData}
 */
  getReplenishConferencesMaterial(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/conferences_pc/get_conferences_meeting_summary_material/${id}`);
  }


  /**
 * 删除补领料信息
 * @param {number[]} id
 * @returns {ResponseData}
 */
  deleteReplenishConferencesMaterial(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_pc/delete_conferences_meeting_summary_material`, { ids: ids });
  }
}
