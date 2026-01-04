import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { settlementDtlAddForm, SettlementPayeeForm, centralizedProcurementForm, centralizedProcurementTaskGoodsForm, centralizedProcurementTaskTerminalForm, editBctchTaskTerminalRatForm } from '../interface/from.interface';
@Injectable({
  providedIn: 'root',
})
export class SettlementJcService {
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * 添加数据
   * @param {centralizedProcurementForm} item
   * @returns {ResponseData}
   */
  addCentralizedProcurement(item: centralizedProcurementForm): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {centralizedProcurementForm} item
   * @returns {ResponseData}
   */
  editCentralizedProcurement(id: number, item: centralizedProcurementForm): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/edit/${id}`, item);
  }

  /**
* 查看
* @param {number} id
*/
  viewCentralizedProcurement(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/get/${id}`);
  }

  /**
* 删除数据
* @param {number[]} ids
*/
  removeCentralizedProcurement(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/delete', { ids: ids });
  }

  /**
* 变更
* @param {id} number
* @returns {ResponseData}
*/
  centralizedProcurementChange(id: number): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/change/${id}`);
  }
  /**
* 激活
* @param {id} number
* @returns {ResponseData}
*/
  centralizedProcurementActivate(id: number): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/activate/${id}`);
  }
  /**
* 废除
* @param {id} number
* @returns {ResponseData}
*/
  centralizedProcurementAbandon(id: number): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/abandon/${id}`);
  }


  /**
   * 新增货品任务单
   * @param {centralizedProcurementTaskGoodsForm} item
   * @returns {ResponseData}
   */
  addTaskGoods(item: centralizedProcurementTaskGoodsForm): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/task_goods/add', item);
  }
  /**
   * 编辑数据
   * @param {number} id
   * @param {centralizedProcurementTaskGoodsForm} item
   * @returns {ResponseData}
   */
  editTaskGoods(id: number, item: centralizedProcurementTaskGoodsForm): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/task_goods/edit/${id}`, item);
  }

  /**
* 查看货品任务单
* @param {number} id
*/
  viewTaskGoods(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/task_goods/get/${id}`);
  }

  /**
* 删除货品任务单
* @param {number[]} ids
*/
  removeTaskGoods(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/task_goods/delete', { ids: ids });
  }


  /**
* 新增终端任务单
* @param {centralizedProcurementTaskTerminalForm} item
* @returns {ResponseData}
*/
  addTaskTerminal(item: centralizedProcurementTaskTerminalForm): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/task_terminal/add', item);
  }
  /**
   * 编辑终端数据
   * @param {number} id
   * @param {centralizedProcurementTaskTerminalForm} item
   * @returns {ResponseData}
   */
  editTaskTerminal(id: number, item: centralizedProcurementTaskTerminalForm): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/task_terminal/edit/${id}`, item);
  }

  /**
* 查看终端任务单
* @param {number} id
*/
  viewTaskTerminal(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/task_terminal/get/${id}`);
  }

  /**
* 删除终端任务单
* @param {number[]} ids
*/
  removeTaskTerminal(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/task_terminal/delete', { ids: ids });
  }

  /**
* 激活
* @param {id} number
* @returns {ResponseData}
*/
  task_terminalActivate(id: number): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/task_terminal/activate/${id}`);
  }
  /**
  * 废除
  * @param {id} number
  * @returns {ResponseData}
  */
  task_terminalAbandon(id: number): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/task_terminal/abandon/${id}`);
  }
  /**
  * 转移
  * @param {id} number
   * @param {any} item
  * @returns {ResponseData}
  */
  task_terminalTransfer(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/task_terminal/transfer/${id}`, item);
  }

  /**
* 新增终端任务单
* @param {editBctchTaskTerminalRatForm} item
* @returns {ResponseData}
*/
  editBctchTaskTerminalRat(item: editBctchTaskTerminalRatForm): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/task_terminal/edit_rat', item);
  }

  /** ============================   客户任务台账列表  ================================== */

  /**
   * 终端客户任务台账
   * @param {any} params
   * @returns {ResponseData}
   */
  taskTerminalList(params: any): Observable<ResponseData> {
    return this._http.get(
      '/centralized_procurement/ledger/task_terminal_list',
      params,
    );
  }


  /** ============================   结算申请列表  ================================== */


  /**
* 添加数据
* @param {any} item
* @returns {ResponseData}
*/
  settlementAdd(item: any): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  settlemenEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/settlement/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   */
  settlementView(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/get/${id}`);
  }

  /**
   * 尾款余额查看
   * @param {params} any
   */
  getSettlementRest(params: any): Observable<ResponseListData> {
    return this._http.get('/centralized_procurement/settlement/rest/get', params);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  settlementRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/delete', { ids: ids });
  }
  /**
   * 复制结算单
   * @param {number} id
   */
  copySettlement(id: number): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/copy', { id: id });
  }

  /**
* JS查看
* @param {number} id
* @returns {ResponseData}
*/
  payeeListSettlementView(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/payee/get/${id}`);
  }

  /**
    * 新增
    * @param {SettlementPayeeForm} item
    * @returns {ResponseData}
    */
  payeeListAdd(item: SettlementPayeeForm): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/payee/add', item);
  }

  /**
   * 编辑
   * @param {nummber} id
   * @param {SettlementPayeeForm} item
   * @returns {ResponseData}
   */
  payeeListEdit(id: number, item: SettlementPayeeForm): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/settlement/payee/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  payeeListRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/payee/delete', { ids: ids });
  }

  /**
    * 新增
    * @param {settlementDtlAddForm} item
    * @returns {ResponseData}
    */
  settlementDtlAdd(item: settlementDtlAddForm): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/dtl/add', item);
  }

  /**
* 删除细单
* @param {number[]} ids
* @returns {ResponseData}
*/
  dtlRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/dtl/delete', { ids: ids });
  }


  /**
* 计算细单
* @param {number} id
* @returns {ResponseData}
*/
  calcDtl(id: number): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/settlement/calc/${id}`);
  }

  /**
* 细单关联
* @param {number[]} ids
* @returns {ResponseData}
*/
  dtlRelation(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/dtl/relation', { ids: ids });
  }
  /** ============================================== 尾款明细 ============================================== */
  /**
   * 添加尾款
   * @param {any} item
   * @returns {ResponseData}
   */
  addRestLog(item): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/rest_log/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editRestLog(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/settlement/rest_log/edit/${id}`, item);
  }

  /**
* 查看
* @param {number} id
*/
  viewRestLog(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/rest_log/get/${id}`);
  }

  /**
* 删除数据
* @param {number[]} ids
*/
  removeRestLog(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/rest_log/delete', { ids: ids });
  }

  /** ============================================== 付款明细 ============================================== */
  /**
   * 获取列表数据
   * @param {any} params
   * @returns {ResponseListData}
   */
  getPayeeList(params?: any): Observable<ResponseListData> {
    return this._http.get('/centralized_procurement/settlement/payee/list', params);
  }

  /**
   * 获取结算列表数据
   * @param {any} params
   * @returns {ResponseListData}
   */
  getSettlementPayeeList(params?: any): Observable<ResponseListData> {
    return this._http.get('/centralized_procurement/settlement/payee/dtl_list', params);
  }

  /**
   * 批量修改排款日期
   * @param {ids: number[], pk_at: string} item ids明细列表ID; pk_at 排款日期
   * @returns {ResponseData}
   */
  payeeEditPk(item: { ids: number, pk_at: string, bill_office: string }): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/payee/edit_pk', item);
  }

  /**
   * 批量修改OA流水单号
   * @param {ids: number[], oa_no: string} item ids明细列表ID; oa_no OA单号
   * @returns {ResponseData}
   */
  payeeEditOa(item: { ids: number, oa_no: string }): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/payee/edit_oa', item);
  }

  /**
   * 新增
   * @param {any} item
   * @returns {ResponseData}
   */
  payeeAdd(item: any): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/payee/add', item);
  }

  /**
   * 编辑
   * @param {nummber} id
   * @param {any} item
   * @returns {ResponseData}
   */
  payeeEdit(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/centralized_procurement/settlement/payee/edit/${id}`, item);
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  payeeRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/payee/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  payeeView(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/payee/get/${id}`);
  }

  /**
   * JS查看
   * @param {number} id
   * @returns {ResponseData}
   */
  payeeSettlementView(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/payee/dtl_get/${id}`);
  }

  /**
   * 获取付款金额
   * @param {number} 收款明细ID
   * @returns {ResponseData}
   */
  payeeGetFkMoney(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/payee/get_fk_money/${id}`);
  }

  /** ============================================== 付款汇总 ============================================== */

  /**
   * 付款汇总查询
   * @param {any} params
   * @returns {ResponseListData}
   */
  getPayMergeList(params: any): Observable<ResponseListData> {
    return this._http.get('/centralized_procurement/settlement/merge/list', params);
  }
  /**
   * 取消付款
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  mergeUnpay(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/merge/unpay', { ids: ids });
  }

  /**
   * 付款
   * @param {ids: number[], pay_at: string} item
   * @returns {ResponseData}
   */
  mergePay(item: { ids: number[], pay_at: string }): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/merge/pay', item);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  payMergeView(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/settlement/merge/get/${id}`);
  }

  /**
   * 新增
   * @param {number[]} ids
   * @return {ResponseData}
   */
  payMergeAdd(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/merge/add', { ids: ids });
  }

  /**
   * 删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  payMergeRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/merge/delete', { ids: ids });
  }
  /**
   * 合并汇总
   * @param {any} params
   * @returns {ResponseListData}
   */
  mergeAdd(item: any): Observable<ResponseData> {
    return this._http.post('/centralized_procurement/settlement/merge/add', item);
  }


  /**
   * 重计
   * @param {number} id
   * @returns {ResponseData}
   */
  reCalculateStandingBook(id: number): Observable<ResponseData> {
    return this._http.get(`/centralized_procurement/ledger/calc_index/${id}`);
  }
}

