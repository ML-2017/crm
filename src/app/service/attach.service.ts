import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AttachService {
    public http: _HttpClient;

    constructor(
        private _http: _HttpClient) {
            this.http = this._http;
        }
    /** ========================================  附件管理 ======================================= */
    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getCourierList(params?: any): Observable<ResponseListData> {
        return this._http.get('/attach/list', params);
    }

    /**
     * 预览附件
     * @param {number} id
     */
    showAttach(id): Observable<ResponseData> {
        return this._http.get(`/attach/show/${id}`);
    }

    /**
     * 附件上传
     * @param {any} item
     * @param {FormData} params 参数
     */
    upload(item: any): Observable<ResponseData> {
        return this._http.post('/attach/upload', item);
    }

    /**
     * 新增
     * @param {any} item
     * @returns {ResponseData}
     */
    add(item: any): Observable<ResponseData> {
        return this._http.post('/attach/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {any} item
     * @returns {ResponseData}
     */
    edit(id: number, item: any): Observable<ResponseData> {
        return this._http.post(`/attach/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/attach/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/attach/delete`, { ids: ids });
    }
}
