import { EventEmitter, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { _HttpClient } from '@delon/theme';
import { map } from 'rxjs/operators';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { UserForm } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  i: number = 0;
  change: EventEmitter<number>;
  private http: _HttpClient;
  constructor(private _http: _HttpClient) {
    this.change = new EventEmitter();
    this.http = this._http;
  }

  /**
   * 查询用户列表
   * @param {any} params
   */
  getUserList(params: any): Observable<ResponseListData> {
    return this._http.get('/user/list', params);
  }

  /**
   * 新增用户
   * @param { UserForm } item
   * @returns {ResponseData}
   */
  add(item: UserForm): Observable<ResponseData> {
    return this._http.post('/user/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {UserForm} item
   * @param {ResponseData}
   */
  edit(id: number, item: UserForm): Observable<ResponseData> {
    return this._http.post(`/user/edit/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  removed(ids: number[]): Observable<ResponseData> {
    return this._http.post('/user/delete', { ids: ids });
  }

  /**
   * 查看单个用户数据
   * @param {number} id
   * @returns {ResponseData}
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/user/get/${id}`).pipe(
      map(m => {
        m.data.company_ids = m.data.bind_sys_company.map(v => v.id);
        return m;
      }),
    );
  }

  /**
   * 查看用户
   * @param {number} id 用户ID
   */
  getUser(id: number): Observable<ResponseData> {
    return this._http.get<ResponseData>(`/user/get/${id}`);
  }

  /**
   * 获取用户所有权限
   * @param {number} id 用户ID
   * @returns {number[]}
   */
  getUserPermissions(id: number): Observable<string[]> {
    return this._http
      .post<ResponseData>('/auth/permissions', { user_id: id })
      .pipe(map(v => v.data));
  }

  /**
   * 获取集团公司列表
   * @returns {any[]}
   */
  queryCliqueCompany(): Observable<any[]> {
    return this._http.get('/company/list').pipe(
      map(res => {
        if (Array.isArray(res.data)) {
          return res.data.map(m => {
            return {
              label: m.name,
              value: m.id,
            };
          });
        } else {
          return [];
        }
      }),
    );
  }

  /**
   * 绑定所属公司
   * @param {number} userId 用户ID
   * @param {number[]} companyIds 集团公司ID
   * @returns {ResponseData}
   */
  bindUserCompany(userId, companyIds): Observable<ResponseData> {
    return this._http.post(`/user/bind_company/${userId}`, {
      company_ids: companyIds,
    });
  }

  /**
   * 获取用户所有角色
   * @param {number} id 用户ID
   */
  getUserRole(id: number): Observable<number[]> {
    return this._http
      .post<ResponseData>('/users/roles', { user_id: id })
      .pipe(map(v => v.data));
  }

  /**
   * 修改密码
   * @param {any} item
   */
  revisePassword(item: any): Observable<ResponseData> {
    return this._http.post('/auth/edit_password', item);
  }

  /**
   * 上传头像
   * @param {any} item
   */
  upLoadAvatar(item: any): Observable<ResponseData> {
    return this._http.post('/user/avatar/upload', item);
  }

  /**
   * 获取用户头像
   * @param {number} ID
   */
  getUserAvatar(id: number): Observable<ResponseData> {
    return this._http.get(`/user/avatar/show/${id}`);
  }

  /**
   * 获取文员
   * @param {number} id
   * @param {number} wy_id
   */
  getClerk(role: number = 6): Observable<ResponseData> {
    return this._http.post(`/user/list/?role=${role}`);
  }

  /**
   * 绑定文员
   * @param {[key]: number} item
   */
  bindClerk(item: any): Observable<ResponseData> {
    return this._http.post('/user/bind_assistant', item);
  }

  /**
   * 绑定文员新
   * @param {[key]: number} item { assistant_id, user_id, un_bind } un_bind:'解绑时传1 绑定时传0'
   */
  bindClerkNew(item: {
    assistant_id: number | string;
    user_id: number | string;
    un_bind: number | string;
  }): Observable<ResponseData> {
    return this._http.post('/user/new_bind_assistant', item);
  }

  /**
   * 查询文员管理的区域经理(用户)
   * @param {object} params 查询参数
   * @returns {ResponseData}
   */
  queryUserManagers(
    params: object = {},
    headers: any,
  ): Observable<ResponseData> {
    return this._http.get('/user/managers', params, { headers: headers });
  }

  /**
   * 结算部门绑定
   * @param {number} id 行ID
   * @param {number[]} dept_ids 部门ID
   * @returns {ResponseData}
   */
  bindJSDepts(id: number, dept_ids: number[]): Observable<ResponseData> {
    return this._http.post(`/user/bind_js_dept/${id}`, { dept_ids: dept_ids });
  }

  /**
   * 绑定监管部门
   * @param {number} id 数据ID
   * @param {dept_ids: number[]} item 部门ID集合
   * @returns {ResponseData}
   */
  bindOrderDept(
    id: number,
    item: { dept_ids: number[] },
  ): Observable<ResponseData> {
    return this._http.post(`/user/bind_order_dept/${id}`, item);
  }

  /**
   * 下线所有在线用户
   */
  logoutAll(): Observable<ResponseData> {
    return this._http.post('/auth/logout_all');
  }

  /**
   * 退出登录
   */
  logout(): Observable<ResponseData> {
    return this._http.post('/auth/logout');
  }

  /**
   * 异步导出任务列表
   */
  getExportList(): Observable<ResponseData> {
    return this._http.get('/export/async-task/list');
  }

  /**
 * 待办事项列表
 */
  getCommissionList(params: any): Observable<ResponseData> {
    return this._http.get('/flow/record/todos', params);
  }
}
