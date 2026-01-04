import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AchieReleaseForm, hospitalQuantityForm, targetTerminalForm, batchSaleRecordConfigForm } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class AchieService {
  protected http: _HttpClient;

  constructor(
    private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ==============================  业绩指标  ================================ */

  /**
  * 业绩指标列表
  * @param {} item
  */
  releaseList(item): Observable<ResponseData> {
    return this._http.get('/cabin/index_release/list', item);
  }

  /**
  * 业绩指标达成列表
  * @param {} item
  */
  achievementList(item): Observable<ResponseData> {
    return this._http.get('/cabin/index_release/achievementList', item);
  }

  /**
  * 业绩指标达成人员列表
  * @param {} item
  */
  achievementUserList(item): Observable<ResponseData> {
    return this._http.get('/cabin/index_release/achievementUserList', item);
  }

  /**
  * 业绩达成汇总列表
  * @param {} item
  */
  achievementCountList(item): Observable<ResponseData> {
    return this._http.get('/cabin/index_release/achievementCountList', item);
  }

  /**
   * 失效
   * @param {any} ids
   */
  dgsaInvalid(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/dgsa/invalid', { ids });
  }

  /**
  * 指标下达
  * @param {AchieReleaseForm[]} item
  */
  release(item: AchieReleaseForm[]): Observable<ResponseData> {
    return this._http.post('/cabin/index_release/release', item);
  }

  /**
  * 确认指标
  * @param {string} ids
  */
  confirm(ids: string): Observable<ResponseData> {
    return this._http.post('/cabin/index_release/confirm', { ids });
  }

  /**
  * 获取下级指标总量
  * @param {} item
  */
  getCount(item: { dept_id: string, year: number }): Observable<ResponseData> {
    return this._http.get('/cabin/index_release/getCount', item);
  }

  /**
  * 新增业绩指标配置
  * @param {any} item
  * @returns {ResponseData}
  */
  addAchieSetting(item: any): Observable<ResponseData> {
    return this._http.post('/goods/dgsa/add', item);
  }
  /**
 * 业绩指标配置编辑
 * @param {number} id
 * @param {any} item
 * @returns {ResponseData}
 */
  editAchieSetting(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/goods/dgsa/edit/${id}`, item);
  }
  /**
   * 获取单个业绩指标配置详情
   * @param {number} id
   * @returns {ResponseData}
   */
  achieSettingView(id: number): Observable<ResponseData> {
    return this._http.get(`/goods/dgsa/get/${id}`);
  }
  /**
 * 删除业绩指标配置
 * @param {number[]} ids
 * @returns {ResponseData}
 */
  deleteAchieSetting(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/dgsa/delete', { ids: ids });
  }

  /**
  * 业绩指标人员列表
  * @param {} item
  */
  getUserList(item): Observable<ResponseData> {
    return this._http.get('/cabin/index_release/user_list', item);
  }


  /** ==============================  开发指标  ================================ */

  /**
  * 确认开发指标
  * @param {string} ids
  */
  developmentConfirm(ids: string): Observable<ResponseData> {
    return this._http.post('/cabin/development_target/confirm', { ids });
  }

  /** =================================== 医院终端上量 ======================================= */
  /**
   * 医院上量指标新增
   * @param {hospitalQuantityForm} item
   * @returns {ResponseData}
   */
  hospitalQuantityAdd(item: hospitalQuantityForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/batch_sale_record/pc/add', item);
  }

  /**
   * 医院上量指标编辑
   * @param {number} id
   * @param {hospitalQuantityForm} item
   * @returns {ResponseData}
   */
  hospitalQuantityEdit(id: number, item: hospitalQuantityForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/batch_sale_record/pc/edit/${id}`, item);
  }

  /**
   * 医院上量指标刷新
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  hospitalQuantityRefresh(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/batch_sale_record/pc/batch_update_month_data', { ids: ids });
  }

  /**
   * 医院上量指标删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  hospitalQuantityRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/batch_sale_record/pc/delete', { ids: ids });
  }

  /**
   * 医院上量指标详情
   * @param {number} id
   * @returns {ResponseData}
   */
  hospitalQuantityView(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/batch_sale_record/pc/get/${id}`);
  }

  /**
 * 获取流向首次开发月份
 * @returns {ResponseData}
 */
  getFirstFlowTime(item): Observable<ResponseData> {
    return this._http.get('/alias/batch_sale_record/getFirstFlowMonth', item);
  }

  /** =================================== 分值管理 ======================================= */
  /**
   * 新增分值平调
   * @param {any} item
   * @returns {ResponseData}
   */
  addFhdScoreAdjust(item: any): Observable<ResponseData> {
    return this._http.post('/uf/sync/fhd/score/adjust/add', item);
  }
  /**
   * 编辑分值平调
   * @param {any} item
   * @returns {ResponseData}
   */
  editFhdScoreAdjust(item: any): Observable<ResponseData> {
    return this._http.post(`/uf/sync/fhd/score/adjust/edit`, item);
  }
  /**
 * 分值平调单个详情
 * @param {number} id
 * @returns {ResponseData}
 */
  viewFhdScoreAdjust(id: number): Observable<ResponseData> {
    return this._http.get(`/uf/sync/fhd/score/adjust/get/${id}`);
  }

  /**
 * 分值平调删除
 * @param {number} id
 * @returns {ResponseData}
 */
  removeFhdScoreAdjust(id: number): Observable<ResponseData> {
    return this._http.get(`/uf/sync/fhd/score/adjust/delete/`, { id: id });
  }

  /**
   * 新增分值补扣
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  addFhdScore(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/uf/sync/fhd/score/${id}`, item);
  }

  /**
   * 编辑分值补扣
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editFhdScore(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/uf/sync/fhd/score/edit/${id}`, item);
  }
  /**
 * 分值补扣单个详情
 * @param {number} id
 * @returns {ResponseData}
 */
  viewFhdScore(id: number): Observable<ResponseData> {
    return this._http.get(`/uf/sync/fhd/score/get/${id}`);
  }

  /**
* 分值补扣删除
* @param {number[]} ids
* @returns {ResponseData}
*/
  removeFhdScore(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/uf/sync/fhd/score/delete/`, { ids: ids });
  }

  /** ================================================ 目标终端 ============================================= */

  /**
   * 新增目标终端
   * @param {targetTerminalForm} item
   * @returns {ResponseData}
   */
  addTargetTerminal(item: targetTerminalForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/terminal_relation/add', item);
  }

  /**
   * 编辑目标终端
   * @param {number} id
   * @param {targetTerminalForm} item
   * @returns {ResponseData}
   */
  editTargetTerminal(id: number, item: targetTerminalForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/terminal_relation/edit/${id}`, item);
  }

  /**
   * 目标终端查看
   * @param {number} id
   * @returns {ResponseData}
   */
  viewTargetTerminal(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/terminal_relation/get/${id}`).pipe(
      map(m => {
        m.data.year = Number(m.data.year);
        m.data.province_id = m.data.province && m.data.province.id;
        return m;
      })
    );
  }

  /**
   * 目标终端删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeTargetTerminal(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/terminal_relation/delete', { ids: ids });
  }

  /**
   * 流向统计
   * @param {number} id 目标终端ID
   * @returns {ResponseData}
   */
  flowStatistics(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/terminal_relation/get_flow_statistics/${id}`);
  }

  /** ================================================ 行为日报 ============================================= */

  /**
   * 获取用户所在部门树
   * @returns {ResponseData}
   */
  getDeptList(): Observable<ResponseData> {
    return this._http.get(`/dept/get_dept_list`);
  }
  /**
  * 行为日报
  * @param {} item
  */
  getDeptBehaviorAchievementList(item): Observable<ResponseData> {
    return this._http.post('/cabin/index_release/getDeptBehaviorAchievementList', item);
  }
  /** ================================================ 终端开发指标管理 ============================================= */

  /**
   * 新增终端开发指标
   * @param {any} item
   * @returns {ResponseData}
   */
  addTargetTerminalDev(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/terminal_target/add', item);
  }

  /**
   * 编辑终端开发指标
   * @param {number} id
   * @param {targetTerminalForm} item
   * @returns {ResponseData}
   */
  editTargetTerminalDev(id: number, item: targetTerminalForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/terminal_target/edit/${id}`, item);
  }

  /**
   * 终端开发指标详情
   * @param {number} id
   * @returns {ResponseData}
   */
  TargetTerminalDevView(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/terminal_target/get/${id}`);
  }

  /**
 * 终端开发指标删除
 * @param {number[]} ids
 * @returns {ResponseData}
 */
  removeTargetTerminalDev(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/terminal_target/delete', { ids: ids });
  }
  /**
   * 新增新增OTC开发
   * @param {any} item
   * @returns {ResponseData}
   */
  addHospitalDevBatch(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_dev_pc/batch_add', item);
  }
  /**
   * 修改责任人
   * @param {any} item
   * @returns {ResponseData}
   */
  terminalTargetDevChangeUser(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/terminal_target/change_user', item);
  }

  /** ================================================ 会议开发管理 ============================================= */

  /**
   * 新增终端开发指标
   * @param {any} item
   * @returns {ResponseData}
   */
  addConferencesTarget(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_target/add', item);
  }

  /**
   * 编辑终端开发指标
   * @param {number} id
   * @param {targetTerminalForm} item
   * @returns {ResponseData}
   */
  editConferencesTarget(id: number, item: targetTerminalForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/conferences_target/edit/${id}`, item);
  }

  /**
   * 终端开发指标详情
   * @param {number} id
   * @returns {ResponseData}
   */
  conferencesTargetView(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/conferences_target/get/${id}`);
  }

  /**
 * 终端开发指标删除
 * @param {number[]} ids
 * @returns {ResponseData}
 */
  removeConferencesTarget(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_target/delete', { ids: ids });
  }


  /**
 * 获取达成列表
 * @param {any} params
 * @returns {ResponseData}
 */
  getAchievementList(params?: any): Observable<ResponseData> {
    return this._http.get('/sales_behavior/hospital_dev_pc/get_achievement_list', params);
  }

  /** ================================================ 医院市场部指标 ============================================= */
  /**
* 获取组织结构id 获取省份
* @param {} params
*/
  getProvince(params: any): Observable<ResponseData> {
    return this._http.get('/province/list', params);
  }

  /**
 * 新增医学市场部指标
 * @param {any} item
 * @returns {ResponseData}
 */
  addMedicalTarget(item: any): Observable<ResponseData> {
    return this._http.post('/sales_behavior/behavior_target/add', item);
  }

  /**
   * 编辑医学市场部指标
   * @param {number} id
   * @param {targetTerminalForm} item
   * @returns {ResponseData}
   */
  editMedicalTarget(id: number, item: targetTerminalForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/behavior_target/edit/${id}`, item);
  }

  /**
   * 医学市场部指标详情
   * @param {number} id
   * @returns {ResponseData}
   */
  medicalTargetView(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/behavior_target/get/${id}`);
  }

  /**
 * 医学市场部指标删除
 * @param {number[]} ids
 * @returns {ResponseData}
 */
  removeMedicalarget(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/behavior_target/delete', { ids: ids });
  }


  /** ==============================  工作日报  ================================ */

  /**
 * 获取工作日报列表
 * @param {any} params
 * @returns {ResponseData}
 */
  getWorkDailyList(params?: any): Observable<ResponseData> {
    return this._http.get('/sales_behavior/work_daily_report/pc/statistics', params);
  }

  /**
   * 获取用户所在部门树
   * @returns {ResponseData}
   */
  getWorkDeptList(params): Observable<ResponseData> {
    return this._http.get(`/dept/tree_options`, params);
  }

  /** ==============================  终端上量  ================================ */
  /**
     * 新增终端上量
     * @param {batchSaleRecordConfigForm} item
     * @returns {ResponseData}
     */
  batchSaleRecordConfigAdd(item: batchSaleRecordConfigForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/batch_sale_record_config/add', item);
  }

  /**
   * 编辑终端上量
   * @param {number} id
   * @param {batchSaleRecordConfigForm} item
   * @returns {ResponseData}
   */
  batchSaleRecordConfigEdit(id: number, item: batchSaleRecordConfigForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/batch_sale_record_config/edit/${id}`, item);
  }

  /**
   * 终端上量详情
   * @param {number} id
   * @returns {ResponseData}
   */
  batchSaleRecordConfigiew(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/batch_sale_record_config/get/${id}`);
  }

  /**
  * 终端上量删除
  * @param {number[]} ids
  * @returns {ResponseData}
  */
  batchSaleRecordConfigRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/batch_sale_record_config/delete', { ids: ids });
  }
}

