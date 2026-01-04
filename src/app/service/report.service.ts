import { Injectable } from '@angular/core';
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
export class ReportService {
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * 生成计提
   * @param {FactoryForm} item
   * @returns {ResponseData}
   */
  generateAccrual(item: object): Observable<ResponseData> {
    return this._http.post('/report/plan-withdraw/generate', item);
  }

  /**
   * 计提修改
   * @param {FactoryForm} item
   * @returns {ResponseData}
   */
  editAccrual(id: string, item: object): Observable<ResponseData> {
    return this._http.post('/report/plan-withdraw-dtl/edit/' + id, item);
  }

  /**
   * 生成工资
   * @param {FactoryForm} item
   * @returns {ResponseData}
   */
  generateWages(item): Observable<ResponseData> {
    return this._http.post('/report/salary_withdraw/generate', item);
  }

  /**
   * 计提数据重新生成
   * @param {FactoryForm} item
   * @returns {ResponseData}
   */
  regenerateData(item): Observable<ResponseData> {
    return this._http.post('/report/plan-withdraw/regenerate', item);
  }
}
