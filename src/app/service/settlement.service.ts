import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import {
  SettleMentApplyFrom,
  SettlementApplyDtlAddForm,
  SettlementPayeeForm,
  SettlementDrugFlowAdd,
  RestLogForm,
  SettlementTicketDiscountForm
} from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class SettlementApplyService {
  private URL: string = '/settlement/list';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * 获取列表数据
   * @param {object} params
   * @returns {ResponseListData}
   */
  getListData(params: object): Observable<ResponseListData> {
    return this._http.get(this.URL, params);
  }

  /**
   * 添加数据
   * @param {SettleMentApplyFrom} item
   * @returns {ResponseData}
   */
  add(item: SettleMentApplyFrom): Observable<ResponseData> {
    return this._http.post('/settlement/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {SettleMentApplyFrom} item
   * @returns {ResponseData}
   */
  edit(id: number, item: SettleMentApplyFrom): Observable<ResponseData> {
    return this._http.post(`/settlement/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/settlement/get/${id}`);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/delete', { ids: ids });
  }
  /**
   * 复制结算单
   * @param {number} id
   */
  copySettlement(id: number): Observable<ResponseData> {
    return this._http.post('/settlement/copy', { id: id });
  }

  /**
   * 分配金额
   * @param {number[]} ids 主单ID
   * @returns {ResponseData}
   */
  allocate(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/allocate', { ids: ids });
  }

  /**
   * 尾款余额查看
   * @param {number} id 推广人ID
   * @returns {ResponseData}
   */
  queryRestBalance(params: any): Observable<ResponseData> {
    return this._http.get('/settlement/rest/get', params);
  }

  /**=============================================== 细单 =============================================*/
  /**
   * 结算细单列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getDtlList(params: any): Observable<ResponseListData> {
    return this._http.get('/settlement/dtl/list', params);
  }

  /**
   * 查看细单
   * @param {number} id
   * @returns {ResponseData}
   */
  dtlView(id: number): Observable<ResponseData> {
    return this._http.get(`/settlement/dtl/get/${id}`);
  }

  /**
   * 新增细单
   * @param {SettlementApplyDtlAddForm} item
   * @returns {ResponseData}
   */
  dtlAdd(item: SettlementApplyDtlAddForm): Observable<ResponseData> {
    return this._http.post('/settlement/dtl/add', item);
  }

  /**
   * 编辑细单
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  dtlEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/settlement/dtl/edit/${id}`, item);
  }

  /**
   * 删除细单
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  dtlRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/dtl/delete', { ids: ids });
  }

  /**
   * 自动关联流向
   * @param {number} settlement_id 主单ID
   * @param {number[]} dtl_ids 细单ID
   * @returns {ResponseData}
   */
  autoBindDrugFlow(settlement_id: number, dtl_ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/auto_bind_drug_flow', { settlement_id: settlement_id, dtl_ids: dtl_ids });
  }

  /**
   * 批量关联备案
   * @param {number[]} ids 细单ID
   * @returns {ResponseData}
   */
  relevanceRecord(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/dtl/auto_set_sale_record', { ids: ids });
  }

  /**
   * 批量关联协议
   * @param {number[]} ids 细单ID
   * @returns {ResponseData}
   */
  relevanceAgreement(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/dtl/auto_set_agreement', { ids: ids });
  }

  /**
   * 合并汇总
   * @param {any} params
   * @returns {ResponseListData}
   */
  mergeAdd(item: any): Observable<ResponseData> {
    return this._http.post('/settlement/merge/add', item);
  }

  /** ============================================== 付款汇总 ============================================== */

  /**
   * 付款汇总查询
   * @param {any} params
   * @returns {ResponseListData}
   */
  getPayMergeList(params: any): Observable<ResponseListData> {
    return this._http.get('/settlement/merge/list', params);
  }
  /**
   * 取消付款
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  mergeUnpay(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/merge/unpay', { ids: ids });
  }

  /**
   * 付款
   * @param {ids: number[], pay_at: string} item
   * @returns {ResponseData}
   */
  mergePay(item: { ids: number[], pay_at: string }): Observable<ResponseData> {
    return this._http.post('/settlement/merge/pay', item);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  payMergeView(id: number): Observable<ResponseData> {
    return this._http.get(`/settlement/merge/get/${id}`);
  }

  /**
   * 新增
   * @param {number[]} ids
   * @return {ResponseData}
   */
  payMergeAdd(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/merge/add', { ids: ids });
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  payMergeRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/merge/delete', { ids: ids });
  }

  /** ============================================== 付款明细 ============================================== */
  /**
   * 获取列表数据
   * @param {any} params
   * @returns {ResponseListData}
   */
  getPayeeList(params?: any): Observable<ResponseListData> {
    return this._http.get('/settlement/payee/list', params);
  }

  /**
   * 获取结算列表数据
   * @param {any} params
   * @returns {ResponseListData}
   */
  getSettlementPayeeList(params?: any): Observable<ResponseListData> {
    return this._http.get('/settlement/payee/dtl_list', params);
  }

  /**
   * 批量修改排款日期
   * @param {ids: number[], pk_at: string} item ids明细列表ID; pk_at 排款日期
   * @returns {ResponseData}
   */
  payeeEditPk(item: { ids: number, pk_at: string, bill_office: string }): Observable<ResponseData> {
    return this._http.post('/settlement/payee/edit_pk', item);
  }

  /**
   * 批量修改OA流水单号
   * @param {ids: number[], oa_no: string} item ids明细列表ID; oa_no OA单号
   * @returns {ResponseData}
   */
  payeeEditOa(item: { ids: number, oa_no: string }): Observable<ResponseData> {
    return this._http.post('/settlement/payee/edit_oa', item);
  }

  /**
   * 新增
   * @param {SettlementPayeeForm} item
   * @returns {ResponseData}
   */
  payeeAdd(item: SettlementPayeeForm): Observable<ResponseData> {
    return this._http.post('/settlement/payee/add', item);
  }

  /**
   * 编辑
   * @param {nummber} id
   * @param {SettlementPayeeForm} item
   * @returns {ResponseData}
   */
  payeeEdit(id: number, item: SettlementPayeeForm): Observable<ResponseData> {
    return this._http.post(`/settlement/payee/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  payeeRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/payee/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  payeeView(id: number): Observable<ResponseData> {
    return this._http.get(`/settlement/payee/get/${id}`);
  }

  /**
   * JS查看
   * @param {number} id
   * @returns {ResponseData}
   */
  payeeSettlementView(id: number): Observable<ResponseData> {
    return this._http.get(`/settlement/payee/dtl_get/${id}`);
  }

  /**
   * 获取付款金额
   * @param {number} 收款明细ID
   * @returns {ResponseData}
   */
  payeeGetFkMoney(id: number): Observable<ResponseData> {
    return this._http.get(`/settlement/payee/get_fk_money/${id}`);
  }

  /** ============================================== 结算流向 ============================================== */
  /**
   * 查询结算流向列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getDrugFlowListData(params: any): Observable<ResponseListData> {
    return this._http.get('/settlement/drug_flow/list', params);
  }

  /**
   * 新增
   * @param {SettlementDrugFlowAdd} item
   * @returns {ResponseData}
   */
  drugFlowAdd(item: SettlementDrugFlowAdd): Observable<ResponseData> {
    return this._http.post('/settlement/drug_flow/add', item);
  }


  /**
   * 结算流向修改
   * @param {id} number 编辑行ID
   * @param {any} item 请求数据
   * @returns {ResponseData}
   */
  drugFlowEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/settlement/drug_flow/edit/${id}`, item);
  }

  /**
   * 结算流向删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  drugFlowRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/settlement/drug_flow/delete', { ids: ids });
  }

  /**
   * 销售申请关联票折
   * @param {number} id
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  bindTicketDiscount(id: number, ids: number[]): Observable<ResponseData> {
    return this.http.post(`/settlement/bind_ticket_discount/${id}`, ids);
  }

  /** ====================================================== 尾款记录 ======================================================== */
  /**
   * 新增
   * @param {RestLogForm} item
   * @returns {ResponseData}
   */
  restLogAdd(item: RestLogForm): Observable<ResponseData> {
    return this.http.post('/settlement/rest_log/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {RestLogForm} item
   * @returns {ResponseData}
   */
  restLogEdit(id: number, item: RestLogForm): Observable<ResponseData> {
    return this.http.post(`/settlement/rest_log/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  restLogRemove(ids: number[]): Observable<ResponseData> {
    return this.http.post(`/settlement/rest_log/delete`, { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  restLogView(id: number): Observable<ResponseData> {
    return this.http.get(`/settlement/rest_log/get/${id}`).pipe(
      map(m => {
        m.data['customer'] = {
          id: m.data.customer_id,
          name: m.data.customer_name,
        };
        m.data['creator'] = {
          id: m.data.creator_id,
          name: m.data.creator_name,
        };
        m.data['promoter'] = {
          id: m.data.promoter_id,
          name: m.data.promoter_name,
        };
        return m;
      }),
    );
  }


  /** ====================================================== 结算台账 ======================================================== */
  /**
   * 流向关联协议
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  associateAgreement(ids: number[]): Observable<ResponseData> {
    return this.http.post(`/drug_flow/formal/relation_agreement`, { ids: ids });
  }

  /**
   * 根据流向生成结算单
   * @param {any} item
   * @returns {ResponseData}
   */
  generateSettlementByFlow(item: any): Observable<ResponseData> {
    return this.http.post(`/settlement/dtl/add_by_drug_flow_formal`, item);
  }

  /**
   * 生成结算流程码
   * @returns {ResponseData}
   */
  generateSettlementCode(): Observable<ResponseData> {
    return this.http.get(`/settlement/generate_code`);
  }

  /**
   * 更新结算细单（根据流程码）
   * @param {any} item
   * @returns {ResponseData}
   */
  updateSettlementDtlByCode(item: any): Observable<ResponseData> {
    return this.http.post(`/settlement/dtl/edit_by_code`, item);
  }

  /**
   * 获取收款人（根据结算流程码）
   * @param {string} code
   * @returns {ResponseData}
   */
  getPayeeByCode(code: string): Observable<ResponseData> {
    return this.http.get(`/sale_record/payee/list_by_code?code=${code}`);
  }

  /**
   * 新增结算收款人
   * @param {SettlementPayeeForm} item
   * @returns {ResponseData}
   */
  addSettlementPayee(item: SettlementPayeeForm): Observable<ResponseData> {
    return this.http.post(`/settlement/payee/add_by_code`, item);
  }

  /**
   * 删除结算收款人
   * @param {any} item
   * @returns {ResponseData}
   */
  removeSettlementPayee(item: any): Observable<ResponseData> {
    return this.http.post(`/settlement/payee/delete_by_code`, item);
  }

  /**
   * 生成结算单（根据流程码）
   * @param {any} item
   * @returns {ResponseData}
   */
  generateSettlement(item: any): Observable<ResponseData> {
    return this.http.post(`/settlement/generate`, item);
  }


  /**
 * 获取（结算单）二次议价抵扣
 * @param {object} params
 * @returns {ResponseListData}
 */
  getSettlementDtlBargainList(params?: object): Observable<ResponseListData> {
    return this._http.get('/ticket_discount/ledger/dtl/list?type=1&ps=1000', params);
  }
  /**
* 获取（结算单）库存补差抵扣
* @param {object} params
* @returns {ResponseListData}
*/
  getSettlementDtlCompensationList(params?: object): Observable<ResponseListData> {
    return this._http.get('/ticket_discount/ledger/dtl/list?type=2&ps=1000', params);
  }

  /**
   * 关联抵扣票折
   * @param {SettlementTicketDiscountForm} item
   * @returns {ResponseData}
   */
  addSettlementTicketDiscount(item: SettlementTicketDiscountForm): Observable<ResponseData> {
    return this._http.post('/settlement/ticket_discount_ledger_dtl/add', item);
  }
}

