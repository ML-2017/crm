import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';

@Injectable({
  providedIn: 'root',
})
export class SaleActionService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }
  /**====================================================================== 商业拜访 ================================================================= */
  /**
   * 删除商业拜访
   * @param {number[]} id
   * @returns {ResponseData}
   */
  removeDeliveryCompanyVisit(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/delivery_company_visit/pc/delete`, { ids: ids });
  }

  /**====================================================================== 终端拜访 ================================================================= */
  /**
   * 删除商业拜访
   * @param {number[]} id
   * @returns {ResponseData}
   */
  removeDrugstoreVisit(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/drugstore_visit/pc/delete`, { ids: ids });
  }

  /**====================================================================== 外出管理 ================================================================= */
  /**
   * 删除商业拜访
   * @param {number[]} id
   * @returns {ResponseData}
   */
  removeVisitPlan(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/visit_plan/pc/delete`, { ids: ids });
  }

  /**
 * 新增外出计划
 * @param {any} item
 * @returns {ResponseData}
 */
  addVisitPlan(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/visit_plan/pc/add', item);
  }

  /**
   * 编辑外出计划
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editVisitPlan(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/visit_plan/pc/edit/${id}`, item);
  }

  /**
 * 外出计划提报OA
 * @param {number} id
 * @returns {ResponseData}
 */
  auditVisitPlan(id: number): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/visit_plan/pc/audit/${id}`);
  }

  /**
   * 查看外出管理
   * @param {number} id
   * @returns {ResponseData}
   */
  viewVisitPlan(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/visit_plan/pc/get/${id}`);
  }

  /**
   * 列表添加客户拜访
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  addCustomerVisit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/customer_visit/pc/add_visit/${id}`, item);
  }

  /**
   * 添加医院拜访
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  addHospitalVisit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/hospital_visit/pc/add_visit/${id}`, item);
  }

  /**
   * 添加商业拜访
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  addDeliveryCompanyVisit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/delivery_company_visit/pc/add_visit/${id}`, item);
  }

  /**
   * 添加终端拜访
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  addDrugstoreVisit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/drugstore_visit/pc/add_visit/${id}`, item);
  }

  /**
   * 添加非拜访事项
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  addNonVisit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/unvisited_matters/pc/add_visit/${id}`, item);
  }
}