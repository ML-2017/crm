import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';

@Injectable({
  providedIn: 'root',
})
export class InquireService {
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  // 获取发票邮寄数据
  getFpData(id: any): Observable<ResponseListData> {
    return this._http.get(`/tool/invoice-express-address/${id}`);
  }

  // 监管码批量重新上传
  drugSupervisionCodeUpload(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/drug_supervision_code/trac/upload`, { ids: ids });
  }
}
