import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { BeginbalanceForm } from '../interface/from.interface';
import { SFSchemaEnumType } from '@delon/form';
import { map } from 'rxjs/operators';
@Injectable({
    providedIn: 'root',
})
export class RecognitionService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }
    /**============================================ 期初余额 =============================================== */
    /**
     * 获取列表数据
     * @param {Object} params
     * @returns {ResponseListData}
     */
    getListBegin(params?: Object): Observable<ResponseListData> {
        params = params ? params : '';
        return this._http.get('/begin_balance/list', params);
    }

    /**
     * 添加
     * @param {BeginbalanceForm} item
     * @returns {ResponseData}
     */
    addBegin(item: BeginbalanceForm): Observable<ResponseData> {
        return this._http.post('/begin_balance/add', item);
    }

    /**
     * 编辑
     * @param {BeginbalanceForm} item
     * @returns {ResponseData}
     */
    editBegin(id: number, item: BeginbalanceForm): Observable<ResponseData> {
        return this._http.post(`/begin_balance/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    viewBegin(id: number): Observable<ResponseData> {
        return this._http.get(`/begin_balance/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    removeBegin(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/begin_balance/delete`, { ids: ids });
    }

    /**
     * 期初充值
     * @param {amount: number} item
     * @returns {ResponseData}
     */
    rechargeBegin(id: number, item: { amount: number }): Observable<ResponseData> {
        return this._http.post(`/begin_balance/recharge/${id}`, item);
    }

    /**
 * 转换成下拉数据
 */
    goodsDeptOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get('/dept/list?is_independent=1').pipe(
            map(m => {
                return m.data.map(v => ({ label: v.name, value: v.id }));
            })
        );
    }
    /**
     * 获取部门列表数据
     * @returns {ResponseListData}
     */
    getDeptList(): Observable<ResponseListData> {
        return this._http.get('/dept/list?is_independent=1');
    }
    /**============================================ 承兑认款 =============================================== */
    /**
     * 获取列表数据
     * @param {Object} params
     * @returns {ResponseListData}
     */
    getPaymentList(params?: Object): Observable<ResponseListData> {
        return this._http.get('/payment/cd/dtl/list', params);
    }

    /**
     * 电汇到款单批量编辑银行
     * @param {Object} params
     * @returns {ResponseData}
     */
    dhEditBank(params?: Object): Observable<ResponseData> {
        return this._http.post(`/payment/dh/edit_bank`, params);
    }

    /**
 * 承兑到款单批量编辑银行
 * @param {Object} params
 * @returns {ResponseData}
 */
    cdEditBank(params?: Object): Observable<ResponseData> {
        return this._http.post(`/payment/cd/edit_bank`, params);
    }
}
