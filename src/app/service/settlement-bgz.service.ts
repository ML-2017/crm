import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { SettleMentApplyBgzFrom, DeptBalanceForm, SettleMentApplyeditReserveInfoFrom } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class SettlementApplyBgzService {
  private URL: string = '/deposit/apply/list';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * 获取列表数据
   * @param {object} params
   * @returns {ResponseListData}
   */
  getListData(params: object): Observable<ResponseListData> {
    return this._http.get(this.URL, params);
  }

  /**
   * 添加数据
   * @param {SettleMentApplyBgzFrom} item
   * @returns {ResponseData}
   */
  add(item: SettleMentApplyBgzFrom): Observable<ResponseData> {
    return this._http.post('/deposit/apply/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {SettleMentApplyBgzFrom} item
   * @returns {ResponseData}
   */
  edit(id: number, item: SettleMentApplyBgzFrom): Observable<ResponseData> {
    return this._http.post(`/deposit/apply/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/deposit/apply/get/${id}`);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/deposit/apply/delete', { ids: ids });
  }

  /**
     * 编辑修改结算申请预留票折数据
     * @param {number} id
     * @param {SettleMentApplyeditReserveInfoFrom} item
     * @returns {ResponseData}
     */
  editReserveInfo(id: number, item: SettleMentApplyeditReserveInfoFrom): Observable<ResponseData> {
    return this._http.post(`/deposit/apply/editReserveInfo/${id}`, item);
  }

  /**
   * 更新预留票折
   * @param {number} id
   * @returns {ResponseData}
   */
  updateReserve(id: number): Observable<ResponseData> {
    return this._http.post(`/deposit/apply/allocation/${id}`);
  }
  /**=============================================== 细单 =============================================*/
  /**
   * 结算细单列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getDtlList(params: any): Observable<ResponseListData> {
    return this._http.get('/deposit/deliver_detail/list', params);
  }

  /**
   * 查看细单
   * @param {number} id
   * @returns {ResponseData}
   */
  dtlView(id: number): Observable<ResponseData> {
    return this._http.get(`/deposit/deliver_detail/get/${id}`);
  }

  /**
   * 新增细单
   * @param {settlementApplyDtlAddFrom} item
   * @returns {ResponseData}
   */
  dtlAdd(item: any): Observable<ResponseData> {
    return this._http.post('/deposit/deliver_detail/add', item);
  }

  /**
   * 编辑细单
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  dtlEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/deposit/deliver_detail/edit/${id}`, item);
  }

  /**
   * 通过细单新增发货单细单
   * @param {any} item
   * @returns {ResponseData}
   */
  addByDtl(item: any): Observable<ResponseData> {
    return this._http.post(`/deposit/deliver_detail/add_by_dtl`, item);
  }

  /**
   * 删除细单
   * @param {number} mainid 主单ID
   * @param {number[]} ids 细单ID
   * @returns {ResponseData}
   */
  dtlRemove(mainid: number, ids: number[]): Observable<ResponseData> {
    return this._http.post('/deposit/deliver_detail/delete', { apply_id: mainid, ids: ids });
  }

  /**
   * 删除所有细单
   * @param {number} mainid 主单ID
   * @returns {ResponseData}
   */
  dtlAllRemove(mainid: number): Observable<ResponseData> {
    return this._http.post('/deposit/deliver_detail/delete_all', { apply_id: mainid });
  }

  /**=============================================== 费用类型 =============================================*/
  /**
   * 费用类型列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getCostTypeList(params: any): Observable<ResponseListData> {
    return this._http.get('/deposit/fee_type/list', params);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  costTypeView(id: number): Observable<ResponseData> {
    return this._http.get(`/deposit/fee_type/get/${id}`);
  }

  /**
   * 新增
   * @param {any} item
   * @returns {ResponseData}
   */
  costTypeAdd(item: any): Observable<ResponseData> {
    return this._http.post('/deposit/fee_type/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  costTypeEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/deposit/fee_type/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  costTypeRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/deposit/fee_type/delete', { ids: ids });
  }

  /**=============================================== 费用明细 =============================================*/
  /**
   * 费用明细列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getCostDtlList(params: any): Observable<ResponseListData> {
    return this._http.get('/deposit/fee_detail/list', params);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  costDtlView(id: number): Observable<ResponseData> {
    return this._http.get(`/deposit/fee_detail/get/${id}`);
  }

  /**
   * 新增
   * @param {settlementApplyDtlAddFrom} item
   * @returns {ResponseData}
   */
  costDtlAdd(item: any): Observable<ResponseData> {
    return this._http.post('/deposit/fee_detail/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  costDtlEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/deposit/fee_detail/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number} mainid 主单ID
   * @param {number[]} ids 细单ID
   * @returns {ResponseData}
   */
  costDtlRemove(mainid: number, ids: number[]): Observable<ResponseData> {
    return this._http.post('/deposit/fee_detail/delete', { apply_id: mainid, ids: ids });
  }

  /**=============================================== 支出明细 =============================================*/
  /**
   * 支出明细列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getExpendDtlList(params: any): Observable<ResponseListData> {
    return this._http.get('/deposit/expend_detail/list', params);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  expendDtlView(id: number): Observable<ResponseData> {
    return this._http.get(`/deposit/expend_detail/get/${id}`);
  }

  /**
   * 新增
   * @param {settlementApplyDtlAddFrom} item
   * @returns {ResponseData}
   */
  expendDtlAdd(item: any): Observable<ResponseData> {
    return this._http.post('/deposit/expend_detail/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  expendDtlEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/deposit/expend_detail/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number} mainid 主单ID
   * @param {number[]} ids 细单ID
   * @returns {ResponseData}
   */
  expendDtlRemove(mainid: number, ids: number[]): Observable<ResponseData> {
    return this._http.post('/deposit/expend_detail/delete', { apply_id: mainid, ids: ids });
  }

  /** ======================================== 部门余额 ================================================== */
  /**
   * 部门余额列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getDeptBalanceList(params: any): Observable<ResponseListData> {
    return this._http.get('/deposit/balance/list', params);
  }

  /**
   * 新增
   * @param {DeptBalanceForm} item
   * @returns {ResponseData}
   */
  deptBalanceAdd(item: DeptBalanceForm): Observable<ResponseData> {
    return this._http.post('/deposit/balance/add', item);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deptBalanceRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/deposit/balance/delete', { ids: ids });
  }
}
