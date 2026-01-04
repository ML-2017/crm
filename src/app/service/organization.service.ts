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
export class OrganizationService {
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
     * 获取组织架构
     * @param {Object} params
     * @returns {NzTreeNodeOptions}
     */
    getOrganization(params?: Object): Observable<NzTreeNodeOptions> {
        params = params ? params : '';
        return this._http.get<ResponseData>('/dept/tree_options', params).pipe(
            map(v => v.data),
        );
    }

    /**
     * 树型选择项
     * @returns {SFSchemaEnumType[]}
     */
    getTreeOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/dept/tree_options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 新增部门
     * @param {DeptForm} item
     * @returns {ResponseData}
     */
    add(item: DeptForm): Observable<ResponseData> {
        return this._http.post('/dept/add', item);
    }

    /**
     * 删除部门
     */
    remove(id: number): Observable<ResponseData> {
        return this._http.post('/dept/delete', { ids: [id] });
    }

    /**
     * 批量删除
     * @param {number[]} 多少以逗号分割
     * @returns {ResponseData}
     */
    batchRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/dept/delete', { ids: ids });
    }

    /**
     * 编辑部门
     * @param {number} id
     * @param {item} DeptForm
     * @returns {ResponseData}
     */
    edit(id: number, item: DeptForm): Observable<ResponseData> {
        return this._http.post(`/dept/edit/${id}`, item);
    }

    /**
     * ERP部门树状结构
     */
    ufDeptTree(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/uf/dept/tree').pipe(
            map(v => {
                return this.recursionTree(v.data);
            }),
        );
    }

    /**
     * 部门查看
     * @param {number} id
     * @returns {ResponseData}
     */
    deptView(id: number): Observable<ResponseData> {
        return this._http.get(`/dept/get/${id}`);
    }

    /**================================================ 部门设置 =========================================== */
    /**

    /**
     * 部门设置编辑
     * @param {number} id
     * @param {deptSettingForm} item
     * @returns {ResponseData}
     */
    editDeptSetting(id: number, item: deptSettingForm): Observable<ResponseData> {
        return this._http.post(`/dept-config/edit/${id}`, item);
    }

    /**
     * 查看单个
     * @param {number} id
     * @returns {ResponseData}
     */
    viewDeptSetting(id: number): Observable<ResponseData> {
        return this._http.get(`/dept-config/get/${id}`);
    }

    /**
 * 部门选择
 * @returns {SFSchemaEnum[]}
 */
    deptSelect(): Observable<SFSchemaEnum[]> {
        return this._http.get('/dept/list').pipe(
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
}
