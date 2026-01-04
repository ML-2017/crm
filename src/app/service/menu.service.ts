import {Injectable} from '@angular/core';
import { _HttpClient, MenuService } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Menu } from '@delon/theme';
import { ResponseData } from '../interface/basis.interface';
import { SFSchemaEnumType } from '@delon/form';

@Injectable({
    providedIn: 'root'
})
export class SliderMenuService {
    private URL = '/menu/nav';
    private http: _HttpClient;

    constructor(
        private _http: _HttpClient,
        private _menuService: MenuService) {
        this.http = this._http;
    }

    /**
     * 递归扩展`checked`属性
     * @param {Menu} items
     */
    menuDeep(items): Menu[] {
        const newObj: any = items;
        if (!Array.isArray(items)) return;
        items.forEach((item, key) => {
            if (item.children) {
                newObj[key] = Object.assign(item, { checked: false });
                this.menuDeep(item.children);
            } else {
                newObj[key] = Object.assign(item, { checked: false });
            }
        });
        return newObj;
    }

    /**
     * 左侧菜单结构
     * */
    getMenus(): Observable<Menu[]> {
        return this._http.get<ResponseData>(this.URL).pipe(
            map(v => v.data),
        );
    }

    /**
     * 菜单tree-select数据
     * */
    getMenusOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/menu/tree_options').pipe(
            map(v => v.data),
        );
    }

    /** 菜单首页树形数据 */
    getMenusList(): Observable<any[]> {
        return this._http.get<ResponseData>('/menu/list').pipe(
            map(items => {
                return this.menuDeep(<Menu[]>items.data);
            })
        );
    }

    /** 添加数据 */
    add(item: Menu): Observable<ResponseData> {
        return this._http.post('/menu/add', item);
    }

    /** 编辑数据 */
    edit(id: number, item: Menu): Observable<ResponseData> {
        return this._http.post(`/menu/edit/${id}`, item);
    }

    /** 删除数据 */
    remove(id: number): Observable<ResponseData> {
        return this._http.delete('/menu/delete', { ids: [id] });
    }

    /**
     * 查看
     * @param {number} id
     */
    view(id): Observable<ResponseData> {
        return this._http.get(`/menu/get/${id}`);
    }

    /**
     * 批量删除
     * @param {number[]} ids 以逗号形式分割
     */
    batchRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/menu/delete', { ids: ids });
    }

    /**
     * 更新菜单
     */
    updateMenu(): void {
        this.getMenus().subscribe((data) => {
            this._menuService.add(data);
        });
    }

    /** =========================================================== 小程序 ================================================= */
    /** 小程序菜单首页树形数据 */
    getMiniMenusList(): Observable<any[]> {
        return this._http.get<ResponseData>('/app_menu/list').pipe(
            map(items => {
                return this.menuDeep(<Menu[]>items.data);
            })
        );
    }

    /**
     * 菜单tree-select数据
     * */
     getMiniMenusOptions(): Observable<SFSchemaEnumType[]> {
        return this._http.get<ResponseData>('/app_menu/tree_options').pipe(
            map(v => v.data),
        );
    }

    /** 添加数据 */
    miniAdd(item: Menu): Observable<ResponseData> {
        return this._http.post('/app_menu/add', item);
    }

    /** 编辑数据 */
    miniEdit(id: number, item: Menu): Observable<ResponseData> {
        return this._http.post(`/app_menu/edit/${id}`, item);
    }

    /**
     * 查看
     * @param {number} id
     */
    miniView(id): Observable<ResponseData> {
        return this._http.get(`/app_menu/get/${id}`);
    }

    /**
     * 批量删除
     * @param {number[]} ids 以逗号形式分割
     */
     miniRemove(ids: number[]): Observable<ResponseData> {
        return this._http.post('/app_menu/delete', { ids: ids });
    }

}
