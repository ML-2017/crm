import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { DrugstoreForm, DrugstoreNetForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class DrugStoreService {
    private http: _HttpClient;

    constructor(
        private _http: _HttpClient) {
            this.http = this._http;
        }
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getDrugStoreList(params?: any): Observable<ResponseListData> {
        return this._http.get('/drugstore/list', params);
    }

    /**
     * 新增
     * @param {DrugstoreForm} item
     * @returns {ResponseData}
     */
    add(item: DrugstoreForm): Observable<ResponseData> {
        return this._http.post('/drugstore/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {DrugstoreForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: DrugstoreForm): Observable<ResponseData> {
        return this._http.post(`/drugstore/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/drugstore/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/drugstore/delete`, { ids: ids });
    }
    /**============================================= 药店网络 ================================================ */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getDrugStorenetList(params?: any): Observable<ResponseListData> {
        return this._http.get('/drugstore/net/list', params);
    }

    /**
     * 新增
     * @param {DrugstoreNetForm} item
     * @returns {ResponseData}
     */
    addNet(item: DrugstoreNetForm): Observable<ResponseData> {
        return this._http.post('/drugstore/net/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {DrugstoreNetForm} item
     * @returns {ResponseData}
     */
    editNet(id: number, item: DrugstoreNetForm): Observable<ResponseData> {
        return this._http.post(`/drugstore/net/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    viewNet(id: number): Observable<ResponseData> {
        return this._http.get(`/drugstore/net/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    removeNet(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/drugstore/net/delete`, { ids: ids });
    }
}
