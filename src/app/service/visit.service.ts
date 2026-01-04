import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { VisitForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class VisitService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getVisitList(params?: any): Observable<ResponseListData> {
        return this._http.get('/visit/list', params);
    }

    /**
     * 新增
     * @param {VisitForm} item
     * @returns {ResponseData}
     */
    add(item: VisitForm): Observable<ResponseData> {
        return this._http.post('/visit/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {VisitForm | {is_returned: boolean}} item
     * @returns {ResponseData}
     */
    edit(id: number, item: VisitForm | { is_returned: boolean }): Observable<ResponseData> {
        return this._http.post(`/visit/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/visit/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/visit/delete`, { ids: ids });
    }
    /** ==============================  客户拜访  ================================ */
    /**
    * 查看客户拜访
    * @param {number} id
    * @returns {ResponseData}
    */
    customerVisitGet(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/customer_visit/pc/get/${id}`);
    }
    /**
     * 编辑客户拜访
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    customerVisitEdit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/customer_visit/pc/edit/${id}`, item);
    }

    /**
 * 删除
 * @param {number[]} id
 * @returns {ResponseData}
 */
    customerVisitRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/customer_visit/pc/delete`, { ids: ids });
    }
    /** ==============================  医院拜访  ================================ */
    /**
    * 查看医院拜访
    * @param {number} id
    * @returns {ResponseData}
    */
    hospitalVisitGet(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/hospital_visit/pc/get/${id}`);
    }
    /**
     * 编辑医院拜访
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    hospitalVisitEdit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_visit/pc/edit/${id}`, item);
    }

    /**
 * 删除医院拜访
 * @param {number[]} id
 * @returns {ResponseData}
 */
    hospitalVisitRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/hospital_visit/pc/delete`, { ids: ids });
    }
}
