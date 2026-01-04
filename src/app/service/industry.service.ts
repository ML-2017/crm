import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { IndustryTransform } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class IndustryService {
  private URL: string = '/alias/industry/list';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  // 获取列表数据
  getListData(): Observable<ResponseListData> {
    return this._http.get(this.URL);
  }

    /** 终端列表选择 */
    queryIndustrySelect(params: any): Observable<ResponseListData> {
      return this._http.get('/alias/industry/select', params);
    }

  /**
   * 转为终端数据
   * @param {IndustryTransform} item
   * @returns {ResponseData}
   */
  transform(item: IndustryTransform): Observable<ResponseData> {
    return this._http.post('/alias/industry/transform', item);
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/industry/info/${id}`);
  }
}
