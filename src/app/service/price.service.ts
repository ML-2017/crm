import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { PriceRequestForm, AdjustPriceForm, LastPriceForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class PriceService {
    private http: _HttpClient;

    constructor(
        private _http: _HttpClient) {
        this.http = this._http;
    }
    /**============================================ 价格申请 ========================================== */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getPriceRequestList(params?: any): Observable<ResponseListData> {
        return this._http.get('/price/request/list', params);
    }

    /**
     * 价格申请审批
     * @param {number} id
     * @param {any} item
     */
    priceReqCheck(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/price/request/check/${id}`, item);
    }

    /**
     * 新增
     * @param {PriceRequestForm} item
     * @returns {ResponseData}
     */
    addReq(item: PriceRequestForm): Observable<ResponseData> {
        return this._http.post('/price/request/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {PriceRequestForm} item
     * @returns {ResponseData}
     */
    editReq(id: number, item: PriceRequestForm): Observable<ResponseData> {
        return this._http.post(`/price/request/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    viewReq(id: number): Observable<ResponseData> {
        return this._http.get(`/price/request/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    removeReq(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/price/request/delete`, { ids: ids });
    }

    /**
 * 获取指定客户，货品的最新JS价
 * @param {LastPriceForm} params
 * @returns {ResponseListData}
 */
    getLastPriceType(params: LastPriceForm): Observable<ResponseListData> {
        return this._http.get('/price/request/get_last_price_type', params);
    }

    /**============================================= 客户价格 =========================================== */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getPriceList(params?: any): Observable<ResponseListData> {
        return this._http.get('/price/list', params);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/price/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/price/delete`, { ids: ids });
    }

    /**
     * 启用
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    start(ids: number[]): Observable<ResponseData> {
        return this._http.post('/price/activate', { ids: ids });
    }

    /**
     * 停用
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    stop(ids: number[]): Observable<ResponseData> {
        return this._http.post('/price/inactivate', { ids: ids });
    }


    /**
 * 价格调整
 * @param {AdjustPriceForm} item
 * @returns {ResponseData}
 */
    adjustPrice(item: AdjustPriceForm): Observable<ResponseData> {
        return this._http.post('/price/adjust/log/add', item);
    }
}
