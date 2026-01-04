import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { SFSchemaEnum } from '@delon/form';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData } from '../interface/basis.interface';

interface deptParams {
  dept_id?: number|string;
}

@Injectable({
  providedIn: 'root',
})
export class NccService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = _http;
  }

  /**
   * 业务单元选择
   * @returns {SFSchemaEnum[]}
   */
  nccOrganizeSelect(): Observable<SFSchemaEnum[]> {
    return this._http.get('/ncc/organize/select').pipe(
      map((m: ResponseListData ) => {
        return m.data.map((v) => {
          return {
            label: v.name,
            value: v.id,
          }
        });
      })
    );
  }

  /**
   * 物料选择
   * @returns {SFSchemaEnum[]}
   */
  nccMaterialSelect(): Observable<SFSchemaEnum[]> {
    return this._http.get('/ncc/material/select').pipe(
      map((m: ResponseListData ) => {
        return m.data.map((v) => {
          return {
            label: v.name,
            value: v.id,
          }
        });
      })
    );
  }

  /**
   * 部门列表
   * @param {deptParams} params
   * @returns {ResponseListData}
   */
  nccDeptList(params: deptParams): Observable<ResponseListData> {
    return this._http.get('/ncc/department/list', params);
  }

  /**
   * 部门选择
   * @param {deptParams} params
   * @returns {SFSchemaEnum}
   */
  nccDepartmentSelect(params: deptParams): Observable<SFSchemaEnum[]> {
    return this._http.get('/ncc/department/select', params).pipe(
      map((m: ResponseListData ) => {
        return m.data.map((v) => {
          return {
            label: v.name,
            value: v.id,
          }
        });
      })
    );
  }
}
