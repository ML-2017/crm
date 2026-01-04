import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { GenerateByFhdParams } from '../interface/params.interface';
import { DrugFlowVerifyForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class DrugFlowService {
    private http: _HttpClient;

    constructor(
        private _http: _HttpClient) {
        this.http = this._http;
    }

    /** ================================ 流向导入(非正式流向) ====================================== */
    /**
     * 获取非正式流向列表数据
     * @param {any} params 列表查询参数
     * @returns {ResponseListData}
     */
    getInformalList(params?: any): Observable<ResponseListData> {
        return this._http.get('/drug_flow/list', params);
    }

    /**
     * 新增
     * @param {any} item 新增数据
     * @returns {ResponseData}
     */
    informalAdd(item: any): Observable<ResponseData> {
        return this._http.post('/drug_flow/add', item);
    }

    /**
     * 编辑
     * @param {number} id 编辑行ID
     * @param {any} item 编辑行数据
     * @returns {ResponseData}
     */
    informalEdit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/drug_flow/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    informalView(id: number): Observable<ResponseData> {
        return this._http.get(`/drug_flow/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: m.data.delivery_company_id,
                    name: m.data.delivery_company,
                    short_name: m.data.delivery_company_short_name
                };
                return m;
            })
        );
    }

    /**
     * 删除
     * @param {number[]} ids 删除的行数据ID
     * @returns {ResponseData}
     */
    informalRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/drug_flow/delete', { ids: ids });
    }
    
    /** ================================ 流向导入细单(非正式流向细单) ====================================== */

    /**
     * 编辑
     * @param {number} id 编辑数据行ID
     * @param {any} item 编辑行数据
     * @returns {ResponseData}
     */
    informalDtlEdit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/drug_flow/dtl/edit/${id}`, item);
    }

    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    informalDtlRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/drug_flow/dtl/delete', { ids: ids });
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    informalDtlView(id: number): Observable<ResponseData> {
        return this._http.get(`/drug_flow/dtl/get/${id}`);
    }

    /**
     * 验证状态
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    validateStatus(ids: number[]): Observable<ResponseData> {
        return this._http.post('/drug_flow/dtl/validate_many', { ids: ids });
    }

    /**
     * 生成正式流向
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    informalLeadMany(ids: number[]): Observable<ResponseData> {
        return this._http.post('/drug_flow/dtl/lead_many', { ids: ids });
    }

    /** 删除 */
    drugflowRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/drug_flow/delete', { ids: ids });
    }

    /** ================================ 正式流向 ====================================== */
    /**
     * 获取正式流向列表
     * @param {any} params 列表查询参数
     * @returns {ResponseListData}
     */
    getFormalList(params?: any): Observable<ResponseListData> {
        return this._http.get('/drug_flow/formal/list', params);
    }

    /**
     * 编辑
     * @param {number} id 编辑行ID
     * @param {any} item 编辑行数据
     * @returns {ResponseData}
     */
    formalEdit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/drug_flow/formal/edit/${id}`, item);
    }

    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    formalRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/drug_flow/formal/delete', { ids: ids });
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    formalView(id: number): Observable<ResponseData> {
        return this._http.get(`/drug_flow/formal/get/${id}`).pipe(
            map(m => {
                m.data['company'] = {
                    id: m.data.delivery_company_id,
                    name: m.data.delivery_company,
                    short_name: m.data.delivery_company_short_name
                };
                m.data['goods_name'] = m.data.goods.name;
                m.data['goods_type'] = m.data.goods.type;
                return m;
            })
        );
    }

    /**
     * 根据发货单生成借支流向
     * @param {GenerateByFhdParams} params
     * @returns {ResponseData}
     */
    generateByFhd(params: GenerateByFhdParams): Observable<ResponseData> {
        return this._http.post('/drug_flow/formal/generate_by_fhd', params);
    }
    /** ================================ 流向核实 ====================================== */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getList(params?: any): Observable<ResponseListData> {
        return this._http.get('/drug_flow/verify/list', params);
    }

    /**
     * 新增
     * @param {DrugFlowVerifyForm} item
     * @returns {ResponseData}
     */
    add(item: DrugFlowVerifyForm): Observable<ResponseData> {
        return this._http.post('/drug_flow/verify/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {DrugFlowVerifyForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: DrugFlowVerifyForm): Observable<ResponseData> {
        return this._http.post(`/drug_flow/verify/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/drug_flow/verify/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/drug_flow/verify/delete`, { ids: ids });
    }
}
