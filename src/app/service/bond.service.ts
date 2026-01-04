import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { BondForm, BondDtlForm, BondDtlEditBindForm } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class BondService {
  private URL: string = '/bond/list';
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  // 获取列表数据
  getListData(params): Observable<ResponseListData> {
    return this._http.get(this.URL, params);
  }

  /**
   * 新增
   * @param {BondForm} item 新增数据
   * @returns {ResponseData}
   */
  add(item: BondForm): Observable<ResponseData> {
    return this.http.post('/bond/add', item);
  }

  /**
   * 编辑
   * @param {number} id 行ID
   * @param {BondForm} item 编辑数据
   * @returns {ResponseData}
   */
  edit(id: number, item: BondForm): Observable<ResponseData> {
    return this.http.post(`/bond/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/bond/get/${id}`).pipe(
      map(m => {
        m.data.dept_id = m.data.dept.id;
        return m;
      })
    );
  }

  /**
   * 删除
   * @param {number[]} ids 删除的行ID
   * @returns {ResponseData}
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this.http.post('/bond/delete', { ids: ids });
  }

  /** ========================================== 明细 ============================================= */
  // 获取细单列表数据
  getDtlListData(params): Observable<ResponseListData> {
    return this._http.get('/bond/dtl/list', params);
  }

  /**
   * 新增细单
   * @param {BondDtlForm} item
   * @returns {ResponseData}
   */
  addDtl(item: BondDtlForm): Observable<ResponseData> {
    return this._http.post('/bond/dtl/add', item);
  }

  /**
   * 编辑细单
   * @param {number} id
   * @param {BondDtlForm} item
   * @returns {ResponseData}
   */
  editDtl(id: number, item: BondDtlForm): Observable<ResponseData> {
    return this._http.post(`/bond/dtl/edit/${id}`, item);
  }

  /**
   * 删除细单
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeDtl(ids: number[]): Observable<ResponseData> {
    return this._http.post('/bond/dtl/delete', { ids: ids });
  }

  /**
   * 查看单个细单
   * @param {number} id
   * @returns {ResponseData}
   */
  viewDtl(id: number): Observable<ResponseData> {
    return this._http.get(`/bond/dtl/get/${id}`);
  }

  /**
   * 保证金明细审核
   * @param {number[]} ids
   * @param {number} status 1 审核 0 弃审
   * @returns {ResponseData}
   */
  dtlVerify(ids: number[], status: number): Observable<ResponseData> {
    return this._http.post('/bond/dtl/verify', { ids: ids, status: status });
  }

  /**
   * 关联保证金
   * @param {number} id
   * @returns {ResponseData}
   */
  bindBond(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_request/bind_bond/${id}`);
  }

  /**
   * 编辑绑定保证金
   * @param {BondDtlEditBindForm} item
   * @returns {ResponseData}
   */
  bondDtlEditBind(item: BondDtlEditBindForm): Observable<ResponseData> {
    return this._http.post('/bond/dtl/edit_bind', item);
  }


  /**
   * 获取保证金明细待审批数量
   * @returns {ResponseData}
   */
  getBondCount(): Observable<ResponseData> {
    return this._http.get('/bond/dtl/verify_count');
  }
}
