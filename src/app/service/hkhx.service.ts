import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { pickBy, isNull, isEmpty, isUndefined } from 'lodash';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { HkxkAddForm } from '../interface/from.interface';
import { OneAutoHXParams } from '../interface/params.interface';
import { SFSchemaEnumType } from '@delon/form';
import { map } from 'rxjs/operators';
@Injectable({
    providedIn: 'root',
})
export class HKHXService {
    private URL: string = '/hkhx/list';
    public http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /** ===================================  货款核销  ==================================== */
    // 获取列表数据
    getList(): Observable<ResponseListData> {
        return this.http.get(this.URL);
    }

    /**
     * 批量自动核销
     * @param {number[]} fhd_ids 发货单ID
     * @param {number[]} dh_ids 电汇认款行号/ID
     * @param {number[]} cd_ids 承兑认款ID
     * @param {number[]} qc_ids 期初ID
     * @param {number} custom 是否手动核销
     */
    autoHX(fhd_ids: number[], dh_ids?: number[], cd_ids?: number[], qc_ids?: number[], custom: number = 0): Observable<ResponseData> {
        const params = pickBy({
            dh_ids: dh_ids,
            cd_ids: cd_ids,
            qc_ids: qc_ids,
        }, (v => !isNull(v) && !isEmpty(v) && v !== '' && !isUndefined(v)));
        return this._http.post('/hkhx/auto_hx', Object.assign({ fhd_ids: fhd_ids, custom: custom }, params));
    }

    /**
     * 单个自动核销
     * @param {OneAutoHXParams} params
     */
    oneAutoHX(params: OneAutoHXParams): Observable<ResponseData> {
        return this._http.post('/hkhx/auto_hx_item', params);
    }

    /**
     * 核销款项
     * @param {number} id
     */
    queryPaymentItem(id: number): Observable<ResponseData> {
        return this._http.get(`/hkhx/hx_payment/${id}`);
    }

    /**
     * 删除数据
     * @param {number[]} ids
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/hkhx/delete', { ids: ids });
    }

    /**
     * 查看
     * @param {number} id
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/hkhx/get/get/${id}`);
    }

    /**
     * 锁定核销
     * @param {number[]} ids
     * @param {0|1} is_lock
     * @returns {ResponseData}
     */
    hkhxLock(ids: number[], lock: 0 | 1): Observable<ResponseData> {
        return this._http.post('/hkhx/lock', { ids: ids, lock: lock });
    }

    /**
     * 批量修改核销日期
     * @param {number[]} ids
     * @param {string} time
     * @returns {ResponseData}
     */
    editHxDate(ids: number[], time: string): Observable<ResponseData> {
        return this._http.post('/hkhx/edit_create_time', { ids: ids, time: time });
    }

    /**
     * 新增
     * @param {HkxkAddForm} item
     * @returns {ResponseData}
     */
    add(item: HkxkAddForm): Observable<ResponseData> {
        return this._http.post('/hkhx/add', item);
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
}
