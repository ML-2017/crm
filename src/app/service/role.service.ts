import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { RoleForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class RoleService {
    private URL = '/role/list';
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 角色列表
     * @param {object} params
     * @returns {ResponseListData}
     */
    getRoleList(params?: object): Observable<ResponseListData> {
        params = params ? params : {};
        return this._http.get(this.URL, params);
    }

    /**
     * 角色选项
     * @param {number} id
     * @returns {ResponseData}
     */
    getRoleOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>(`/role/options`).pipe(
            map(v => v.data),
        );
    }

    /**
     * 添加角色
     * @param {RoleForm} item
     * @returns {ResponseData}
     */
    addRole(item: RoleForm): Observable<ResponseData> {
        return this._http.post('/role/add', item);
    }

    /**
     * 修改角色
     * @param {number} id
     * @param {RoleForm} data
     * @returns {ResponseData}
     */
    edit(id: number, data: RoleForm): Observable<ResponseData> {
        return this._http.post(`/role/edit/${id}`, data);
    }

    /**
     * 查看角色
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/role/get/${id}`);
    }

    /**
     * 删除角色
     * @param {number} id
     */
    remove(id: number): Observable<ResponseData> {
        return this._http.post('/role/delete', { ids: [id] });
    }

    /**
     * 批量删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    batchRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/role/delete', { ids: ids });
    }
}
