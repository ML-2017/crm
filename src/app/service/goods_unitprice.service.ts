import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { GoodsUnitPriceForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class GoodsUnitPriceService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }
    /** ==============================  产品结算单价  ================================ */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getList(params?: any): Observable<ResponseListData> {
        return this._http.get('/deposit/price/list', params);
    }

    /**
     * 新增
     * @param {GoodsUnitPriceForm} item
     * @returns {ResponseData}
     */
    add(item: GoodsUnitPriceForm): Observable<ResponseData> {
        return this._http.post('/deposit/price/add', item);
    }

    /**
     * 批量新增
     * @param {year: string} item
     * @returns {ResponseData}
     */
    batchAdd(item: {year: string}): Observable<ResponseData> {
        return this._http.get('/deposit/price/batch_add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {GoodsUnitPriceForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: GoodsUnitPriceForm): Observable<ResponseData> {
        return this._http.post(`/deposit/price/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/deposit/price/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/deposit/price/delete`, { ids: ids });
    }

    /** 获取结算部门 */
    queryDeposit(): Observable<ResponseData> {
        return this._http.get('/deposit/price/options');
    }
}
