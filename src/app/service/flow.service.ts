import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  FlowForm,
  FlowProcessForm,
  FlowCheckRun,
  RestFlow,
  FlowAliasTableHead,
  FlowAliasCompany,
  FlowAliasGoodsSpec,
  FlowAliasTerminal,
  FlowCalculateUnit,
  verifyOfBatchForm,
  batchVerifyForm,
  accountBookForm,
  warehousingRegistrationForm,
  recountForm,
  flowRecordUpdateForm,
} from '../interface/from.interface';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class FlowService {
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }
  /** ==============================  审批流列表  ================================ */
  /**
   * 获取列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getFlowList(params?: any): Observable<ResponseListData> {
    return this._http.get('/flow/list', params);
  }

  /**
   * 新增
   * @param {FlowForm} item
   * @returns {ResponseData}
   */
  add(item: FlowForm): Observable<ResponseData> {
    return this._http.post('/flow/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {FlowForm} item
   * @returns {ResponseData}
   */
  edit(id: number, item: FlowForm): Observable<ResponseData> {
    return this._http.post(`/flow/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/flow/get/${id}`);
  }

  /**
   * 删除
   * @param {number[]} id
   * @returns {ResponseData}
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/flow/delete`, { ids: ids });
  }

  /**
   * 变更审批人
   * @param {any} item
   * @returns {ResponseData}
   */
  changeChecker(item: any): Observable<ResponseData> {
    return this._http.post('/flow/record/change-checker', item);
  }

  /** ===============================  审批流步骤  ============================= */
  /**
   * 获取审批流步骤数据
   * @param {number} id
   * @returns {ResponseListData}
   */
  getFlowProcessList(params?: any): Observable<ResponseData> {
    return this._http.get('/flow/process/list', params);
  }

  /**
   * 获取审批流步骤选择数据, 此接口无权限问题
   * @param {number} id
   * @returns {ResponseListData}
   */
  getFlowProcessSelect(params?: any): Observable<ResponseData> {
    return this._http.get('/flow/process/select', params);
  }

  /**
   * 新增
   * @param {FlowProcessForm} item
   * @returns {ResponseData}
   */
  addProcess(item: FlowProcessForm): Observable<ResponseData> {
    return this._http.post('/flow/process/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {FlowProcessForm} item
   * @returns {ResponseData}
   */
  editProcess(id: number, item: FlowProcessForm): Observable<ResponseData> {
    return this._http.post(`/flow/process/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  viewProcess(id: number): Observable<ResponseData> {
    return this._http.get(`/flow/process/get/${id}`);
  }

  /**
   * 删除
   * @param {number[]} id
   * @returns {ResponseData}
   */
  removeProcess(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/flow/process/delete`, { ids: ids });
  }

  /** =============================== 审批流审批 =============================== */
  /**
   * 获取审批流审批序列
   * @param {flow_id: number, model_id: number} params
   */
  flowCheckData(params: {
    flow_id: number;
    model_id: number;
  }): Observable<ResponseData> {
    return this._http.post('/flow/check/data', params);
  }

  /**
   * 获取可转交的步骤和回退步骤
   * @param {flow_id: number, model_id: number} params
   */
  getFlowCheckNext(params: {
    flow_id: number;
    model_id: number;
  }): Observable<ResponseData> {
    return this._http.post('/flow/check/next', params);
  }

  /**
   * 审批流程
   * @param {FlowCheckRun} params
   */
  flowCheckRun(params: FlowCheckRun): Observable<ResponseData> {
    return this._http.post('/flow/check/run', params);
  }

  /**
 * 一级经销商审批流程
 * @param {FlowCheckRun} params
 */
  flowFirstLevelDealerCheckRun(params: FlowCheckRun): Observable<ResponseData> {
    return this._http.post('/sale_request/yjjxs_flow_back', params);
  }

  /**
   * 发起流程
   * @param {flow_id: number, model_id: number} params
   */
  startFlow(params: {
    flow_id: number;
    model_id: number;
  }): Observable<ResponseData> {
    return this._http.post('/flow/check/start', params);
  }

  /**
   * 审批流程用户未接收撤回
   * @param {number} id 单据ID
   */
  flowRetract(id: number): Observable<ResponseData> {
    return this._http.post('/sale_request/retract', { id: id });
  }

  /**
   * 重置审批流
   * @param {RestFlow} item
   * @return {ResponseData}
   */
  restFlow(item: RestFlow): Observable<ResponseData> {
    return this._http.post('/flow/record/reset', item);
  }

  /** ================================================== 智能表头 ============================================ */
  /**
   * 智能表头新增
   * @param {FlowAliasTableHead} item
   * @returns {ResponseData}
   */
  addAliasHeader(item: FlowAliasTableHead): Observable<ResponseData> {
    return this._http.post('/alias/header/add', item);
  }

  /**
   * 智能表头编辑
   * @param {number} id
   * @param {FlowAliasTableHead} item
   * @returns {ResponseData}
   */
  editAliasHeader(
    id: number,
    item: FlowAliasTableHead,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/header/edit/${id}`, item);
  }

  /**
   * 智能表头详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewAliasHeader(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/header/get/${id}`).pipe(
      map(m => {
        m.data.company_uf_code = m.data.company && m.data.company.uf_code;
        return m;
      }),
    );
  }

  /**
   * 智能表头状态变更
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  aliasHeaderChangeStatus(ids: number[], status: number) {
    return this._http.post('/alias/header/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
   * 智能表头删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  aliasHeaderDelete(ids: number[]) {
    return this._http.post('/alias/header/delete', { ids: ids });
  }

  /** ================================================== 商业公司 ============================================ */
  /**
   * 商业公司新增
   * @param {FlowAliasCompany} item
   * @returns {ResponseData}
   */
  addAliasCompany(item: FlowAliasCompany): Observable<ResponseData> {
    return this._http.post('/alias/company/add', item);
  }

  /**
   * 商业公司编辑
   * @param {number} id
   * @param {FlowAliasCompany} item
   * @returns {ResponseData}
   */
  editAliasCompany(
    id: number,
    item: FlowAliasCompany,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/company/edit/${id}`, item);
  }

  /**
   * 商业公司详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewAliasCompany(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/company/get/${id}`).pipe(
      map(m => {
        m.data.company = {
          id: m.data.delivery_company_id,
          name: m.data.company_name,
        };
        return m;
      }),
    );
  }

  /**
   * 商业公司状态变更
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  aliasCompanyChangeStatus(ids: number[], status: number) {
    return this._http.post('/alias/company/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
   * 商业公司删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  aliasCompanyDelete(ids: number[]) {
    return this._http.post('/alias/company/delete', { ids: ids });
  }

  /** ================================================== 产品规格 ============================================ */
  /**
   * 产品规格新增
   * @param {FlowAliasGoodsSpec} item
   * @returns {ResponseData}
   */
  addAliasGoodsSpec(item: FlowAliasGoodsSpec): Observable<ResponseData> {
    return this._http.post('/alias/spec/add', item);
  }

  /**
   * 产品规格编辑
   * @param {number} id
   * @param {FlowAliasGoodsSpec} item
   * @returns {ResponseData}
   */
  editAliasGoodsSpec(
    id: number,
    item: FlowAliasGoodsSpec,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/spec/edit/${id}`, item);
  }

  /**
   * 产品规格详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewAliasGoodsSpec(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/spec/get/${id}`).pipe(
      map(m => {
        m.data.company = {
          id: m.data.delivery_company_id,
          name: m.data.company_name,
          uf_code: m.data.company && m.data.company.uf_code,
        };
        return m;
      }),
    );
  }

  /**
   * 产品规格状态变更
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  aliasGoodsSpecChangeStatus(ids: number[], status: number) {
    return this._http.post('/alias/spec/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
   * 产品规格删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  aliasGoodsSpecDelete(ids: number[]) {
    return this._http.post('/alias/spec/delete', { ids: ids });
  }

  /** ================================================== 智能终端 ============================================ */
  /**
   * 终端新增
   * @param {FlowAliasTerminal} item
   * @returns {ResponseData}
   */
  addAliasTerminal(item: FlowAliasTerminal): Observable<ResponseData> {
    return this._http.post('/alias/terminal/add', item);
  }

  /**
   * 终端编辑
   * @param {number} id
   * @param {FlowAliasTerminal} item
   * @returns {ResponseData}
   */
  editAliasTerminal(
    id: number,
    item: FlowAliasTerminal,
  ): Observable<ResponseData> {
    return this._http.post(`/alias/terminal/edit/${id}`, item);
  }

  /**
   * 终端详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewAliasTerminal(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/terminal/get/${id}`).pipe(
      map(m => {
        m.data.company = {
          id: m.data.delivery_company_id,
          name: m.data.company_name,
          uf_code: m.data.company && m.data.company.uf_code,
        };
        return m;
      }),
    );
  }

  /**
   * 终端状态变更
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  aliasTerminalChangeStatus(ids: number[], status: number) {
    return this._http.post('/alias/terminal/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
   * 终端删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  aliasTerminalDelete(ids: number[]) {
    return this._http.post('/alias/terminal/delete', { ids: ids });
  }

  /** ================================================== 计量单位 ============================================ */
  /**
   * 计量单位新增
   * @param {FlowCalculateUnit} item
   * @returns {ResponseData}
   */
  addAliasUnit(item: FlowCalculateUnit): Observable<ResponseData> {
    return this._http.post('/alias/unit/add', item);
  }

  /**
   * 计量单位编辑
   * @param {number} id
   * @param {FlowCalculateUnit} item
   * @returns {ResponseData}
   */
  editAliasUnit(id: number, item: FlowCalculateUnit): Observable<ResponseData> {
    return this._http.post(`/alias/unit/edit/${id}`, item);
  }

  /**
   * 计量单位详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewAliasUnit(id: number): Observable<ResponseData> {
    return this._http.get(`/alias/unit/get/${id}`).pipe(
      map(m => {
        m.data.company = {
          id: m.data.delivery_company_id,
          name: m.data.company_name,
          uf_code: m.data.company && m.data.company.uf_code,
        };
        return m;
      }),
    );
  }

  /**
   * 计量单位状态变更
   * @param {number[]} ids
   * @param {number} status
   * @returns {ResponseData}
   */
  aliasUnitChangeStatus(ids: number[], status: number) {
    return this._http.post('/alias/unit/changeStatus', {
      ids: ids,
      status: status,
    });
  }

  /**
   * 计量单位删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  aliasUnitDelete(ids: number[]) {
    return this._http.post('/alias/unit/delete', { ids: ids });
  }

  /** ================================================== 流向导入 ============================================ */
  /**
   * 流向导入
   * @param {FormData} params
   * @returns {ResponseData}
   */
  flowRecordImport(params: FormData): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/import', params);
  }

  /** ================================================== 流向清洗 ============================================ */
  /**
   * 流向清洗
   * @param {FormData} params
   * @returns {ResponseData}
   */
  flowsCleanData(params?: any): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/cleanData', params);
  }

  /**
   * 获取流向清洗状态
   * @param {FormData} params
   * @returns {ResponseData}
   */
  updateCleanDataStatus(params?: any): Observable<ResponseData> {
    return this._http.get('/alias/flow_record/getCleanStatus', params);
  }

  /**
   * 获取重复流向
   * @returns {ResponseData}
   */
  getRepeatFlow(): Observable<ResponseData> {
    return this._http.get('/alias/flow_record/checkRepeat');
  }

  /**
   * 数据更正
   * @param {number} id
   * @param {flowRecordUpdateForm} data
   * @returns {ResponseData}
   */
  updateFlowRecord(id: number, data: flowRecordUpdateForm): Observable<ResponseData> {
    return this._http.post(`/alias/flow_record/update/${id}`, data);
  }
  /** ================================================== 流向确认 ============================================ */
  /**
   * 删除流向记录
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteFlowRecord(ids: number[]): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/deleteFlowRecord', { ids: ids });
  }

  /**
   * 流向确认
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  flowConfirm(ids: number[]) {
    return this._http.post('/alias/flow_record/confirm', { ids: ids });
  }

  /**
   * 调整发货单
   * @param {number} ids
   * @param {number[]} fhd_ids
   * @returns {ResponseData}
   */
  changeFhdId(id: number, fhd_ids: number[]): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/changeFhdId', {
      id: id,
      fhd_ids: fhd_ids,
    });
  }

  /**
   * 批量核实流向（前置）统计
   * @param {number[]} ids
   * @returns {ResponseListData}
   */
  batchVerifyStatistics(ids: number[]): Observable<ResponseListData> {
    return this._http.get('/alias/flow_record/countVerifyOfBatch', {
      'ids[]': ids,
    });
  }

  /**
   * 按条件全部核实（前置）统计
   * @param {any} params
   * @returns {ResponseListData}
   */
  queryAllVerifyStatistics(params: any): Observable<ResponseListData> {
    return this._http.get('/alias/flow_record/countVerifyOfQuery', params);
  }

  /**
   * 批量核实流向
   * @param {verifyOfBatchForm} data
   * @returns {ResponseData}
   */
  verifyOfBatch(data: verifyOfBatchForm): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/verifyOfBatch', data);
  }

  /**
   * 按条件全部核实（前置）统计
   * @param {verifyOfBatchForm} data
   * @returns {ResponseData}
   */
  queryVerify(data: verifyOfBatchForm): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/verifyOfQuery', data);
  }

  /**
   * 批量取消核实流向
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  cancelVerifyOfBatch(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_flow_month/batch-cancel', { ids: ids });
  }

  /**
   * 按条件全部取消核实
   * @param {verifyOfBatchForm} data
   * @returns {ResponseData}
   */
  queryCancelVerify(data: verifyOfBatchForm): Observable<ResponseData> {
    return this._http.post('/comp_flow_month/cancel-by-condition', data);
  }


  /**
   * 批量转入月流向
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  transferToMonthFlow(ids: number[]): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/transferToMonthFlow', { ids: ids });
  }

  /** ================================================== 商业直连管理 ============================================ */
  /**
   * 新增
   * @param {any} data
   * @returns {ResponseData}
   */
  addCompManage(data: any): Observable<ResponseData> {
    return this._http.post('/comp_manage/add', data);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {any} data
   * @returns {ResponseData}
   */
  editCompManage(id: number, data: any): Observable<ResponseData> {
    return this._http.post(`/comp_manage/edit/${id}`, data);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteCompMange(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_manage/delete', { ids: ids });
  }

  /**
   * 获取详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewCompMange(id: number): Observable<ResponseData> {
    return this._http.get(`/comp_manage/get/${id}`).pipe(
      map(m => {
        m.data.company = {
          id: m.data.delivery_company_id,
          name: m.data.delivery_company_name,
        };

        m.data.user = {
          id: m.data.person_id,
          name: m.data.person_name,
        };
        return m;
      }),
    );
  }

  /** ================================================== 销售流向 ============================================ */
  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteVerify(ids: number[]): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/verify/delete', { ids: ids });
  }

  /** ================================================== 原始流向 ============================================ */
  /**

  /**
   * 批量核实流向（前置）统计
   * @param {number[]} ids
   * @returns {ResponseListData}
   */
  salesBatchVerifyStatistics(ids: number[]): Observable<ResponseListData> {
    return this._http.get('/comp_flow_month/count-by-batch', {
      'ids[]': ids,
    });
  }

  /**
   * 按条件全部核实（前置）统计
   * @param {any} params
   * @returns {ResponseListData}
   */
  salesQueryAllVerifyStatistics(params: any): Observable<ResponseListData> {
    return this._http.get('/comp_flow_month/count-by-condition', params);
  }

  /**
   * 批量核实流向
   * @param {batchVerifyForm} data
   * @returns {ResponseData}
   */
  salesVerifyOfBatch(data: batchVerifyForm): Observable<ResponseData> {
    return this._http.post('/comp_flow_month/batch-verify', data);
  }

  /**
   * 按条件全部核实
   * @param {batchVerifyForm} data
   * @returns {ResponseData}
   */
  salesQueryVerify(data: batchVerifyForm): Observable<ResponseData> {
    return this._http.post('/comp_flow_month/verify-by-condition', data);
  }

  /** ================================================== 进销存台账 ============================================ */

  /**
   * 查看进销存台账
   * @param {number} id
   * @returns {ResponseData}
   */
  viewDeliveryCompanyPsi(id: number): Observable<ResponseData> {
    return this._http.get(`/delivery_company_psi/get/${id}`);
  }

  /**
   * 编辑进销存台账
   * @param {number} id
   * @param {accountBookForm} data
   * @returns {ResponseData}
   */
  editDeliveryCompanyPsi(
    id: number,
    data: accountBookForm,
  ): Observable<ResponseData> {
    return this._http.post(`/delivery_company_psi/edit/${id}`, data);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteDeliveryCompanyPsi(ids: number[]): Observable<ResponseData> {
    return this._http.post('/delivery_company_psi/delete', { ids: ids });
  }

  /**
   * 重新计算商业进销存
   * @param {any} params
   * @returns {ResponseListData}
   */
  batchCalculate(params: recountForm): Observable<ResponseData> {
    return this._http.get('/delivery_company_psi/batchCalculate', params);
  }

  /**
   * 获取商业进销存计算状态
   * @param {string} calc_key
   * @returns {ResponseData}
   */
  getBatchCalculateStatus(calc_key: string): Observable<ResponseData> {
    return this._http.get(`/delivery_company_psi/get_calc_status?calc_key=${calc_key}`);
  }
  /**
   * 删除缓存key
   * @param {string} calc_key
   * @returns {ResponseData}
   */
  deleteCalcCacheKey(calc_key: string): Observable<ResponseData> {
    return this._http.post(`/delivery_company_psi/delete_calc_cache_key`, { calc_key: calc_key });
  }

  /** ================================================== 其他出入库登记 ============================================ */
  /**
   * 新增
   * @param {warehousingRegistrationForm} data
   * @returns {ResponseData}
   */
  addCompOtherInventory(
    data: warehousingRegistrationForm,
  ): Observable<ResponseData> {
    return this._http.post('/comp_other_inventory/add', data);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {warehousingRegistrationForm} data
   * @returns {ResponseData}
   */
  editCompOtherInventory(
    id: number,
    data: warehousingRegistrationForm,
  ): Observable<ResponseData> {
    return this._http.post(`/comp_other_inventory/edit/${id}`, data);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  viewCompOtherInventory(id: number): Observable<ResponseData> {
    return this._http.get(`/comp_other_inventory/get/${id}`);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteCompOtherInventory(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_other_inventory/delete', { ids: ids });
  }

  /**
   * AI识图
   * @param {FormData} params
   * @returns {Blob}
   */
  aiAnalysis(params: FormData): Observable<Blob> {
    return this._http.post(
      environment.AI_SERVER_URL + '/oa-process/crmImage/convert',
      params,
      {},
      {
        responseType: 'blob',
      },
    );
  }
  /**
   * 删除商业购进
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteCompPurchase(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_purchase/delete', { ids: ids });
  }

  /**
   * 删除原始流向购进月
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteCompPurchaseMonth(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_purchase_month/delete', { ids: ids });
  }
  /**
   * 删除原始流向销售月
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteCompSaleMonth(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_flow_month/delete', { ids: ids });
  }
  /**
   * 删除原始流向库存月
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteCompStockMonth(ids: number[]): Observable<ResponseData> {
    return this._http.post('/comp_inventory_month/delete', { ids: ids });
  }
}
