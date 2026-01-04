import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import {
  SalereqForm,
  SalereqDtlForm,
  FhdScoreForm,
  EditFlowStateForm,
  UfSyncFhdForm,
  saleDtlAddBatchForm,
  editBatchQuantityForm,
  calculateBatchSuggestForm,
  stockAllocationForm,
  changeStockAllocationForm,
  stockAllocationDtlForm,
  agreementLoanSaleRequestForm,
  ConferencesMaterialForm,
  JsTypeForm,
  DtlBatchsForm,
  bindSaleDiscountForm,
  addDtlHistoryBatchsForm,
  deliveryCompanyAddressForm,
  editWarehouseAddressForm
} from '../interface/from.interface';
import {
  DtlHistoryParams,
  OneAutoHXParams,
  AgreementForSaleRequestParams,
} from '../interface/params.interface';

@Injectable({
  providedIn: 'root',
})
export class SalereqService {
  private URL: string = '/sale_request/list';
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ===================================  销售申请  ==================================== */
  /**
   * 获取列表数据
   * @param {object} params
   * @returns {ResponseListData}
   */
  getListData(params?: object): Observable<ResponseListData> {
    return this.http.get(this.URL, params);
  }

  /**
   * 新增
   * @param {SalereqForm} item
   * @returns {ResponseData}
   */
  add(item: SalereqForm): Observable<ResponseData> {
    return this._http.post('/sale_request/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {SalereqForm} item
   * @returns {ResponseData}
   */
  edit(id: number, item: SalereqForm): Observable<ResponseData> {
    return this._http.post(`/sale_request/edit/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   * @param {Function} fun 可选
   */
  view(id: number, fun?: Function): Observable<ResponseData> {
    return this._http.get(`/sale_request/get/${id}`).pipe(
      map(m => {
        m.data = Object.assign(m.data, {
          sys_company_id: parseInt(m.data['sys_company_id']),
        });
        return typeof fun === 'function' ? fun(m) : m;
      }),
    );
  }

  /**
   * 复制销售申请单
   * @param {number} id
   */
  copySalereq(id: number): Observable<ResponseData> {
    return this._http.post('/sale_request/copy', { id: id });
  }

  /**
   * 同步发货单
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
  syncFhd(id: number): Observable<ResponseData> {
    return this._http.post('/sale_request/sync_fhd', { id: id });
  }

  /**
   * 生成退货单
   * @param {number} id
   * @param {number} needToShip
   * @param {number} need_to_exchange
   */
  backSalereq(
    id: number,
    needToShip: number,
    need_to_exchange: number,
    exchange_user_id: number,
  ): Observable<ResponseData> {
    return this._http.post('/sale_request/back', {
      id: id,
      need_to_ship: needToShip,
      need_to_exchange: need_to_exchange,
      exchange_user_id: exchange_user_id
    });
  }

  /**
   * 删除ERP发货单后退单
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
  returnSaleRequest(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_request/return_sale_request/${id}`);
  }

  /**
   * 借支台账余额（通过销售单获取
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
  getQuota(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/quota-book/get-quota-by-sale-request/${id}`);
  }

  /**
   * 现款现货货款列表
   * @param {number} id 主单ID
   * @returns {ResponseData}
   */
  getHkhxList(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_request/hkhx/list?sale_request_id=${id}`);
  }
  /**
   * 现货现款修改
   * @param {number} id 主单ID
   * @param {any} amount
   */
  editHkhx(id: number, amount: any): Observable<ResponseData> {
    return this._http.post(`/sale_request/hkhx/edit/${id}`, amount);
  }
  /**
   * 单个自动核销
   * @param {OneAutoHXParams} params
   */
  oneAutoHX(params: OneAutoHXParams): Observable<ResponseData> {
    return this._http.post('/hkhx/auto_hx_item_of_sale_request', params);
  }

  /**
   * 核销款项
   * @param {number} id
   */
  queryPaymentItem(id: number): Observable<ResponseData> {
    return this._http.get(`/hkhx/hx_payment_select/${id}`);
  }
  /**
   * 删除数据
   * @param {number[]} ids
   */
  removePaymentItem(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/hkhx/delete', { ids: ids });
  }
  /**
   * 查询配送公司发货单（ncc版本）
   * @param {object}
   */
  getDeliveryCompany(params?: object): Observable<ResponseListData> {
    return this._http.get('/uf/sync/fhd/list_by_delivery_company', params);
  }
  /**
   * 销售申请单校验手机号是否一致
   * @param {object} params
   * @returns {ResponseData}
   */
  phoneNumberVerity(params: object): Observable<ResponseData> {
    return this._http.get('/sale_request/phone-number-verity', params);
  }

  /**
   * 生成应急补发
   * @param {number} id 申请单ID
   * @returns {ResponseData}
   */
  generateReplenish(id: number): Observable<ResponseData> {
    return this._http.post('/sale_request/replenish', { id: id });
  }

  /**
   * 生成换货单
   * @param {number} id 申请单ID
   * @param {number} needToShip 是否需要退货
   * @returns {ResponseData}
   */
  generateExchange(id: number, needToShip: number): Observable<ResponseData> {
    return this._http.post('/sale_request/exchange', {
      id: id,
      need_to_ship: needToShip,
    });
  }

  /**
   * 获取溯源码列表
   * @param {number} id 销售申请细单id
   * @returns {ResponseData}
   */
  getDrugCodeList(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_request/dtl/drug-code-list/${id}?pi=1&ps=9999`);
  }
  /**
   * 标记已处理
   * @param {number} ids 销售申请退货单id
   * @returns {ResponseData}
   */
  markProcessed(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sale_request/return/mark_processed`, { ids: ids });
  }

  /**
 * 生成退货单
 * @param {number} id
 * @param {number} needToShip
 * @param {number} need_to_exchange
 */
  backReturn(
    id: number,
    needToShip: number,
    need_to_exchange: number,
    exchange_user_id: number,
  ): Observable<ResponseData> {
    return this._http.post(`/sale_request/return/back/${id}`, {
      need_to_ship: needToShip,
      need_to_exchange: need_to_exchange,
      exchange_user_id: exchange_user_id
    });
  }

  /**
   * 获取销售申请单待退货数量
   * @returns {ResponseData}
   */
  getSaleRequestReturnCount(): Observable<ResponseData> {
    return this._http.get('/sale_request/return/list')
  }

  /**
   * 获取发货物流列表
   * @param {number} id 区域ID
   * @returns {ResponseData}
   */
  getExpressCompanyList(id: number): Observable<ResponseData> {
    return this._http.get(`/express/label/initial-by-district/${id}`);
  }
  /**
   * 修改商业入库地址
   * @param {editWarehouseAddressForm} params
   * @returns {ResponseData}
   */
  editWarehouseAddress(params: editWarehouseAddressForm): Observable<ResponseData> {
    return this._http.post('/sale_request/edit_warehouse_address', params);
  }

  /** ===================================  销售申请细单  ==================================== */
  /**
   * 获取列表数据
   * @param {object}
   */
  getDtlData(params?: object): Observable<ResponseListData> {
    return this._http.get('/sale_request/dtl/list', params);
  }

  /**
   * 记录详单打印记录
   * @param {object} params
   * @returns {ResponseListData}
   */
  getDtlPrintList(params: object): Observable<ResponseListData> {
    return this._http.get('/sale_request/dtl/print_list', params);
  }

  /**
   * 创建打印记录
   * @param {type: number, model_id: number} item
   * @returns {ResponseData}
   */
  createPrintLog(item: {
    type: number;
    model_id: number;
  }): Observable<ResponseData> {
    return this._http.post('/print_log/add', item);
  }

  /**
   * 新增
   * @param {SalereqDtlForm} item
   */
  addDtl(item: SalereqDtlForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/add', item);
  }

  /**
 * 获取可选js类型
 * @param {JsTypeForm} item
 */
  getJsType(item: JsTypeForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/get-js-type', item);
  }

  /**
   * 批量新增
   * @param {SalereqDtlForm} item
   */
  batchAddDtl(item: SalereqDtlForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/add_some', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {SalereqDtlForm} item
   */
  editDtl(id: number, item: SalereqDtlForm): Observable<ResponseData> {
    return this._http.post(`/sale_request/dtl/edit/${id}`, item);
  }

  /**
   * js类型
   * @param {number} id
   * @param {SalereqDtlForm} item
   */
  editDtlJs(id: number, item: SalereqDtlForm): Observable<ResponseData> {
    return this._http.post(`/sale_request/dtl/edit_js_type/${id}`, item);
  }

  /**
   * 修改细单批号小号
   * @param {number} id
   * @param {string} value 批号小号
   * @returns {ResponseData}
   */
  editDtlPackage(id: number, value: string): Observable<ResponseData> {
    return this._http.post(`/sale_request/dtl/edit_package/${id}`, {
      package: value,
    });
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  removeDtl(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   */
  viewDtl(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_request/dtl/get/${id}`).pipe(
      map((m: ResponseData) => {
        m.data['from'] = {
          price: m.data.price,
          id: m.data.price && m.data.price.id,
          goods: m.data.goods,
          unit_price: m.data.unit_price,
          quantity: m.data.quantity,
          memo: m.data.memo,
        };

        if (m.data.agreement_dtl && m.data.agreement_dtl.agreement) {
          m.data.agreement_dtl.agreement.name = `${m.data.agreement_dtl.agreement.type_name
            } ${m.data.agreement_dtl.agreement.agno || ''}`;
        }

        m.data.money = m.data.use_bond;
        return m;
      }),
    );
  }

