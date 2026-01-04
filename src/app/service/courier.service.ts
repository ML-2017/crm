import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { ExpressCompanyForm, LogisticsTagsForm, LogisticsTagsBatchForm } from '../interface/from.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';

@Injectable({
    providedIn: 'root',
})
export class CourierService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }
    /** ========================================  快递公司 ======================================= */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getCourierList(params?: any): Observable<ResponseListData> {
        return this._http.get('/express/company/list', params);
    }

    /**
     * 快递公司下拉选项
     * @param {string} value
     */
    getCourierOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/express/company/options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 新增
     * @param {ExpressCompanyForm} item
     * @returns {ResponseData}
     */
    add(item: ExpressCompanyForm): Observable<ResponseData> {
        return this._http.post('/express/company/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {ExpressCompanyForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: ExpressCompanyForm): Observable<ResponseData> {
        return this._http.post(`/express/company/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/express/company/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/express/company/delete`, { ids: ids });
    }

    /**
     * 快递公司状态修改
     * @param {number[]} ids
     * @param {0|1} status
     * @returns {ResponseData}
     */
    expressBatchUpdateStatus(ids: number[], status: 0|1): Observable<ResponseData> {
        return this._http.post('/express/company/batch-update-status', {ids: ids, status: status});
    }

    /** ========================================  快递记录 ======================================= */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getRecordList(params?: any): Observable<ResponseListData> {
        return this._http.get('/express/record/list', params);
    }

    /**
     * 新增
     * @param {any} item
     * @returns {ResponseData}
     */
    addRecord(item: any): Observable<ResponseData> {
        return this._http.post('/express/record/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    editRecord(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/express/record/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    viewRecord(id: number): Observable<ResponseData> {
        return this._http.get(`/express/record/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    removeRecord(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/express/record/delete`, { ids: ids });
    }
    /** ========================================  记录详单 ======================================= */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getRecordDtlList(params?: any): Observable<ResponseListData> {
        return this._http.get('/express/record/dtl/list', params);
    }

    /**
     * 新增
     * @param {any} item
     * @returns {ResponseData}
     */
    addRecordDtl(item: any): Observable<ResponseData> {
        return this._http.post('/express/record/dtl/add', item);
    }

     /**
     * 编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    editRecordDtl(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/express/record/dtl/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    viewRecordDtl(id: number): Observable<ResponseData> {
        return this._http.get(`/express/record/dtl/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    removeRecordDtl(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/express/record/dtl/delete`, { ids: ids });
    }

    /** ========================================  物流标签 ======================================= */
    /**
     * 物流标签查询列表
     * @param {any} params
     * @returns {ResponseData}
     */
     logisticsTagsPage(params: any): Observable<ResponseData> {
        return this._http.get('/express/label/list', params);
    }

    /**
     * 物流标签新增
     * @param {LogisticsTagsForm} item
     * @returns {ResponseData}
     */
    logisticsTagsAdd(item: LogisticsTagsForm): Observable<ResponseData> {
        return this._http.post('/express/label/add', item);
    }

    /**
     * 物流标签编辑
     * @param {number} id
     * @param {LogisticsTagsForm} item
     * @returns {ResponseData}
     */
     logisticsTagsEdit(id: number, item: LogisticsTagsForm): Observable<ResponseData> {
        return this._http.post(`/express/label/edit/${id}`, item);
    }

    /**
     * 物流标签单个查看
     * @param {number} id
     * @returns {ResponseData}
     */
     logisticsTagsView(id: number): Observable<ResponseData> {
        return this._http.get(`/express/label/get/${id}`);
    }

    /**
     * 物流标签删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
     logisticsTagsRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/express/label/delete', {ids: ids});
    }

    /**
     * 物流标签初始数据By销售申请
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    expressLabelInitialBySaleRequests(ids: number[]): Observable<ResponseData> {
        return this._http.get('/express/label/initial-by-sale-requests', {'ids[]': ids});
    }

    /**
     * 物流标签批量生成
     * @param {LogisticsTagsBatchForm} item
     * @returns {ResponseData}
     */
    expressLabelBatchGenerate(item: LogisticsTagsBatchForm): Observable<ResponseData> {
        return this._http.post('/express/label/batch-generate', item);
    }
}
