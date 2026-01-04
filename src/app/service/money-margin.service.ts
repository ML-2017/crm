import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { SalereqForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class MoneyMarginService {
    private URL = '/role/list';
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /** ===================================  货款转保证金  ==================================== */
    /**
     * 获取列表数据
     * @param {object} params
     * @returns {ResponseListData}
     */
    getListData(params?: object): Observable<ResponseListData> {
        return this.http.get(this.URL, params);
    }

    /**
     * 新增
     * @param {SalereqForm} item
     * @returns {ResponseData}
     */
    add(item: SalereqForm): Observable<ResponseData> {
        return this._http.post('/sale_request/add', item);
    }

    /**
     * 编辑数据
     * @param {number} id
     * @param {SalereqForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: SalereqForm): Observable<ResponseData> {
        return this._http.post(`/sale_request/edit/${id}`, item);
    }

    /**
     * 删除数据
     * @param {number[]} ids
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/sale_request/delete', {ids: ids});
    }

    /**
     * 查看
     * @param {number} id
     * @param {Function} fun 可选
     */
    view(id: number, fun?: Function): Observable<ResponseData> {
        return this._http.get(`/sale_request/get/${id}`).pipe(
            map(m => {
                m.data = Object.assign(
                    m.data,
                    {
                        sys_company_id: parseInt(m.data['sys_company_id'])
                    },
                );
                return typeof fun === 'function' ? fun(m) : m;
            })
        );
    }
}
