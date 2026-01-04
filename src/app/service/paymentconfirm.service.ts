import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { PaymentDhDtlForm, PaymentDhDtlBatchForm, RecognitionCheckParams } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class PaymentConfirmService {
  private URL = '/payment/dh/list';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ============================   电汇认款列表  ================================== */
  /**
   * 获取列表数据
   * @param {object} params
   */
  getPaymentDhList(params?: object): Observable<ResponseListData> {
    return this._http.get(this.URL, params);
  }

  /**
   * 查看单个电汇认款数据
   * @param {number} autoID
   * @returns {ResponseData}
   */
  view(autoID: number): Observable<ResponseData> {
    return this._http.get(`/payment/dh/get/${autoID}`);
  }

  /**
* 主单审批
* @param {number[]} ids
* @param {boolean} audit 审批或是弃审
* @returns {ResponseData}
*/
  mainVerify(ids: number[], audit: boolean): Observable<ResponseData> {
    return this._http.post('/payment/dh/verify', { ids: ids, audit: audit });
  }

  /**
* 校验公司
* @returns {ResponseListData}
*/
  verificationCompany(): Observable<ResponseListData> {
    return this._http.get('/payment/dh/rectify');
  }

  /**
* 删除
* @param {number[]} ids
* @returns {ResponseData}
*/
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/payment/dh/delete', { ids: ids });
  }

  /**
* 编辑电汇认款
* @param {PaymentDhDtlForm} item
* @returns {ResponseData}
*/
  addPaymentCd(item: PaymentDhDtlForm): Observable<ResponseData> {
    return this._http.post(`/payment/dh/add`, item);
  }

  /**
* 编辑电汇认款
* @param {number} id
* @param {PaymentDhDtlForm} item
* @returns {ResponseData}
*/
  editPaymentCd(id: number, item: PaymentDhDtlForm): Observable<ResponseData> {
    return this._http.post(`/payment/dh/edit/${id}`, item);
  }
  /**===========================   电汇认款细单列表   =============================== */
  /**
   * 电汇认款细单列表
   * @param {object} params
   * @returns {ResponseListData}
   */
  getPaymentDhDtlList(params?: object): Observable<ResponseListData> {
    return this._http.get('/payment/dh/dtl/list', params);
  }

  /**
   * 新增
   * @param {PaymentDhDtlForm} item
   * @returns {ResponseData}
   */
  addDhDtl(item: PaymentDhDtlForm): Observable<ResponseData> {
    return this._http.post('/payment/dh/dtl/add', item);
  }

  /**
   * 批量新增
   * @param {PaymentDhDtlBatchForm} item
   * @returns {ResponseData}
   */
  batchAddDhDtl(item: PaymentDhDtlBatchForm): Observable<ResponseData> {
    return this._http.post('/payment/dh/batch', item);
  }


  /**
   * 编辑
   * @param {number} id
   * @param {PaymentDhDtlForm} item
   * @returns {ResponseData}
   */
  editDhDtl(id: number, item: PaymentDhDtlForm): Observable<ResponseData> {
    return this._http.post(`/payment/dh/dtl/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[] | string[]} id
   * @param {number} sysCompanyId
   * @returns {ResponseData}
   */
  removeDhDtl(ids: number[] | string[], sysCompanyId: number): Observable<ResponseData> {
    return this._http.post('/payment/dh/dtl/delete', { ids: ids, sys_company_id: sysCompanyId });
  }

  /**
   * 查看
   * @param {number} id 明细ID
   * @param {number} sysCompanyId 所属公司
   * @returns {ResponseData}
   */
  viewDhDtl(rowno: number, sysCompanyId: number): Observable<ResponseData> {
    return this._http.get(`/payment/dh/dtl/get/${rowno}?sys_company_id=${sysCompanyId}`);
  }

  /**
   * 审批
   * @param {RecognitionCheckParams} item
   * @returns {ResponseData}
   */
  verify(item: RecognitionCheckParams): Observable<ResponseData> {
    return this._http.post('/payment/dh/dtl/verify', item);
  }
}