  /**
   * 修改销售申请流程和发货状态
   * @param {EditFlowStateForm} item
   * @returns {ResponseData}
   */
  editFlowState(item: EditFlowStateForm): Observable<ResponseData> {
    return this._http.post('/sale_request/edit_flow_state', item);
  }

  /**
   * 货品现存量统计
   * @param {object} params
   * @returns {ResponseData}
   */
  getStockCount(params: object): Observable<ResponseData> {
    return this._http.get('/uf/wh-stock-count', params);
  }

  /**
   * 关联备案
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  bindSalerecord(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/relate-sale-record', {
      ids: ids,
    });
  }

  /**
   * 关联协议
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  bindSaleagreement(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/relate-agreement', { ids: ids });
  }

  /**
   * 通过细单获取批号
   * @param {DtlBatchsForm} params
   * @returns {ResponseListData}
   */
  getDtlBatchs(params: DtlBatchsForm): Observable<ResponseListData> {
    return this._http.get('/sale_request/dtl/batch/index', params);
  }

  /**
   * 销售申请细单批量增加批号
   * @param {saleDtlAddBatchForm} item
   * @returns {ResponseData}
   */
  addDtlBatchs(item: saleDtlAddBatchForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/batch/add-batches', item);
  }

  /**
 * 批量新增物料信息
 * @param {ConferencesMaterialForm} item
 * @returns {ResponseData}
 */
  addConferencesMaterialBatchs(item: ConferencesMaterialForm): Observable<ResponseData> {
    return this._http.post('/sales_behavior/conferences_pc/batch_add_conferences_material', item);
  }

