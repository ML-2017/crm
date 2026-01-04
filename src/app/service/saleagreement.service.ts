import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import {
  AgreementForm,
  AgreementDtlForm,
  BatchagreementDtlForm,
  AgreementHSeasonTasks,
  AdjustmentDateForm
} from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class SaleagreementService {
  private URL: string = '/agreement/add';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ===================================  销售协议  ==================================== */
  /**
   * 获取列表数据
   * @param {object} params
   * @returns {ResponseListData}
   */
  getGoodsData(params?: object): Observable<ResponseListData> {
    return this.http.get(this.URL, params);
  }

  /**
   * 新增
   * @param {AgreementForm} item
   * @returns {ResponseData}
   */
  add(item: AgreementForm): Observable<ResponseData> {
    return this._http.post('/agreement/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {AgreementForm} item
   * @returns {ResponseData}
   */
  edit(id: number, item: AgreementForm): Observable<ResponseData> {
    return this._http.post(`/agreement/edit/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/agreement/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/agreement/get/${id}`).pipe(
      map(m => {
        m.data['settle_type'] = parseInt(m.data['settle_type']);
        m.data['entrust'] = [m.data.entrust_start, m.data.entrust_end];
        return m;
      }),
    );
  }

  /** ===================================  销售协议细单  ==================================== */
  /**
   * 获取列表数据
   * @param {object}
   */
  getDtlData(params?: object): Observable<ResponseListData> {
    return this._http.get('/agreement/dtl/list', params);
  }

  /**
   * 新增
   * @param {AgreementDtlForm} item
   * @returns {ResponseData}
   */
  addDtl(item: AgreementDtlForm): Observable<ResponseData> {
    return this._http.post('/agreement/dtl/add', item);
  }

  /**
   * 批量新增细单
   * @param {BatchagreementDtlForm} item
   * @returns {ResponseData}
   */
  batchAddDtl(item: BatchagreementDtlForm): Observable<ResponseData> {
    return this._http.post('/agreement/dtl/add_some', item);
  }

  /**
   * 根据价格商品批量新增协议记录
   * @param {BatchagreementDtlForm} item
   * @returns {ResponseData}
   */
  batchPriceAddDtl(item: BatchagreementDtlForm): Observable<ResponseData> {
    return this._http.post('/agreement/dtl/add_some_by_price', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {AgreementDtlForm} item
   */
  editDtl(id: number, item: AgreementDtlForm): Observable<ResponseData> {
    return this._http.post(`/agreement/dtl/edit/${id}`, item);
  }

  /**
   * 编辑审协议审核编码
   * @param {number} id 行ID
   * @param {string} code 审核编码
   * @returns {ResponseData}
   */
  editVerifyCode(id: number, code: string): Observable<ResponseData> {
    return this._http.post(`/agreement/edit_verify_code/${id}`, {
      verify_code: code,
    });
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  removeDtl(ids: number[]): Observable<ResponseData> {
    return this._http.post('/agreement/dtl/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   */
  viewDtl(id: number): Observable<ResponseData> {
    return this._http.get(`/agreement/dtl/get/${id}`);
  }

  /**
   * 新增医院季度开发任务
   * @param {AgreementForm} data
   */
  addHospitalSeason(
    id: number,
    data: {
      agreement_h_season_tasks: AgreementHSeasonTasks[];
    },
  ): Observable<ResponseData> {
    return this._http.post('/agreement/save-hospital-season-tasks/' + id, data);
  }


  /** ===================================  借支协议  ==================================== */
  /**
   * 调整还期
   * @param {number} id
   * @param {AdjustmentDateForm} item
   */
  adjustmentDate(id: number, item: AdjustmentDateForm): Observable<ResponseData> {
    return this._http.post(`/agreement/loan/edit/${id}`, item);
  }

  /**
   * 删除借支协议
   * @param {number[]} ids
   */
  removeLoan(ids: number[]): Observable<ResponseData> {
    return this._http.post('/agreement/loan/delete', { ids: ids });
  }

}
