import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { toNumber } from 'lodash';
import { map } from 'rxjs/operators';
import { _HttpClient } from '@delon/theme';
import {
    TransferBzhForm,
    TransferBzhBatchForm,
    TransferBzhDtlForm,
    TransferHzbForm,
    TransferHzbBatchForm,
    TransferHzbDtlForm,
    TransferBtkForm,
    TransferBtkBatchForm,
    TransferBtkDtlForm,
    TransferYzkForm,
    TransferYzkDtlForm,
    TransferYfkForm,
    TransferYfkDtlForm,
    TransferForm,
    TransferYzkBatchForm
} from '../interface/from.interface';
import { deepGet } from '../utils/utils-function';
import { ResponseData, ResponseListData } from '../interface/basis.interface';

@Injectable({
    providedIn: 'root'
})
export class TransfersService {
    public http: _HttpClient;
    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /** ============================================= 转款[款项]选择 =============================================== */
    /**
     * 电汇认款列表选择
     * @param {any} params
     * @returns {ResponseListData}
     */
    dhPaymentSelect(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/dh_payment_select', params);
    }

    /**
     * 承兑认款列表选择
     * @param {any} params
     * @returns {ResponseListData}
     */
    cdPaymentSelect(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/cd_payment_select', params);
    }

    /**
     * 期初认款列表选择
     * @param {any} params
     * @returns {ResponseListData}
     */
    qcPaymentSelect(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/qc_payment_select', params);
    }

    /**
     * 转款列表选择
     * @param {any} params
     * @returns {ResponseListData}
     */
    zkPaymentSelect(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/zk_payment_select', params);
    }

