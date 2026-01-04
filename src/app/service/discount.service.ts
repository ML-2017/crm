import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { TicketDiscountForm, TicketDiscountDtlForm, SaleDiscountForm, RechargeSaleDiscountForm, TicketDiscountLedgerForm, RechargeTicketDiscountForm, TicketDiscountDtlRepeatInfoForm } from '../interface/from.interface';
import { TicketDiscountInfoParams, AdjustDeptParams } from '../interface/params.interface';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
@Injectable({
  providedIn: 'root',
})
export class DiscountService {
  private URL: string = '/ticket_discount/list';
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  // 获取票折列表数据
  getListData(): Observable<ResponseListData> {
    return this._http.get(this.URL);
  }

  /**
   * 新增
   * @param {TicketDiscountForm} item 新增数据
   * @returns {ResponseData}
   */
  add(item: TicketDiscountForm): Observable<ResponseData> {
    return this.http.post('/ticket_discount/add', item);
  }

  /**
   * 编辑
   * @param {number} id 行ID
   * @param {TicketDiscountForm} item 编辑数据
   * @returns {ResponseData}
   */
  edit(id: number, item: TicketDiscountForm): Observable<ResponseData> {
    return this.http.post(`/ticket_discount/edit/${id}`, item);
  }

  /**
   * 票折查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/ticket_discount/get/${id}`);
  }

  /**
   * 删除
   * @param {number[]} ids 删除的行ID
   * @returns {ResponseData}
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this.http.post('/ticket_discount/delete', { ids: ids });
  }

  /**
   * 查询票折剩余金额
   * @param {TicketDiscountInfoParams} params
   * @returns {ResponseData}
   */
  ticketDiscountInfo(params: TicketDiscountInfoParams): Observable<ResponseData> {
    return this.http.get('/ticket_discount/info', params);
  }

  /**
   * 票折联动补差
   * @param params
   * @returns {ResponseData}
   */
  ticketDiscountDiffAdd(params: any): Observable<ResponseData> {
    return this.http.post('/ticket_discount/dtl/diff_add', params);
  }

  /** ========================================== 明细 ============================================= */
  /**
   * 获取票折明细列表数据
   * @param {any} params
   */
  getDtlListData(params: any): Observable<ResponseListData> {
    return this._http.get('/ticket_discount/dtl/list', params);
  }

  /**
   * 折扣明细新增
   * @param {TicketDiscountDtlForm} item 新增数据
   * @returns {ResponseData}
   */
  addDtl(item: TicketDiscountDtlForm): Observable<ResponseData> {
    return this.http.post('/ticket_discount/dtl/add', item);
  }

  /**
   * 折扣明细编辑
   * @param {number} id 行ID
   * @param {TicketDiscountDtlForm} item 编辑数据
   * @returns {ResponseData}
   */
  editDtl(id: number, item: TicketDiscountDtlForm): Observable<ResponseData> {
    return this.http.post(`/ticket_discount/dtl/edit/${id}`, item);
  }

  /**
   * 折扣明细备注编辑
   * @param {number} id 行ID
   * @param {RechargeSaleDiscountForm} item 编辑数据
   * @returns {ResponseData}
   */
  editRemarkDtl(id: number, item: RechargeSaleDiscountForm): Observable<ResponseData> {
    return this.http.post(`/discount/sale-dtl/edit/${id}`, item);
  }

  /**
   * 折扣明细删除
   * @param {number[]} ids 删除的行ID
   * @returns {ResponseData}
   */
  removeDtl(ids: number[]): Observable<ResponseData> {
    return this.http.post('/ticket_discount/dtl/delete', { ids: ids });
  }

  /**
   * 票折明细查看
   * @param {number} id
   * @returns {ResponseData}
   */
  viewDtl(id: number): Observable<ResponseData> {
    return this._http.get(`/ticket_discount/dtl/get/${id}`);
  }


  /** ========================================== 销售折扣台账 ============================================= */
  /**
* 折扣台账新增
* @param {SaleDiscountForm} item 新增数据
* @returns {ResponseData}
*/
  addSaleDiscount(item: SaleDiscountForm): Observable<ResponseData> {
    return this.http.post('/discount/sale/add', item);
  }

  /**
   * 折扣台账编辑
   * @param {number} id 行ID
   * @param {SaleDiscountForm} item 编辑数据
   * @returns {ResponseData}
   */
  editSaleDiscount(id: number, item: SaleDiscountForm): Observable<ResponseData> {
    return this.http.post(`/discount/sale/edit/${id}`, item);
  }
  /**
   * 销售折扣台账查看
   * @param {number} id
   */
  viewSaleDiscount(id: number): Observable<ResponseData> {
    return this._http.get(`/discount/sale/${id}`);
  }

  /**
   * 删除
   * @param {number[]} ids 删除的行ID
   * @returns {ResponseData}
   */
  removeSaleDiscount(ids: number[]): Observable<ResponseData> {
    return this.http.post('/discount/sale/delete', { ids: ids });
  }
  /**
   * 获取事业群下部门列表
   * @param {any} params
   * @returns {ResponseData}
   */
  deptOptions(): Observable<SFSchemaEnumType[]> {
    return this._http.get('/dept/list?dept_config_name=discount-dept').pipe(
      map(m => {
        return m.data.map(v => ({ label: v.name, value: v.id }));
      })
    );
  }

