import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';

@Injectable({
    providedIn: 'root',
})
export class LogService {
    private URL: string = '/log/list';
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    // 获取列表数据
    getLogData(): Observable<ResponseListData> {
        return this._http.get(this.URL);
    }

    /**
     * 查看
     * @param {number} id
     */
    view(id: number): Observable<ResponseData> {
        return this._http.get(`/log/get/${id}`);
    }

    /**
     * 删除数据
     * @param {number[]} ids
     */
    remove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/log/delete', {ids: ids});
    }
}
