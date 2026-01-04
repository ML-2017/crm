import {Injectable} from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { TransferItem } from 'ng-zorro-antd';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { PermissionModel } from '../models/sys/permission.model';
import { isEmpty, isArray } from 'lodash';
import { PermissionForm, PermissionCategorieForm } from '../interface/from.interface';

@Injectable({
    providedIn: 'root',
})
export class PermissionService {
    private URL = '/permission_categorie/list';
    private http: _HttpClient;

    constructor(private _http: _HttpClient) {
        this.http = this._http;
    }

    /** ============================   权限  ================================== */
    /**
     * 所有权限列表数据
     */
    getPermissionAll(): Observable<PermissionModel> {
        return this._http.get('/permission/all').pipe(
            map(m => {
                const permission = new PermissionModel(m.data);
                permission.load();
                return permission;
            })
        );
    }

    /**
     * 穿梭框数据
     * @param { number[]} arr 当前权限点
     */
    transformTransferItem(arr?: number[]): Observable<TransferItem[]> {
        if (!arr) return;
        return this.getPermissionAll().pipe(
            map(m => {
                if (isArray(arr) && !isEmpty(arr)) {
                    arr.forEach((val) => {
                        m.transferList.forEach((v: TransferItem) => {
                            if (v.value === val) {
                                v.direction = 'right';
                            }
                        });
                    });
                    return m.transferList as TransferItem[];
                } else {
                    return m.transferList as TransferItem[];
                }
            })
        );
    }

    /**
     * 权限选项
     * @returns {SFSchemaEnumType[]}
     */
    getPermissionOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/permission/options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 查看单个权限数据
     * @param {number} id
     * @returns {ResponseData}
     */
    viewPermission(id: number): Observable<ResponseData> {
        return this._http.get(`/permission/get/${id}`);
    }

    /**
     * 新增权限
     * @param {PermissionForm} item
     * @returns {ResponseData}
     */
    addPermission(item: PermissionForm): Observable<ResponseData> {
        return this._http.post('/permission/add', item);
    }

    /**
     * 保存权限
     * @param {number} id
     * @param {PermissionForm} item
     * @returns {ResponseData}
     */
    savePermission(id: number, item: PermissionForm): Observable<ResponseData> {
        return this._http.post(`/permission/edit/${id}`, item);
    }

    /**
     * 删除权限
     * @param {number[]} ids
     * @returns {ResponseData}
     */
    removePermission(ids: number[]): Observable<ResponseData> {
        return this._http.post('/permission/delete', { ids: ids });
    }


    /**===========================   权限分类   =============================== */
    /**
     * 权限分类列表
     * @returns {ResponseListData}
     */
    getPermissionCategoriesList(): Observable<ResponseListData> {
        return this._http.get(this.URL);
    }

    /**
     * 权限分类选项
     * @returns {SFSchemaEnumType[]}
     */
    getPermissionCategoriesOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/permission_categorie/options').pipe(
            map(v => v.data),
        );
    }

    /**
     * 权限分类添加数据
     * @param {PermissionCategorieForm} item
     * @returns {ResponseData}
     */
    addCatetory(item: PermissionCategorieForm): Observable<ResponseData> {
        return this._http.post('/permission_categorie/add', item);
    }

    /**
     * 权限分类保存数据
     * @param {number} id
     * @param {PermissionCategorieForm} item
     * @returns {ResponseData}
     */
    saveCatetory(id: number, item: PermissionCategorieForm): Observable<ResponseData> {
        return this._http.post(`/permission_categorie/edit/${id}`, item);
    }

    /**
     * 权限分类删除数据
     * @param {number} id
     * @returns {ResponseData}
     */
    removedCatetory(id: number): Observable<ResponseData> {
        return this._http.post('/permission_categorie/delete', { ids: [id] });
    }

    /**
     * 权限分类批量删除
     * @param {number[]} ids 字符串以逗号分割
     * @returns {ResponseData}
     */
    batchRemoveCatetory(ids: number[]): Observable<ResponseData> {
        return this._http.post('/permission_categorie/delete', { ids: ids });
    }

    /**
     * 查看单个权限分类
     * @param {number} id
     * @returns {any}
     */
    viewCatetory(id: number): Observable<any> {
        return this._http.get(`/permission/get/${id}`);
    }
}
