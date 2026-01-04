import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { ContactForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class CustomerContactService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 获取列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getCustomerContactList(params?: any): Observable<ResponseListData> {
        return this._http.get('/contact/list', params);
    }

    /**
     * 新增
     * @param {ContactForm} item
     * @returns {ResponseData}
     */
    add(item: ContactForm): Observable<ResponseData> {
        return this._http.post('/contact/add', item);
    }

    /**
     * 编辑
     * @param {number} id
     * @param {ContactForm} item
     * @returns {ResponseData}
     */
    edit(id: number, item: ContactForm): Observable<ResponseData> {
        return this._http.post(`/contact/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     * @returns {ResponseData}
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/contact/get/${id}`);
    }

    /**
     * 删除
     * @param {number[]} id
     * @returns {ResponseData}
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post(`/contact/delete`, { ids: ids });
    }
}
