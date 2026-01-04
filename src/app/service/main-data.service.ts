import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import {
  BusinessManageForm,
  TerminalManageForm,
  BusinessMaintenanceForm,
  CompanyInventBatchForm,
  hospitalDeptForm,
  doctorsDeptForm,
  terminalMergeForm
} from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class MainDataService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ============================================ 商业管理 ========================================== */
  /** 获取列表数据 */
  getBusinessManageList(params?: any): Observable<ResponseListData> {
    return this._http.get('/alias/delivery_company/list', params);
  }

  /**
   * 商业管理新增
   * @param {BusinessManageForm} item
   * @returns {ResponseData}
   */
  businessManageAdd(item: BusinessManageForm): Observable<ResponseData> {
    return this._http.post('/alias/delivery_company/add', item);
  }

  /**
   * 商业管理编辑
   * @param {number} id
   * @param {BusinessManageForm} item
   * @returns {ResponseData}
   */
  businessManageEdit(
    id: number,
    item: BusinessManageForm,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/delivery_company/edit/${id}`, item);
  }

  /**
   * 商业管理单个查看
   * @param {number} id
   */
  businessManageview(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/delivery_company/get/${id}`);
  }

  /**
   * 商业公司批量操作状态
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  businessManageChangeStatus(
    ids: number[],
    status: number,
  ): Observable<ResponseData> {
    return this._http.post('/alias/delivery_company/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
   * 协议配送范围新增
   * @param {any} params
   * @returns {ResponseData}
   */
  addScope(params: any): Observable<ResponseData> {
    return this._http.post('/alias/company/add_scope', params);
  }

  /**
   * 协议配送范围编辑
   * @param {any} params
   * @returns {ResponseData}
   */
  editScope(params: any): Observable<ResponseData> {
    return this._http.post('/alias/company/edit_scope', params);
  }

  /** 获取协议配送范围 */
  getScope(params?: any): Observable<ResponseListData> {
    return this._http.get(`/alias/company/get_scope/`, params);
  }

  /** 配送公司的所属公司绑定列表 */
  getCompanyCindLit(params?: any): Observable<ResponseListData> {
    return this._http.get(`/uf/sync/company-bind-sys/list`, params);
  }


  /** 配送公司的锁定货品列表 */
  getCompanyLockGoods(params?: any): Observable<ResponseListData> {
    return this._http.get(`/goods/data/list`, params);
  }

  /**
 * 商业管理明锁定货品新增
 * @param {any} params
 * @returns {ResponseData}
 */
  lockGoods(params: any): Observable<ResponseData> {
    return this._http.post('/delivery-company/lock-goods', params);
  }


  /**
   * 商业管理明细单个查看
   * @param {number} id
   */
  getSingleBusinessManageview(id: number): Observable<ResponseData> {
    return this._http.get(`/uf/sync/company-bind-sys/get/${id}`);
  }

  /**
   * 商业管理明细新增
   * @param {any} params
   * @returns {ResponseData}
   */
  addCompanyBindSys(params: any): Observable<ResponseData> {
    return this._http.post('/uf/sync/company-bind-sys/add', params);
  }

  /**
   * 商业管理明细单个编辑
   * @param {number} id
   * @param {any} params
   * @returns {ResponseData}
   */
  editCompanyBindSys(id: number, params: any): Observable<ResponseData> {
    return this._http.post(`/uf/sync/company-bind-sys/edit/${id}`, params);
  }

  /**
 * 商业管理明细删除
 * @param {number[]} ids
 * @returns {ResponseData}
 */
  delCompanyBindSys(ids: number[]): Observable<ResponseData> {
    return this._http.post('/uf/sync/company-bind-sys/del', {
      ids: ids,
    });
  }

  /**
 * 商业管理货品删除
 * @param {any} params
 * @returns {ResponseData}
 */
  delCompanyLockGoods(params: any): Observable<ResponseData> {
    return this._http.post('/delivery-company/lock-goods/delete', params);
  }

  /**
 * 商业管理配送公司同步证照
 * @param {number} id
 * @returns {ResponseData}
 */
  companyBindSysSync(id: number): Observable<ResponseData> {
    return this._http.post(`/uf/sync/company-bind-sys/sync/${id}`);
  }

  /**
* 商业管理配送公司批量同步证照
* @returns {ResponseData}
*/
  companyBatchBindSysSync(): Observable<ResponseData> {
    return this._http.post(`/uf/sync/company-bind-sys/sync`);
  }

  /**
   * 收录商业公司
   * @param {number[]} ids
   */
  deliveryCompanyFavor(ids: number[]): Observable<ResponseData> {
    return this._http.post('/alias/delivery_company/favor', { ids: ids });
  }
  /** 切换状态 */
  changeCompanyAddressStatus(id: number): Observable<ResponseData> {
    return this._http.post(`/uf/sync/company/address/change-status/${id}`);
  }

  /** ================================================== 终端管理 ============================================ */
  /** 获取列表数据 */
  getTerminalManageList(params?: any): Observable<ResponseListData> {
    return this._http.get('/alias/sys_terminal/list', params);
  }

  /**
   * 终端管理新增
   * @param {TerminalManageForm} item
   * @returns {ResponseData}
   */
  terminalManageAdd(item: TerminalManageForm): Observable<ResponseData> {
    return this._http.post('/alias/sys_terminal/add', item);
  }

  /**
   * 终端管理编辑
   * @param {number} id
   * @param {TerminalManageForm} item
   * @returns {ResponseData}
   */
  terminalManageEdit(
    id: number,
    item: TerminalManageForm,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/sys_terminal/edit/${id}`, item);
  }


  /**
   * 终端管理诊所新增
   * @param {} item
   * @returns {ResponseData}
   */
  terminalAddClinic(item: TerminalManageForm): Observable<ResponseData> {
    return this._http.post('/alias/sys_terminal/add_clinic', item);
  }

  /**
   * 终端管理诊所编辑
   * @param {number} id
   * @param {TerminalManageForm} item
   * @returns {ResponseData}
   */
  terminalEditClinic(
    id: number,
    item: TerminalManageForm,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/sys_terminal/edit_clinic/${id}`, item);
  }
  /**
   * 终端管理单个查看
   * @param {number} id
   */
  terminalManageview(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/sys_terminal/get/${id}`);
  }

  /**
   * 终端批量操作状态
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  terminalManageChangeStatus(
    ids: number[],
    status: number,
  ): Observable<ResponseData> {
    return this._http.post('/alias/sys_terminal/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
 * 城市Id获取城市 级别
 * @param {number} id
 */
  getCityLevel(id: number): Observable<ResponseData> {
    return this._http.get(`/city/get/${id}`);
  }

  /**
 * 获取终端分级
 */
  getTerminalGrade(item: any): Observable<ResponseData> {
    return this._http.post('/alias/sys_terminal/getTerminalGrade', item);
  }

  /**
   * 销量详情
   * @param {number} id
   */
  terminalStatistics(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/sys_terminal/statistics/${id}`);
  }

  /**
   * 终端合并
   * @param {terminalMergeForm} params
   * @returns {ResponseData}
   */
  terminalMerge(params: terminalMergeForm): Observable<ResponseData> {
    return this._http.post('/alias/sys_terminal/merge', params);
  }

  /** ================================================== 二级商业维护 ============================================ */
  /**
   * 二级商业新增
   * @param {BusinessMaintenanceForm} item
   * @returns {ResponseData}
   */
  businessMaintenanceAdd(
    item: BusinessMaintenanceForm,
  ): Observable<ResponseData> {
    return this._http.post('/alias/second_delivery_company/add', item);
  }

  /**
   * 二级商业查看详情
   * @param {number} id
   */
  businessMaintenanceView(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/second_delivery_company/get/${id}`);
  }

  /**
   * 二级商业编辑
   * @param {BusinessMaintenanceForm} item
   * @returns {ResponseData}
   */
  businessMaintenanceEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/alias/second_delivery_company/edit/${id}`, item);
  }


  /**
   * 二级商业维护删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteBusinessMaintenance(ids: number[]): Observable<ResponseData> {
    return this._http.post('/alias/second_delivery_company/delete', {
      ids: ids,
    });
  }

  /**
   * 关联货品信息
   * @param {number} id 二级商业ID
   * @param {number[]} goodsIdList 基础货品信息ID
   * @returns {ResponseData}
   */
  bindGoodsBusinessMaintenance(
    id: number,
    goodsIdList: number[],
  ): Observable<ResponseData> {
    return this._http.post('/alias/second_delivery_company/bindGoods', {
      id: id,
      goods_id_list: goodsIdList,
    });
  }

  /**
   * 获取绑定货品信息
   * @param {any} params
   * @returns {ResponseData}
   */
  getBindGoods(params: any): Observable<ResponseData> {
    return this._http.get(
      '/alias/second_delivery_company/getBindGoods',
      params,
    );
  }

  /**
 * 二级商业刷新流向
 * @param {number} id
 */
  flushFlowLevel(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/second_delivery_company/flushFlowLevel/${id}`);
  }

  /** ===============================================  商业库存管理 =============================================== */
  /**
   * 查看库存日志
   * @param {any} item
   * @returns {ResponseData}
   */
  getActivityLog(item: any): Observable<ResponseData> {
    return this._http.post('/comp_invent/get_activity_log', item);
  }

  /**
   * 商业库存查看填报时产品列表
   * @param {number} companyId 商业公司ID
   * @returns {ResponseListData}
   */
  getInventoryGoods(companyId: number): Observable<ResponseListData> {
    return this._http.get('/comp_invent/get_inventory_goods', {
      delivery_company_id: companyId,
    });
  }

  /**
   * 商业公司库存批量增加
   * @param {CompanyInventBatchForm} item
   * @returns {ResponseData}
   */
  compInventBatchAdd(item: CompanyInventBatchForm): Observable<ResponseData> {
    return this._http.post('/comp_invent/batch_add', item);
  }

  /**
   * 商业库存报表生成
   * @returns {ResponseData}
   */
  generateReport(): Observable<ResponseData> {
    return this._http.get('/comp_invent/create_inventory_report');
  }

  /**
   * 商业库存报表最新统计时间
   * @returns {ResponseData}
   */
  getLastUpdateTime(): Observable<ResponseData> {
    return this._http.get('/comp_invent/last_update_time');
  }

  /** ===============================================  资质认定管理 =============================================== */
  /**
   * 查看详情
   * @param {number} id
   */
  getPromoterCmaf(id: number): Observable<ResponseData> {
    return this._http.get(`/promoter_cmaf/get/${id}`);
  }

  /**
   * 资质新增
   * @param {any} item
   * @returns {ResponseData}
   */
  addPromoterCmaf(item: any): Observable<ResponseData> {
    return this._http.post('/promoter_cmaf/add', item);
  }

  /**
   * 资质编辑
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editPromoterCmaf(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/promoter_cmaf/edit/${id}`, item);
  }

  /**
   * 资质删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deletePromoterCmaf(ids: number[]): Observable<ResponseData> {
    return this._http.post('/promoter_cmaf/delete', {
      ids: ids,
    });
  }

  /**=============================================== 科室大数据 ====================================================== */
  /**
   * 新增科室
   * @param {hospitalDeptForm} item
   * @returns {ResponseData}
   */
  createHospitalDept(item: hospitalDeptForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_depart/add', item);
  }

  /**
   * 编辑科室
   * @param {number} id
   * @param {hospitalDeptForm} item
   * @returns {ResponseData}
   */
  editHospitalDept(id: number, item: hospitalDeptForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/hospital_depart/edit/${id}`, item);
  }

  /**
   * 删除科室
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeHospitalDept(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_depart/delete', { ids: ids });
  }

  /**
   * 查看单个科室
   * @param {number} id
   * @returns {ResponseData}
   */
  viewHospitalDept(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/hospital_depart/get/${id}`);
  }

  /** ============================================ 医生大数据管理 ============================================ */
  /**
   * 新增医生
   * @param {doctorsDeptForm} item
   * @returns {ResponseData}
   */
  createDoctorsDept(item: doctorsDeptForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_doctor/add', item);
  }

  /**
   * 编辑医生
   * @param {number} id
   * @param {doctorsDeptForm} item
   * @returns {ResponseData}
   */
  editDoctorsDept(id: number, item: doctorsDeptForm): Observable<ResponseData> {
    return this._http.post(`/sales_behavior/hospital_doctor/edit/${id}`, item);
  }

  /**
   * 删除医生
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeDoctorsDept(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_doctor/delete', { ids: ids });
  }

  /**
   * 查看单个医生
   * @param {number} id
   * @returns {ResponseData}
   */
  viewDoctorsDept(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/hospital_doctor/get/${id}`);
  }

  /**
   * 获取二级科室
   * @param {number} terminalId
   * @param {string} deptName
   * @returns {ResponseData}
   */
  getHospitalDeptList(terminalId: number, deptName?: string): Observable<ResponseData> {
    let params = {};
    if (deptName) {
      params = {
        terminal_id: terminalId,
        dept_name: deptName,
      }
    } else {
      params = {
        terminal_id: terminalId,
      };
    }
    return this._http.get('/sales_behavior/hospital_depart/get_dept_list', params);
  }


  /**================================================== 医院变更申请 ================================================== */
  /**
   * 批量同意
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  batchHospitalAgreeCheck(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_change/agree_change', { ids: ids });
  }

  /**
   * 批量驳回
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  batchHospitalRejectCheck(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_change/reject_change', { ids: ids });
  }

  /**
   * 医院变更详情
   * @param {number} id
   * @returns {ResponseData}
   */
  getHospitalChangeDetail(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/hospital_change/hospital_change_record/${id}`);
  }

  /**================================================== 医生变更申请 ================================================== */
  /**
   * 批量同意
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  batchDoctorAgreeCheck(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_change/agree_doctor_change', { ids: ids });
  }

  /**
   * 批量驳回
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  batchDoctorRejectCheck(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sales_behavior/hospital_change/reject_doctor_change', { ids: ids });
  }

  /**
   * 医生变更详情
   * @param {number} id
   * @returns {ResponseData}
   */
  getDoctorChangeDetail(id: number): Observable<ResponseData> {
    return this._http.get(`/sales_behavior/hospital_change/hospital_doctor_change_record/${id}`);
  }
}
