import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { SFSchemaEnumType } from '@delon/form';
import { ResponseData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class CommonService {
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /**
     * 翻页
     * @param {strig} url 必填, 请求地址
     * @param {any} params 选填, 查询参数
     */
    onPage(url: string, params?: any): Observable<ResponseData> {
      return this._http.get(url, params);
    }

    /**
     * 根据等级获取部门
     * @param {number} level 等级
     * @returns {ResponseListData}
     */
    getDeptListLevel(level: number): Observable<SFSchemaEnumType[]> {
        return this._http.get('/dept/list_level', {level: level}).pipe(
            map(m => {
                return m.data.map(v => ({label: v.name, value: v.id}));
            })
        );
    }
}
