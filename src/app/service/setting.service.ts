import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class SettingService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 追加属性
     */
    transform(array): any[] {
        return array.map((m) => {
            return m.checked ? m : Object.assign(m, { checked: false });
        });
    }

    /**
     * 获取缓存列表
     * @param {any} params
     * @returns {ResponseListData}
     */
    getCacheList(params?: any): Observable<ResponseListData> {
        return this._http.get('/cache/tags', params);
    }

    /**
     * 刷新缓存
     * @param {any[]} item
     */
    refurbish(item: any[]): Observable<ResponseData> {
        return this._http.post('/cache/flush', { tags: item });
    }

    /**
     * 获取同步数据
     * @param {any} params
     * @returns {ResponseListData}
     */
    getSynchroList(params?: any): Observable<ResponseListData> {
        return this._http.get('/command/list', params);
    }

    /**
     * 同步数据
     * @param {any} params
     */
    synchroRun(params: any): Observable<ResponseData> {
        return this._http.post('/command/run', params);
    }
}
