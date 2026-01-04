import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { AliasDataForm, AliasTypeForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class AliasService {
    private http: _HttpClient;

    constructor(
        private _http: _HttpClient) {
            this.http = this._http;
        }
    /** ==============================  别名分类  ================================ */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getAliasTypeList(params?: any): Observable<ResponseListData> {
        return this._http.get('/alias/type/list', params);
    }

    /**
     * 别名分类选项
     */
    getAliasTypeOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/alias/type/options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 新增
     * @param {AliasTypeForm} item
     * @returns {ResponseData}
     */
    addAliasType(item: AliasTypeForm): Observable<ResponseData> {
        return this._http.post('/alias/type/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {AliasTypeForm} item
     * @returns {ResponseData}
     */
    editAliasType(id: number, item: AliasTypeForm): Observable<ResponseData> {
        return this._http.post(`/alias/type/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    viewAliasType(id: number): Observable<ResponseData> {
        return this._http.get(`/alias/type/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    removeAliasType(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/alias/type/delete`, { ids: ids });
    }

    /** ===============================  别名记录  ============================= */

    /**
     * 新增
     * @param {AliasDataForm} item
     * @returns {ResponseData}
     */
    add(item: AliasDataForm): Observable<ResponseData> {
        return this._http.post('/alias/data/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {AliasDataForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: AliasDataForm): Observable<ResponseData> {
        return this._http.post(`/alias/data/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/alias/data/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/alias/data/delete`, { ids: ids });
    }
}
