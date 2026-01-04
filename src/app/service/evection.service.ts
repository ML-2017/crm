import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { evectionForm, evectionOaSummariseAuditForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class EvectionService {
    public http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 新增
     * @param {evectionForm} item
     * @returns {ResponseData}
     */
    add(item: evectionForm): Observable<ResponseData> {
        return this._http.post('/sales_behavior/evection_plan/pc/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {evectionForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: evectionForm): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/evection_plan/pc/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/evection_plan/pc/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/evection_plan/pc/delete`, { ids: ids });
    }

    /**
     * 编辑计划
     * @param {number} id
     * @param {any} item
     * @param {ResponseData}
     */
    updateEvectionPlan(id: number, item): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/evection_plan/pc/edit/${id}`, item);
    }

    /**
     * OA提报审批
     * @param {number} id
     * @param {ResponseData}
     */
    oaPlanAudit(id: number): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/evection_plan/pc/oa_plan_audit/${id}`);
    }

    /**
     * OA总结提报
     * @param {number} id
     * @param {evectionOaSummariseAuditForm} item
     * @returns {ResponseData}
     */
    oaSummarisAudit(id: number, item: evectionOaSummariseAuditForm): Observable<ResponseData> {
        return this._http.post(`/sales_behavior/evection_plan/pc/oa_summarise_audit/${id}`, item);
    }
    /**
 * 复制拜访
 * @param {number} id
 * @returns {ResponseData}
 */
    copyVisit(id: number): Observable<ResponseData> {
        return this._http.get(`/sales_behavior/evection_plan/pc/copy_visit/${id}`);
    }
}
