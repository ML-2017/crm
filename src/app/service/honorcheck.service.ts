import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { HonorcheckitemForm, HonorcheckitemBatchForm } from '../interface/from.interface';
import { RecognitionCheckParams } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class HonorcheckService {
  private URL = '/payment/cd/list';
  http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ============================   承兑认款列表  ================================== */
  /**
   * 获取列表数据
   * @param {object} params
   */
  getPaymentCdList(params?: object): Observable<ResponseListData> {
    return this._http.get(this.URL, params);
  }

  /**
   * 查看单个承兑认款数据
   * @param {number} autoID
   * @returns {ResponseData}
   */
  view(autoID: number): Observable<ResponseData> {
    return this._http.get(`/payment/cd/get/${autoID}`);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/payment/cd/delete', { ids: ids });
  }

  /**
* 承兑认款校验公司
* @returns {ResponseListData}
*/
  verificationCompany(): Observable<ResponseListData> {
    return this._http.get('/payment/cd/rectify');
  }
  /**
   * 编辑承兑认款
   * @param {HonorcheckitemForm} item
   * @returns {ResponseData}
   */
  addPaymentCd(item: HonorcheckitemForm): Observable<ResponseData> {
    return this._http.post(`/payment/cd/add`, item);
  }

  /**
   * 编辑承兑认款
   * @param {number} id
   * @param {HonorcheckitemForm} item
   * @returns {ResponseData}
   */
  editPaymentCd(id: number, item: HonorcheckitemForm): Observable<ResponseData> {
    return this._http.post(`/payment/cd/edit/${id}`, item);
  }
  /**===========================   承兑认款细单列表   =============================== */
  /**
   * 承兑认款细单列表
   * @param {object} params
   * @returns {ResponseListData}
   */
  getPaymentCdDtlList(params?: object): Observable<ResponseListData> {
    return this._http.get('/payment/cd/dtl/list', params);
  }

  /**
   * 主单审批
   * @param {number[]} ids
   * @param {boolean} audit 审批或是弃审
   * @returns {ResponseData}
   */
  mainVerify(ids: number[], audit: boolean): Observable<ResponseData> {
    return this._http.post('/payment/cd/verify', { ids: ids, audit: audit });
  }

  /**
   * 新增
   * @param {HonorcheckitemForm} item
   * @returns {ResponseData}
   */
  addCdDtl(item: HonorcheckitemForm): Observable<ResponseData> {
    return this._http.post('/payment/cd/dtl/add', item);
  }

  /**
   * 批量新增
   * @param {honorcheckitemBatchForm} item
   * @returns {ResponseData}
   */
  batchAddCdDtl(item: HonorcheckitemBatchForm): Observable<ResponseData> {
    return this._http.post('/payment/cd/batch', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {HonorcheckitemForm} item
   * @returns {ResponseData}
   */
  editDhDtl(id: number, item: HonorcheckitemForm): Observable<ResponseData> {
    return this._http.post(`/payment/cd/dtl/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[] | string[]} id
   * @param {number} sysCompanyId 所属公司ID
   * @returns {ResponseData}
   */
  removeCdDtl(ids: number[] | string[], sysCompanyId: number): Observable<ResponseData> {
    return this._http.post('/payment/cd/dtl/delete', { ids: ids, sys_company_id: sysCompanyId });
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  viewCdDtl(rowno: number): Observable<ResponseData> {
    return this._http.get(`/payment/cd/dtl/get/${rowno}`);
  }

  /**
   * 审批
   * @param {number[] | string[]} ids 行号
   * @param {boolean} audit 审批或是弃审
   * @returns {ResponseData}
   */
  verify(item: RecognitionCheckParams): Observable<ResponseData> {
    return this._http.post('/payment/cd/dtl/verify', item);
  }
}
