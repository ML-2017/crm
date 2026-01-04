import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import {
    CustomerForm,
    CustomerMigrateMoveSingle,
    CustomerMigrateMoveArea,
    CustomerMigrateMoveAll,
    CustomerSalesmanForm,
} from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class CustomerManagementService {
    private URL: string = '/customer/list';
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 获取客户列表数据
     * @param {object} params
     * @returns {ResponseListData}
     */
    getCustomerList(params?: object): Observable<ResponseListData> {
        return this._http.get(this.URL, params);
    }

    /**
     * 查看客户信息
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/customer/get/${id}`).pipe(
            map((m) => {
                m.data.operator_id = m.data.operator && m.data.operator.id;
                return m;
            })
        );
    }

    /**
     * 新增
     * @param {CustomerForm} item
     */
    add(item: CustomerForm): Observable<ResponseData> {
        return this._http.post('/customer/add', item);
    }

    /**
     * 保存数据
     * @param {number} id
     * @param {CustomerForm} item
     * @returns {ResponseData}
     */
    save(id: number, item: CustomerForm): Observable<ResponseData> {
        return this._http.post(`/customer/edit/${id}`, item);
    }

    /**
     * 更新状态
     * @param {number} id
     * @returns {ResponseData}
     */
    update(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/customer/edit-status/${id}`, item);
    }

    /**
     * 删除数据
     * @param {number[]} id
     * @returns {ResponseData}
     */
    removed(ids: number[]): Observable<ResponseData> {
        return this._http.post('/customer/delete', { ids: ids });
    }

    /**
     * 客户转正
     * @param {number[]} ids
     */
    custormeFormal(ids: number[]): Observable<ResponseData> {
        return this._http.post('/customer/formal', { ids: ids });
    }

    /**
     * 收录客户
     * @param {number[]} ids
     */
    custormeFavor(ids: number[]): Observable<ResponseData> {
        return this._http.post('/customer/favor', { ids: ids });
    }

    /**=========================================== 客户资料转移 ============================================ */
    /**
     * 转移记录列表查询
     * @param {any} params
     * @returns {ResponseListData}
     */
    getMigrateList(params: any): Observable<ResponseListData> {
        return this._http.get('/customer/migrate/list', params);
    }

    /**
     * 单个客户转移
     * @param {CustomerMigrateMoveSingle} item
     * @returns {ResponseData}
     */
    migrateMoveSingle(item: CustomerMigrateMoveSingle): Observable<ResponseData> {
        return this._http.post('/customer/migrate/move_single', item);
    }

    /**
     * 单个客户转移
     * @param {CustomerMigrateMoveArea} item
     * @returns {ResponseData}
     */
    migrateMoveArea(item: CustomerMigrateMoveArea): Observable<ResponseData> {
        return this._http.post('/customer/migrate/move_area', item);
    }

    /**
     * 单个客户转移
     * @param {CustomerMigrateMoveAll} item
     * @returns {ResponseData}
     */
    migrateMoveAll(item: CustomerMigrateMoveAll): Observable<ResponseData> {
        return this._http.post('/customer/migrate/move_all', item);
    }

    /**
     * 回滚转移
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    migrateMoveRollback(ids: number[]): Observable<ResponseData> {
        return this._http.post('/customer/migrate/rollback', { ids: ids });
    }

    /**
     * 转移记录查看
     * @param {number} id
     * @returns {ResponseData}
     */
    migrateView(id: number): Observable<ResponseData> {
        return this._http.get(`/customer/migrate/get/${id}`);
    }

    /**
     * 客户业务员保存
     * @param {CustomerSalesmanForm} item
     * @returns {ResponseData}
     */
    salesmanSave(item: CustomerSalesmanForm): Observable<ResponseData> {
        return this._http.post('/customer/salesman/save', item);
    }
}
