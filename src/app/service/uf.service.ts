import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { _HttpClient } from '@delon/theme';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { FhdDrugFlowBorrowGenerateForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root'
})
export class UFService {
    private http: _HttpClient;
    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * ERP部门树状结构
     */
    getUFDeptTree(): Observable<any> {
        return this._http.get<ResponseData>('/uf/dept/tree').pipe(
            map(v => v.data),
        );
    }

    /**
     * ERP部门选择
     * @return {SFSchemaEnumType}
     */
    deptSelect(): Observable<SFSchemaEnumType> {
        return this._http.get('/uf/dept/select').pipe(
            map((m: ResponseData) => {
                return m.data.map(m => ({label: m.cDepName, value: m.cDepCode}));
            }),
        );
    }

    /**
     * 用户部门列表
     * @param {object} params
     * @returns {ResponseListData}
     */
    getUFDeptList(params?: object): Observable<ResponseListData> {
        return this._http.get('/uf/dept/list', params);
    }

    /**
     * ERP客户选择
     * @param {number} id 部门ID
     */
    getUFCustomerList(id: number): Observable<any[]> {
        return this._http.get<ResponseData>(`uf/customer/list`, {'dept_code' : id}).pipe(
            map(v => v.data),
        );
    }

    /**
     * ERP用户选择
     */
    getUFUserList(): Observable<any[]> {
        return this._http.get<ResponseData>('/uf/user/list').pipe(
            map(v => v.data),
        );
    }

    /**
     * 配送公司
     * @param {string} keyword 查询参数
     * @returns {ResponseListData}
     */
    getUFSyncCompanyList(keyword: string): Observable<ResponseListData> {
        return this._http.get('/uf/sync/company/list', {keyword: keyword});
    }

    /**
     * 配送公司分类
     * @param {any} params
     * @returns {ResponseData}
     */
    getUFCompanyClass(params?: any): Observable<ResponseData> {
        return this._http.get('/uf/company/class', params);
    }

    /**
     * 区域经理
     * @param {object} params
     * @returns {ResponseListData}
     */
    getRegionalManager(params?: object): Observable<ResponseListData> {
        return this._http.get('/uf/sync/user/list', params);
    }

    /**
     * 业务员
     * @param {object} params
     * @returns {ResponseListData}
     */
    getSalesman(params?: object): Observable<ResponseListData> {
        return this._http.get('/uf/sync/customer/list', params);
    }

    /**
     * 发货单
     * @param {object} params
     */
    getFhdList(params?: object): Observable<ResponseListData> {
        return this._http.get('/uf/sync/fhd/list', params);
    }

    /**
     * 同步批号小号
     * @param {number[]} ids
     */
    fhdSyncBatch(ids: number[]): Observable<ResponseData> {
        return this._http.post('/uf/sync/fhd/sync_batch', {ids: ids});
    }

    /**
     * 同步发票号
     * @param {number[]} ids
     */
    fhdSyncInvoice(ids: number[]): Observable<ResponseData> {
        return this._http.post('/uf/sync/fhd/sync_invoice_no', {ids: ids});
    }

    /**
     * 删除发货单
     * @param {number[]} ids
     */
    removeFhd(ids: number[]): Observable<ResponseData> {
        return this._http.post('/uf/sync/fhd/delete', {ids: ids});
    }

    /**
     * 关闭数量
     * @param {number} id
     * @param {quantity: number, desc: string} params
     */
    fhdCloseNum(id: number, params: {quantity: number, desc: string}): Observable<ResponseData> {
        return this._http.post(`/uf/sync/fhd/close/${id}`, params);
    }

    /**
     * 发货单查看
     * @param {number} id
     */
    syncFhdView(id: number): Observable<ResponseData> {
        return this._http.get(`/uf/sync/fhd/get/${id}`);
    }

    /**
     * 关闭记录查看
     * @param {any} params
     */
    getSyncFhdCloseList(params: any): Observable<ResponseListData> {
        return this._http.get('/uf/sync/fhd/close/list', params);
    }

    /**
     * 存货分类树选择
     * @param {any} params
     * @returns {ResponseData}
     */
    getUFInventoryClassTree(params?: any): Observable<ResponseData> {
        return this._http.get('/uf/inventory_class_tree', params);
    }

    /**
     * ERP发货单查询
     * @param {number|string} 销售申请单ID
     * @returns {ResponseListData}
     */
    getUfFhdQuery(id: number|string): Observable<ResponseListData> {
        return this._http.get('/uf/fhd/get', {sale_request_id: id});
    }

    /**
     * 单个ERP发货单查询
     * @param {number|string} 发货单ID
     * @returns {ResponseData}
     */
     getUfFhdView(id: number|string): Observable<ResponseData> {
        return this._http.get(`/uf/sync/fhd/get/${id}`);
    }

    /**
     * 发货单流向借支生成
     * @param {FhdDrugFlowBorrowGenerateForm} item
     * @returns {ResponseData}
     */
    fhdDrugFlowBorrowGenerate(item: FhdDrugFlowBorrowGenerateForm): Observable<ResponseData> {
      return this._http.post('/uf/sync/fhd/drug-flow-borrow/generate', item);
    }

    /**
     * 单个配送公司
     * @param {number} id
     * @returns {ResponseData}
     */
    ufCompanyView(id: number): Observable<ResponseData> {
      return this._http.get(`/uf/sync/company/get/${id}`);
    }
}
