import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { STColumnFilterMenu } from '@delon/abc';
import { SFSchemaEnumType } from '@delon/form';
import { FactoryForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class FactoryService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    List(params: any): Observable<ResponseListData> {
        return this._http.get('/factory/list', params);
    }

    /**
     * 系统选项
     */
    transformFactoryOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/factory/list').pipe(
            map(v => {
                return v.data.map(m => {
                    return {label: m.name, value: m.id};
                });
            }),
        );
    }

    /**
     * 转换为列表筛选格式
     */
    transformListFilter(): Observable<STColumnFilterMenu[]> {
        return this._http.get<ResponseData>('/factory/list').pipe(
            map(v => {
                return v.data.map(m => {
                    return {text: m.name, value: m.id};
                });
            }),
        );
    }

    /**
     * 新增
     * @param {FactoryForm} item
     * @returns {ResponseData}
     */
    add(item: FactoryForm): Observable<ResponseData> {
        return this._http.post('/factory/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {FactoryForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: FactoryForm): Observable<ResponseData> {
        return this._http.post(`/factory/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/factory/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/factory/delete`, { ids: ids });
    }
}