    /**============================================= 保证金转货款 ===================================================*/
    /**
     * 获取保证金转货款申请列表
     * @param {any}
     * @returns {ResponseListData}
     */
    getBzhList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/bzh/list', params);
    }

    /**
     * 保证金转货款新增
     * @param {TransferBzhForm} item
     * @returns {ResponseData}
     */
    bzhAdd(item: TransferBzhForm): Observable<ResponseData> {
        return this.http.post('/transfer/bzh/add', item);
    }

    /**
     * 保证金转货款批量新增
     * @param {TransferBzhBatchForm} item
     * @returns {ResponseData}
     */
    bzhBatchAdd(item: TransferBzhBatchForm): Observable<ResponseData> {
        return this.http.post('/transfer/bzh/addMany', item);
    }

    /**
     * 保证金转货款编辑
     * @param {number} id
     * @param {TransferBzhForm} item
     * @returns {ResponseData}
     */
    bzhEdit(id: number, item: TransferBzhForm): Observable<ResponseData> {
        return this.http.post(`/transfer/bzh/edit/${id}`, item);
    }

    /**
     * 保证金转货款删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    bzhRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/bzh/delete', { ids: ids });
    }

    /**
     * 保证金转货款单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    BzhView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/bzh/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: deepGet(m.data, 'company.id'),
                    uf_code: deepGet(m.data, 'company.uf_code'),
                    name: deepGet(m.data, 'company.name'),
                    short_name: deepGet(m.data, 'company.short_name'),
                };
                m.data['customer'] = {
                    uf_code: m.data.cpersoncode,
                    name: m.data.cpersonname,
                };
                return m;
            }),
        );
    }

    /**
     * 保证金转货款明细列表获取
     * @param {any} params
     * @returns {ResponseListData}
    */
    getBzhDtlList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/bzh/dtl/list', params);
    }

    /**
     * 保证金转货款申请单明细新增
     * @param {TransferBzhDtlForm} item
     * @returns {ResponseData}
     */
    bzhDtlAdd(item: TransferBzhDtlForm): Observable<ResponseData> {
        return this.http.post('/transfer/bzh/dtl/add', item);
    }

    /**
     * 保证金转货款申请单明细编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    bzhDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this.http.post(`/transfer/bzh/dtl/edit/${id}`, item);
    }

    /**
     * 保证金转货款申请单明细删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    bzhDtlRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/bzh/dtl/delete', { ids: ids });
    }

    /**
     * 保证金转货款申请单明细单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    bzhDtlView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/bzh/dtl/get/${id}`);
    }

    /**============================================= 货款转保证金 ===================================================*/
    /**
      * 获取货款转保证金申请列表
      * @param {any}
      * @returns {ResponseListData}
      */
    getHzbList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/hzb/list', params);
    }

    /**
     * 货款转保证金新增
     * @param {TransferHzbForm} item
     * @returns {ResponseData}
     */
    hzbAdd(item: TransferHzbForm): Observable<ResponseData> {
        return this.http.post('/transfer/hzb/add', item);
    }

    /**
     * 货款转保证金批量新增
     * @param {TransferHzbBatchForm} item
     * @returns {ResponseData}
     */
    hzbBatchAdd(item: TransferHzbBatchForm): Observable<ResponseData> {
        return this.http.post('/transfer/hzb/addMany', item);
    }

    /**
     * 货款转保证金编辑
     * @param {number} id
     * @param {TransferBzhForm} item
     * @returns {ResponseData}
     */
    hzbEdit(id: number, item: TransferBzhForm): Observable<ResponseData> {
        return this.http.post(`/transfer/hzb/edit/${id}`, item);
    }

    /**
     * 货款转保证金删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    hzbRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/hzb/delete', { ids: ids });
    }

    /**
     * 货款转保证金单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    hzbView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/hzb/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: deepGet(m.data, 'company.id'),
                    uf_code: deepGet(m.data, 'company.uf_code'),
                    name: deepGet(m.data, 'company.name'),
                    short_name: deepGet(m.data, 'company.short_name'),
                };
                m.data['customer'] = {
                    uf_code: m.data.cpersoncode,
                    name: m.data.cpersonname,
                };
                return m;
            }),
        );
    }

    /**
     * 货款转保证金明细列表获取
     * @param {any} params
     * @returns {ResponseListData}
    */
    getHzbDtlList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/hzb/dtl/list', params);
    }

    /**
     * 货款转保证金申请单明细新增
     * @param {TransferHzbDtlForm} item
     * @returns {ResponseData}
     */
    hzbDtlAdd(item: TransferHzbDtlForm): Observable<ResponseData> {
        return this.http.post('/transfer/hzb/dtl/add', item);
    }

    /**
     * 货款转保证金申请单明细编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    hzbDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this.http.post(`/transfer/hzb/dtl/edit/${id}`, item);
    }

    /**
     * 货款转保证金申请单明细删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    hzbDtlRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/hzb/dtl/delete', { ids: ids });
    }

    /**
     * 货款转保证金申请单明细单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    hzbDtlView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/hzb/dtl/get/${id}`);
    }

    /**============================================= 保证金退款申请单 ===================================================*/
    /**
      * 获取保证金退款申请列表
      * @param {any}
      * @returns {ResponseListData}
      */
    getBtkList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/btk/list', params);
    }

    /**
     * 保证金退款新增
     * @param {TransferBtkForm} item
     * @returns {ResponseData}
     */
    btkAdd(item: TransferBtkForm): Observable<ResponseData> {
        return this.http.post('/transfer/btk/add', item);
    }

    /**
     * 保证金退款批量新增
     * @param {TransferBtkBatchForm} item
     * @returns {ResponseData}
     */
    btkBatchAdd(item: TransferBtkBatchForm): Observable<ResponseData> {
        return this.http.post('/transfer/btk/addMany', item);
    }

    /**
     * 保证金退款编辑
     * @param {number} id
     * @param {TransferBtkForm} item
     * @returns {ResponseData}
     */
    btkEdit(id: number, item: TransferBtkForm): Observable<ResponseData> {
        return this.http.post(`/transfer/btk/edit/${id}`, item);
    }

    /**
     * 保证金退款删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    btkRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/btk/delete', { ids: ids });
    }

    /**
     * 保证金退款单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    btkView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/btk/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: deepGet(m.data, 'company.id'),
                    uf_code: deepGet(m.data, 'company.uf_code'),
                    name: deepGet(m.data, 'company.name'),
                    short_name: deepGet(m.data, 'company.short_name'),
                };
                m.data['customer'] = {
                    uf_code: m.data.cpersoncode,
                    name: m.data.cpersonname,
                };
                return m;
            }),
        );
    }

    /**
     * 保证金退款明细列表获取
     * @param {any} params
     * @returns {ResponseListData}
    */
    getBtkDtlList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/btk/dtl/list', params);
    }

    /**
     * 保证金退款申请单明细新增
     * @param {TransferBtkDtlForm} item
     * @returns {ResponseData}
     */
    btkDtlAdd(item: TransferBtkDtlForm): Observable<ResponseData> {
        return this.http.post('/transfer/btk/dtl/add', item);
    }

    /**
     * 保证金退款申请单明细编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    btkDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this.http.post(`/transfer/btk/dtl/edit/${id}`, item);
    }

    /**
     * 保证金退款申请单明细删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    btkDtlRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/btk/dtl/delete', { ids: ids });
    }

    /**
     * 保证金退款申请单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    btkDtlView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/btk/dtl/get/${id}`);
    }
    /**============================================= 营销转款申请单 ===================================================*/
    /**
     * 获取营销转款申请列表
     * @param {any}
     * @returns {ResponseListData}
     */
    getYzkList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/yzk/list', params);
    }

    /**
     * 营销转款新增
     * @param {TransferYzkForm} item
     * @returns {ResponseData}
     */
    yzkAdd(item: TransferYzkForm): Observable<ResponseData> {
        return this.http.post('/transfer/yzk/add', item);
    }

    /**
     * 营销转款批量新增
     * @param {TransferYzkBatchForm} item
     * @returns {ResponseData}
     */
    yzkBatchAdd(item: TransferYzkBatchForm): Observable<ResponseData> {
        return this.http.post('/transfer/yzk/addMany', item);
    }

    /**
     * 营销转款编辑
     * @param {number} id
     * @param {TransferYzkForm} item
     * @returns {ResponseData}
     */
    yzkEdit(id: number, item: TransferYzkForm): Observable<ResponseData> {
        return this.http.post(`/transfer/yzk/edit/${id}`, item);
    }

    /**
     * 营销转款删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    yzkRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/yzk/delete', { ids: ids });
    }

    /**
     * 营销转款单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    yzkView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/yzk/get/${id}`).pipe(
            map(m => {
                m.data['company_from'] = {
                    id: deepGet(m.data, 'company_from.id'),
                    uf_code: deepGet(m.data, 'company_from.uf_code'),
                    name: deepGet(m.data, 'company_from.name'),
                    short_name: deepGet(m.data, 'company_from.short_name'),
                };
                m.data['company_to'] = {
                    id: deepGet(m.data, 'company_to.id'),
                    uf_code: deepGet(m.data, 'company_to.uf_code'),
                    name: deepGet(m.data, 'company_to.name'),
                    short_name: deepGet(m.data, 'company_to.short_name'),
                };
                m.data['customer_from'] = {
                    uf_code: m.data.cpersoncode_from,
                    name: m.data.cpersonname_from,
                };
                m.data['customer_to'] = {
                    uf_code: m.data.cpersoncode_to,
                    name: m.data.cpersonname_to,
                };
                m.data['cst_from'] = {
                    id: m.data.manager_id_from,
                    name: m.data.manager_from ? m.data.manager_from.name : null,
                };
                m.data['cst_to'] = {
                    id: m.data.manager_id_to,
                    name: m.data.manager_to ? m.data.manager_to.name : null,
                };
                return m;
            }),
        );
    }

    /**
     * 营销转款明细列表获取
     * @param {any} params
     * @returns {ResponseListData}
    */
    getYzkDtlList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/yzk/dtl/list', params);
    }

    /**
     * 营销转款申请单明细新增
     * @param {TransferYzkDtlForm} item
     * @returns {ResponseData}
     */
    yzkDtlAdd(item: TransferYzkDtlForm): Observable<ResponseData> {
        return this.http.post('/transfer/yzk/dtl/add', item);
    }

    /**
     * 营销转款申请单明细编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    yzkDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this.http.post(`/transfer/yzk/dtl/edit/${id}`, item);
    }

    /**
     * 营销转款申请单明细删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    yzkDtlRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/yzk/dtl/delete', { ids: ids });
    }

    /**
     * 营销转款申请单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    yzkDtlView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/yzk/dtl/get/${id}`);
    }

    /**============================================= 营销付款申请单 ===================================================*/
    /**
     * 获取营销付款申请列表
     * @param {any}
     * @returns {ResponseListData}
     */
    getYfkList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/yfk/list', params);
    }

    /**
     * 营销付款新增
     * @param {TransferYfkForm} item
     * @returns {ResponseData}
     */
    yfkAdd(item: TransferYfkForm): Observable<ResponseData> {
        return this.http.post('/transfer/yfk/add', item);
    }

    /**
     * 营销付款批量新增
     * @param {type: 'cd'|'dh'|'qc'|'zk', ids: number[]} item
     * @returns {ResponseData}
     */
    yfkBatchAdd(item: { type: 'cd' | 'dh' | 'qc' | 'zk', ids: number[] }): Observable<ResponseData> {
        return this.http.post('/transfer/yfk/addMany', item);
    }

    /**
     * 营销付款编辑
     * @param {number} id
     * @param {TransferYfkForm} item
     * @returns {ResponseData}
     */
    yfkEdit(id: number, item: TransferYfkForm): Observable<ResponseData> {
        return this.http.post(`/transfer/yfk/edit/${id}`, item);
    }

    /**
     * 营销付款删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    yfkRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/yfk/delete', { ids: ids });
    }

    /**
     * 营销付款单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    yfkView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/yfk/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: deepGet(m.data, 'company.id'),
                    uf_code: deepGet(m.data, 'company.uf_code'),
                    name: deepGet(m.data, 'company.name'),
                    short_name: deepGet(m.data, 'company.short_name'),
                };
                m.data['customer'] = {
                    uf_code: m.data.cpersoncode,
                    name: m.data.cpersonname,
                };
                return m;
            }),
        );
    }

    /**
     * 营销付款明细列表获取
     * @param {any} params
     * @returns {ResponseListData}
    */
    getYfkDtlList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/yfk/dtl/list', params);
    }

    /**
     * 营销付款申请单明细新增
     * @param {TransferYfkDtlForm} item
     * @returns {ResponseData}
     */
    yfkDtlAdd(item: TransferYfkDtlForm): Observable<ResponseData> {
        return this.http.post('/transfer/yfk/dtl/add', item);
    }

    /**
     * 营销付款申请单明细编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    yfkDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this.http.post(`/transfer/yfk/dtl/edit/${id}`, item);
    }

    /**
     * 营销付款申请单明细删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    yfkDtlRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/yfk/dtl/delete', { ids: ids });
    }

    /**
     * 营销付款申请单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    yfkDtlView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/yfk/dtl/get/${id}`);
    }

    /**============================================= 客户到款通知申请单 ===================================================*/
    /**
     * 获取客户到款通知申请列表
     * @param {any}
     * @returns {ResponseListData}
     */
    getKdkList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/kdk/list', params);
    }

    /**
     * 客户到款通知新增
     * @param {TransferYfkForm} item
     * @returns {ResponseData}
     */
    kdkAdd(item: TransferYfkForm): Observable<ResponseData> {
        return this.http.post('/transfer/kdk/add', item);
    }

    /**
     * 客户到款通知批量新增
     * @param {type: 'cd'|'dh'|'qc'|'zk', ids: number[]} item
     * @returns {ResponseData}
     */
    kdkBatchAdd(item: { type: 'cd' | 'dh' | 'qc' | 'zk', ids: number[] }): Observable<ResponseData> {
        return this.http.post('/transfer/kdk/addMany', item);
    }

    /**
     * 客户到款通知编辑
     * @param {number} id
     * @param {TransferYfkForm} item
     * @returns {ResponseData}
     */
    kdkEdit(id: number, item: TransferYfkForm): Observable<ResponseData> {
        return this.http.post(`/transfer/kdk/edit/${id}`, item);
    }

    /**
     * 客户到款通知删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    kdkRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/kdk/delete', { ids: ids });
    }

    /**
     * 客户到款通知单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    kdkView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/kdk/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: deepGet(m.data, 'company.id'),
                    uf_code: deepGet(m.data, 'company.uf_code'),
                    name: deepGet(m.data, 'company.name'),
                    short_name: deepGet(m.data, 'company.short_name'),
                };
                m.data['customer'] = {
                    uf_code: m.data.cpersoncode,
                    name: m.data.cpersonname,
                };
                return m;
            }),
        );
    }

    /**
     * 客户到款通知明细列表获取
     * @param {any} params
     * @returns {ResponseListData}
    */
    getKdkDtlList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/kdk/dtl/list', params);
    }

    /**
     * 客户到款通知申请单明细新增
     * @param {TransferYfkDtlForm} item
     * @returns {ResponseData}
     */
    kdkDtlAdd(item: TransferYfkDtlForm): Observable<ResponseData> {
        return this.http.post('/transfer/kdk/dtl/add', item);
    }

    /**
     * 客户到款通知申请单明细编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    kdkDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this.http.post(`/transfer/kdk/dtl/edit/${id}`, item);
    }

    /**
     * 客户到款通知申请单明细删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    kdkDtlRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/kdk/dtl/delete', { ids: ids });
    }

    /**
     * 客户到款通知申请单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    kdkDtlView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/kdk/dtl/get/${id}`);
    }
    /** ============================================= 转款 =============================================== */
    /**
     * 获取转款单列表
     * @param {any}
     * @returns {ResponseListData}
     */
    getZkList(params?: any): Observable<ResponseListData> {
        return this.http.get('/transfer/payment/list', params);
    }

    /**
     * 转款单新增
     * @param {TransferForm} item
     * @returns {ResponseData}
     */
    zkAdd(item: TransferForm): Observable<ResponseData> {
        return this.http.post('/transfer/payment/add', item);
    }

    /**
     * 转款单编辑
     * @param {number} id
     * @param {TransferForm} item
     * @returns {ResponseData}
     */
    zkEdit(id: number, item: TransferForm): Observable<ResponseData> {
        return this.http.post(`/transfer/payment/edit/${id}`, item);
    }

    /**
     * 转款单删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    zkRemove(ids: number[]): Observable<ResponseData> {
        return this.http.post('/transfer/payment/delete', { ids: ids });
    }

    /**
     * 转款单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
    zkView(id: number): Observable<ResponseData> {
        return this.http.get(`/transfer/payment/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: toNumber(m.data.ccuscode),
                    name: m.data.ccusname,
                };
                m.data['customer'] = {
                    id: toNumber(m.data.cpersoncode),
                    name: m.data.cpersonname,
                };
                m.data['dept'] = {
                    cDepCode: m.data.cdepcode,
                    cDepName: m.data.cdepname,
                };
                m.data['cst'] = {
                    uf_code: m.data.cstcode,
                    name: m.data.cstname,
                };
                return m;
            }),
        );
    }
}
