import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { DdlForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class ddlService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getDdlList(params: any): Observable<ResponseListData> {
        return this._http.get('/ddl/list', params);
    }

    /**
     * 系统选项
     * @param {string} value
     */
    getDdlsOptions(value: string): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/ddl/options', { keyword: value }).pipe(
            map(v => v.data),
        );
    }

    /**
     * 新增
     * @param {DdlForm} item
     * @returns {ResponseData}
     */
    add(item: DdlForm): Observable<ResponseData> {
        return this._http.post('/ddl/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {DdlForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: DdlForm): Observable<ResponseData> {
        return this._http.post(`/ddl/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/ddl/get/${id}`);
    }

    /**
     * 删除
     * @param {number} id
     * @returns {ResponseData}
     */
    remove(id: number): Observable<ResponseData> {
        return this._http.post(`/ddl/delete`, { ids: [id] });
    }

    /**
     * 批量删除
     * @param {number[]} ids 以逗号形式分割id
     * @returns {ResponseData}
     */
    batchRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/ddl/delete', { ids: ids });
    }

    /**====================================================== 集团公司 ====================================================*/
    /**
     * 同步
     * @returns {ResponseData}
     */
    syncCompany(): Observable<ResponseData> {
        return this._http.post('/company/sync-company');
    }

    /**
     * 查看
     * @param {number} id
     * @param {any} itme
     * @returns {ResponseData}
     */
     companyEdit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/company/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
     companyView(id: number): Observable<ResponseData> {
        return this._http.get(`/company/get/${id}`);
    }
}