  /**
   * 销售申请细单删除批号
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeDtlBatch(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/batch/delete-batches', {
      ids: ids,
    });
  }

  /**
   * 批号批量恢复
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  restoreDtlBatch(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/batch/restore-batches', {
      ids: ids,
    });
  }

  /**
   * 批号数量修改
   * @param {editBatchQuantityForm} item
   * @returns {ResponseData}
   */
  editBatchQuantity(item: editBatchQuantityForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/batch/edit-quantity', item);
  }

  /**
   * 批量导入监管码
   * @param {any} params
   */
  addDrugCode(params: any): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/drug-code-import', params);
  }

  /**
 * 计算建议批号
 * @param {calculateBatchSuggestForm} item
 * @returns {ResponseData}
 */
  calculateBatchSuggest(item: calculateBatchSuggestForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/batch-suggest/calculate', item);
  }

  /**
* 应用建议批号
* @param {calculateBatchSuggestForm} item
* @returns {ResponseData}
*/
  applyBatchSuggest(item: calculateBatchSuggestForm): Observable<ResponseData> {
    return this._http.post('/sale_request/dtl/batch-suggest/apply', item);
  }

  /**
   * 查询正式协议
   * @param {AgreementForSaleRequestParams} params
   * @returns {ResponseListData}
   */
  getAgreementForSaleRequest(params: AgreementForSaleRequestParams): Observable<ResponseListData> {
    return this._http.get('/agreement/list-for-sale-request', params);
  }
  /**
   * 查询借支协议
   * @param {AgreementForSaleRequestParams} params
   * @returns {ResponseListData}
   */
  getAgreementLoanForSaleRequest(params: AgreementForSaleRequestParams): Observable<ResponseListData> {
    return this._http.get('/agreement/loan/list_by_sale_request', params);
  }

  /**
   * 批量新增发货记录
   * @param {addDtlHistoryBatchsForm} params
   * @returns {ResponseData}
   */
  addDtlHistoryBatchs(params: addDtlHistoryBatchsForm): Observable<ResponseData> {
    return this._http.post('/alias/flow_record/generateFhds', params);
  }

  /** ===================================== 发货记录 ========================================== */
  /**
   * 查询发货记录
   * @param {DtlHistoryParams} params
   * @returns {ResponseListData}
   */
  getDtlHistory(params: DtlHistoryParams): Observable<ResponseListData> {
    return this._http.get('/sale_request/dtl/history', params);
  }

  /**
   * 查询库存
   * @param {number} id 商品ID
   * @returns {ResponseListData}
   */
  queryInventory(id: number): Observable<ResponseListData> {
    return this._http.get('/uf/wh_stock', { goods_id: id });
  }

  /**
   * 编辑ERP发货单
   * @param {number} id
   * @param {UfSyncFhdForm} item
   * @returns {ResponseData}
   */
  editUfSyncFhd(id: number, item: UfSyncFhdForm): Observable<ResponseData> {
    return this._http.post(`/uf/sync/fhd/edit/${id}`, item);
  }

  /**
   * 发货单关闭记录删除
   * @param {number} ids
   * @returns {ResponseData}
   */
  fhdCloseRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/uf/sync/fhd/close/delete', { ids: ids });
  }

  /**
   * 调整分值
   * @param {number} id 发货单ID
   * @param {FhdScoreForm} item
   * @returns {ResponseData}
   */
  fhdScoreEdit(id: number, item: FhdScoreForm): Observable<ResponseData> {
    return this.http.post(`/uf/sync/fhd/score/${id}`, item);
  }

  /**
   * 分值记录查看
   * @param {number} fhd_id 发货单ID
   * @returns {ResponseData}
   */
  fhdScoreView(fhd_id: number): Observable<ResponseData> {
    return this.http.get('/uf/sync/fhd/score/list', { fhd_id: fhd_id });
  }

  /**
   * 分值记录删除
   * @param {number[]} ids 分值记录ID
   * @returns {ResponseData}
   */
  fhdScoreRemove(ids: number[]): Observable<ResponseData> {
    return this.http.post('/uf/sync/fhd/score/delete', { ids: ids });
  }

  /**
   * 销售申请关联票折
   * @param {number} id
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  bindTicketDiscount(id: number, ids: number[]): Observable<ResponseData> {
    return this.http.post(`/sale_request/bind_ticket_discount/${id}`, ids);
  }

  /**
   * 发货单回款结算合计
   * @returns {ResponseData}
   */
  reportFhdSumData(): Observable<ResponseData> {
    return this._http.get('/report/fhd/sum_data');
  }

  /**
 * 发货单回款结算合计
 * @returns {ResponseData}
 */
  reportCentralizedProcurementFhdSumData(): Observable<ResponseData> {
    return this._http.get('/report/centralized_procurement_fhd/sum_data');
  }

  /**
   * 新增借支协议(暂时保留)
   * @param {SalereqForm} item
   * @returns {ResponseData}
   */
  addProvisiona(item: SalereqForm): Observable<ResponseData> {
    return this._http.post('/agreement/add-provisiona-agreement', item);
  }
  /**
 * 新增借支协议(新增)
 * @param {agreementLoanSaleRequestForm} item
 * @returns {ResponseData}
 */
  addAgreementLoanSaleRequest(item: agreementLoanSaleRequestForm): Observable<ResponseData> {
    return this._http.post('/agreement/loan/add_by_sale_request', item);
  }
  /**
   * 获取收货人地址
   * @param {object} params
   * @returns {ResponseListData}
   */
  getConsigneeData(params?: object): Observable<ResponseListData> {
    return this.http.get('/contact/select', params);
  }

  /**
   * 获取物流信息
   * @param {object} params
   * @returns {ResponseListData}
   */
  getWldTrack(params?: object): Observable<ResponseListData> {
    return this.http.get('/sale_request/wld/info', params);
  }

  /**
   * 根据配送公司id获取配送公司数据
   * @param {number} delivery_company_id 配送公司ID
   * @param {number} status 状态 1:正常 2:禁用
   * @returns {ResponseListData}
   */
  getDeliveryCompanyData(delivery_company_id: number, status: number): Observable<ResponseListData> {
    return this.http.get('/uf/sync/company/address/list', { delivery_company_id: delivery_company_id, status: status });
  }
  /**
   * 根据地址匹配区域
   * @param {string} address 地址
   * @returns {ResponseData}
   */
  getDeliveryCompanyAddressMatchArea(address: string): Observable<ResponseData> {
    return this.http.get('/uf/sync/company/address/match-area', { address: address });
  }

  /** ===================================  包销任务单  ==================================== */

  /**
   * 新增包销任务单
   * @param {stockAllocationForm} item
   * @returns {ResponseData}
   */
  addStockAllocation(item: stockAllocationForm): Observable<ResponseData> {
    return this._http.post('/goods/stock-allocation/add', item);
  }

  /**
   * 包销任务状态变更
   * @param {number} id
   * @param {changeStockAllocationForm} item
   * @returns {ResponseData}
   */
  changeStockAllocation(id: number, item: changeStockAllocationForm): Observable<ResponseData> {
    return this.http.post(`/goods/stock-allocation/change-status/${id}`, item);
  }

  /**
   * 删除包销任务
   * @param {number[]} ids
   */
  removeStockAllocation(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/stock-allocation/delete', { ids: ids });
  }

  /**
   * 包销任务单个查询
   * @param {number} id
   * @returns {ResponseData}
   */
  viewStockAllocation(id: number): Observable<ResponseData> {
    return this.http.get(`/goods/stock-allocation/get/${id}?show_realtime_stock=1`);
  }

  /** ===================================  包销任务细单  ==================================== */
  /**
 * 包销任务细单列表
 * @param {any} params
 * @returns {ResponseListData}
 */
  getStockAllocationDtl(params?: any): Observable<ResponseListData> {
    return this._http.get('/goods/stock-allocation/dtl/list', params);
  }
  /**
* 转换成下拉数据
*/
  deptOptions(): Observable<SFSchemaEnumType[]> {
    return this._http.get('/dept/list?is_independent=1').pipe(
      map(m => {
        return m.data.map(v => ({ label: v.name, value: v.id }));
      })
    );
  }

  /**
   * 包销任务细单新增
   * @param {stockAllocationDtlForm} item
   * @returns {ResponseData}
   */
  addStockAllocationDtl(item: stockAllocationDtlForm): Observable<ResponseData> {
    return this._http.post('/goods/stock-allocation/dtl/add', item);
  }
  /**
   * 包销任务细单编辑
   * @param {number} id
   * @param {stockAllocationDtlForm} item
   * @returns {ResponseData}
   */
  editStockAllocationDtl(id: number, item: stockAllocationDtlForm): Observable<ResponseData> {
    return this.http.post(`/goods/stock-allocation/dtl/edit/${id}`, item);
  }

  /**
   * 包销任务细单单个查询
   * @param {number} id
   * @returns {ResponseData}
   */
  viewStockAllocationDtl(id: number): Observable<ResponseData> {
    return this.http.get(`/goods/stock-allocation/dtl/get/${id}`);
  }

  /**
   * 包销任务细单
   * @param {number[]} ids
   */
  removeStockAllocationDtl(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/stock-allocation/dtl/delete', { ids: ids });
  }


  /**
   * 获取折扣明细关联销售折扣
   * @param {object} params
   * @returns {ResponseListData}
   */
  getSaleDiscountList(params?: object): Observable<ResponseListData> {
    return this._http.get('/discount/sale/list', params);
  }

  /**
   * 获取折扣明细关联医院预留
   * @param {object} params
   * @returns {ResponseListData}
   */
  getHospitalReservationList(params?: object): Observable<ResponseListData> {
    return this._http.get('/ticket_discount/list?ps=999', params);
  }

  /**
   * 退单获取折扣明细关联销售折扣
   * @param {object} params
   * @returns {ResponseListData}
   */
  getRetreatSaleDiscountList(params?: object): Observable<ResponseListData> {
    return this._http.get('/sale_request/discount/sale_discount_list_by_back?ps=999', params);
  }

  /**
   * 退单获取折扣明细关联医院预留
   * @param {object} params
   * @returns {ResponseListData}
   */
  getRetreatHospitalReservationList(params?: object): Observable<ResponseListData> {
    return this._http.get('/sale_request/discount/ticket_discount_list_by_back?ps=999', params);
  }

  /**
   * 获取折扣明细关联医院预留新
   * @param {object} params
   * @returns {ResponseListData}
   */
  getHospitalReservationListNew(params?: object): Observable<ResponseListData> {
    return this._http.get('/ticket_discount/ledger/list?ps=999&have_balance=1', params);
  }

  /**
   * 退单获取折扣明细关联医院预留新
   * @param {object} params
   * @returns {ResponseListData}
   */
  getRetreatHospitalReservationListNew(params?: object): Observable<ResponseListData> {
    return this._http.get('/sale_request/discount/ticket_discount_ledger_list_by_back?ps=999', params);
  }

  /**
   * 关联销售折扣
    * @param {number} id
    * @param {bindSaleDiscountForm} item
    * @returns {ResponseData}
   */
  bindSaleDiscount(id: number, item: bindSaleDiscountForm): Observable<ResponseData> {
    return this.http.post(`/sale_request/relation_sale_discount/${id}`, item);
  }

  /**
   * 删除销售折扣
   * @param {number[]} ids
   */
  removeSaleDiscount(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_request/discount/delete', { ids: ids });
  }


  /**
   * 修改折扣明细
   * @param {number} id
   * @param {number} money
   * @returns {ResponseData}
   */
  editSaleDiscount(id: number, money: number): Observable<ResponseData> {
    return this._http.post(`/sale_request/discount/edit/${id}`, { money: money });
  }

  /**
   * 生成电商订单
   * @param {number[]} id
   * @returns {ResponseData}
   */
  ysbangPlaceOrder(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/ysbang/place-order`, { ids: ids });
  }

  /**
   * 生成快递单
   * @param {number[]} id
   * @returns {ResponseData}
   */
  ysbangPlaceLogistic(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/ysbang/generate-logistics-order`, { ids: ids });
  }

  /**
   * 获取物流轨迹
   * @param {number} id
   * @returns {ResponseData}
   */
  ysbangGetTrackInfo(id: number): Observable<ResponseData> {
    return this._http.get(`/ysbang/get-track-info`, { bill_no: id });
  }

  /**
   * 取消发货
   * @param {number[]} id
   * @returns {ResponseData}
   */
  ysbangCancelOrder(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/ysbang/cancel-order`, { ids: ids });
  }



  /** ===================================  发货地址  ==================================== */
  /**
   * 新增发货地址
   * @param {deliveryCompanyAddressForm} params
   * @returns {ResponseData}
   */
  addDeliveryAddress(params: deliveryCompanyAddressForm): Observable<ResponseData> {
    return this._http.post('/uf/company/address/request/add', params);
  }
  /**
   * 编辑发货地址
   * @param {number} id
   * @param {deliveryCompanyAddressForm} params
   * @returns {ResponseData}
   */
  editDeliveryAddress(id: number, params: deliveryCompanyAddressForm): Observable<ResponseData> {
    return this._http.post(`/uf/company/address/request/update/${id}`, params);
  }

  /**
   * 发货地址单个查询
   * @param {number} id
   * @returns {ResponseData}
   */
  getDeliveryAddress(id: number): Observable<ResponseData> {
    return this._http.get(`/uf/company/address/request/get/${id}`);
  }
  /**
   * 删除发货地址
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeDeliveryAddress(ids: number[]): Observable<ResponseData> {
    return this._http.post('/uf/company/address/request/delete', { ids: ids });
  }
}
