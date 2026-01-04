import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseData } from '../interface/basis.interface';
import { SFSchemaEnumType, SFSchemaEnum } from '@delon/form';
import { NzTreeNodeOptions } from 'ng-zorro-antd';
import { DeptForm, deptSettingForm } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class BusinessGroupService {
  public http: _HttpClient;

  constructor(
    private _http: _HttpClient) {
    this.http = this._http;
  }

  recursionTree(items: any[]): SFSchemaEnumType[] {
    return items.map(m => {
      if (m.children) {
        return { title: m.name, key: m.id, isLeaf: m.isLeaf, children: <SFSchemaEnum[]>this.recursionTree(m.children) };
      } else {
        return { title: m.name, key: m.id, isLeaf: m.isLeaf };
      }
    });
  }

  /**
   * 获取事业群组织架构
   * @param {Object} params
   * @returns {NzTreeNodeOptions}
   */
  getBusinessGroup(params?: Object): Observable<NzTreeNodeOptions> {
    params = params ? params : '';
    return this._http.get<ResponseData>('/dept-business/tree', params).pipe(
      map(v => v.data),
    );
  }

  /**
   * 树型选择项
   * @returns {SFSchemaEnumType[]}
   */
  getTreeOptions(): Observable<SFSchemaEnumType[]> {
    return this._http.get<ResponseData>('/dept-business/tree').pipe(
      map(v => v.data),
    );
  }

  /**
   * 新增事业部
   * @param {DeptForm} item
   * @returns {ResponseData}
   */
  add(item: DeptForm): Observable<ResponseData> {
    return this._http.post('/dept-business/add', item);
  }

  /**
   * 批量删除事业部
   * @param {number[]} 多少以逗号分割
   * @returns {ResponseData}
   */
  batchRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/dept-business/delete', { ids: ids });
  }

  /**
   * 编辑事业部
   * @param {number} id
   * @param {item} any
   * @returns {ResponseData}
   */
  edit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/dept-business/edit/${id}`, item);
  }

  /**
   * 事业部查看
   * @param {number} id
   * @returns {ResponseData}
   */
  deptView(id: number): Observable<ResponseData> {
    return this._http.get(`/dept-business/get/${id}`);
  }

  /**
   * 获取事业群下部门列表
   * @param {any} params
   * @returns {ResponseData}
   */
  getDeptList(params?: any): Observable<ResponseData> {
    return this._http.get('/dept/list', params);
  }



  // ================================================ 事业群设置==============================================

  /**
     * 编辑事业群
     * @param {number} id
     * @param {item} any
     * @returns {ResponseData}
     */
  deptBusinessConfigedit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/dept-business-config/edit/${id}`, item);
  }

  /**
   * 事业群查看
   * @param {number} id
   * @returns {ResponseData}
   */
  deptBusinessConfigView(id: number): Observable<ResponseData> {
    return this._http.get(`/dept-business-config/get/${id}`);
  }

  /**
   * 事业群选择
   * @returns {SFSchemaEnum[]}
   */
  deptBusinessSelect(): Observable<SFSchemaEnum[]> {
    return this._http.get('/dept-business/list').pipe(
      map((m: ResponseData) => {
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
* 批量删除商业库存
* @param {number[]}
* @returns {ResponseData}
*/
  batchRemoveCommerceStock(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_purchase/delete', { ids: ids });
  }

}