  /**
   * 折扣台账充值
   * @param {number} id 行ID
   * @param {RechargeSaleDiscountForm} item 编辑数据
   * @returns {ResponseData}
   */
  rechargeSaleDiscount(id: number, item: RechargeSaleDiscountForm): Observable<ResponseData> {
    return this.http.post(`/discount/sale/recharge/${id}`, item);
  }

  /**
   * 销售折扣确认审核
   * @param {number[]} ids ID
   * @returns {ResponseData}
   */
  confirmSaleDiscount(ids: number[]): Observable<ResponseData> {
    return this.http.post('/discount/sale/review/verify', { ids: ids });
  }

  /**
   * 销售折扣取消审核
   * @param {number[]} ids ID
   * @returns {ResponseData}
   */
  cancelSaleDiscount(ids: number[]): Observable<ResponseData> {
    return this.http.post('/discount/sale/review/cancel', { ids: ids });
  }

  /**
   * 获取销售折扣台账待审批数量
   * @returns {ResponseData}
   */
  getSaleDiscountCount(): Observable<ResponseData> {
    return this._http.get('/discount/sale/review/verify_count');
  }

  /** ========================================== 生成票折(协议/库存) ============================================= */

  /**
   * 根据导入后的数据返回code获取票折列表
   * @param {string} code
   * @returns {ResponseData}
   */
  getTicketDiscountListByCode(code: string): Observable<ResponseListData> {
    return this._http.get(`/ticket_discount/list_by_code?code=${code}`);
  }
  /**
   * 票折导入
   * @param {FormData} params
   * @returns {ResponseData}
   */
  ticketDiscountImport(params: FormData): Observable<ResponseData> {
    return this._http.post(`/ticket_discount/import`, params);
  }
  /**
   * 重新清洗
   * @param {string} code
   * @returns {ResponseData}
   */
  reWash(code: string): Observable<ResponseData> {
    return this.http.post('/ticket_discount/re_wash', { code: code });
  }
  /**
 * 删除
 * @param {any} params 删除参数
 * @returns {ResponseData}
 */
  ticketDiscountRemove(params: any): Observable<ResponseData> {
    return this.http.post('/ticket_discount/delete_by_code', params);
  }

  /**
   * 票折合并
   * @param {string} code 编码
   * @returns {ResponseData}
   */
  ticketDiscountMerge(code: string): Observable<ResponseData> {
    return this.http.post('/ticket_discount/merge', { code: code });
  }

  /**
* 转换成下拉数据
*/
  goodsDeptOptions(): Observable<SFSchemaEnumType[]> {
    return this._http.get('/dept/list?is_independent=1').pipe(
      map(m => {
        return m.data.map(v => ({ label: v.name, value: v.id }));
      })
    );
  }

  /**
   * 调整部门
   * @param {AdjustDeptParams} params
   * @returns {ResponseData}
   */
  adjustDept(params: AdjustDeptParams): Observable<ResponseData> {
    return this.http.post('/ticket_discount/edit_by_code', params);
  }
  /**
   * 计入台账
   * @param {any} params
   * @returns {ResponseData}
   */
  recordLedger(params: any): Observable<ResponseData> {
    return this.http.post(`/ticket_discount/generate`, params);
  }

  /**
   * 获取明细重复信息
   * @param {TicketDiscountDtlRepeatInfoForm} params
   * @returns {ResponseData}
   */
  getDtlRepeatInfo(params: TicketDiscountDtlRepeatInfoForm): Observable<ResponseData> {
    return this._http.get(`/ticket_discount/ledger/dtl/get_repeat_info`, params);
  }
  /** ========================================== 票折台账 ============================================= */


  /**
   * 票折台账详情
   * @param {number} id
   */
  viewTicketDiscountLedger(id: number): Observable<ResponseData> {
    return this._http.get(`/ticket_discount/ledger/get/${id}`);
  }
  /**
   * 新增票折台账
   * @param {TicketDiscountLedgerForm} item 新增数据
   * @returns {ResponseData}
   */
  addTicketDiscountLedger(item: TicketDiscountLedgerForm): Observable<ResponseData> {
    return this.http.post('/ticket_discount/ledger/add', item);
  }

  /**
   * 编辑票折台账
   * @param {number} id 行ID
   * @param {TicketDiscountLedgerForm} item 编辑数据
   * @returns {ResponseData}
   */
  editTicketDiscountLedger(id: number, item: TicketDiscountLedgerForm): Observable<ResponseData> {
    return this.http.post(`/ticket_discount/ledger/edit/${id}`, item);
  }

  /**
   * 激活/禁用票折台账
   * @param {number} id 行ID
   * @returns {ResponseData}
   */
  activeTicketDiscountLedger(id: number): Observable<ResponseData> {
    return this.http.post(`/ticket_discount/ledger/active/${id}`);
  }

  /**
   * 票折台账充值
   * @param {number} id 行ID
   * @param {RechargeTicketDiscountForm} params 充值数据
   * @returns {ResponseData}
   */
  rechargeTicketDiscountLedger(id: number, params: RechargeTicketDiscountForm): Observable<ResponseData> {
    return this.http.post(`/ticket_discount/ledger/recharge/${id}`, params);
  }
}
