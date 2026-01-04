import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { intersetRateForm, InterestFreeForm, activeQuotaBookForm } from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class ObtainService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = _http;
  }

  /**
   * 计算利率维护分页
   * @param {any} params
   * @returns {ResponseListData}
   */
  getIntersetRatePage(params?: any): Observable<ResponseListData> {
    return this._http.get('/jz/interest-rate/list', params);
  }

  /**
   * 计算利率维护新增
   * @param {intersetRateForm} item
   * @returns {ResponseData}
   */
  addIntersetRate(item: intersetRateForm): Observable<ResponseData> {
    return this._http.post('/jz/interest-rate/add', item);
  }

  /**
   * 计算利率维护编辑
   * @param {number} id
   * @param {intersetRateForm} item
   * @returns {ResponseData}
   */
  editIntersetRate(id: number, item: intersetRateForm): Observable<ResponseData> {
    return this._http.post(`/jz/interest-rate/edit/${id}`, item);
  }

  /**
     * 计算利率维护查看
     * @param {number} id
     * @returns {ResponseData}
     */
  viewIntersetRate(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/interest-rate/get/${id}`);
  }


  /**
   * 删除计算利率维护
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeIntersetRate(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/jz/interest-rate/delete`, { ids: ids });
  }

  /**====================================================================== 借支额度申请 ================================================================= */
  /**
   * 新增借支额度申请
   * @param {any} item
   * @returns {ResponseData}
   */
  addQuota(item: any): Observable<ResponseData> {
    return this._http.post('/jz/quota/add', item);
  }

  /**
   * 编辑借支额度申请
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editQuota(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/jz/quota/edit/${id}`, item);
  }

  /**
   * 删除借支额度申请
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeQuota(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/jz/quota/delete`, { ids: ids });
  }

  /**
   * 审核借支额度
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  verifyQuota(ids: number[]): Observable<ResponseData> {
    return this._http.post('/jz/quota/verify', { ids: ids });
  }

  /**
   * 废除借支额度
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  lossQuota(ids: number[]): Observable<ResponseData> {
    return this._http.post('/jz/quota/loss', { ids: ids });
  }

  /**
   * 查看借支额度
   * @param {number} id
   * @returns {ResponseData}
   */
  viewQuota(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/quota/get/${id}`);
  }

  /**
  * 变更借支额度申请
  * @param {number} id
  * @param {any} item
  * @returns {ResponseData}
  */
  changeQuota(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/jz/quota/change/${id}`, item);
  }
  /**
  * 调整期限
  * @param {number} id
  * @param {any} item
  * @returns {ResponseData}
  */
  changeQuotaDaysLog(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/jz/quota-days-log/change/${id}`, item);
  }

  /**
   * 查看期限记录
   * @param {number} id
   * @returns {ResponseData}
   */
  quotaDaysLogList(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/quota-days-log/list?quota_id=${id}`);
  }

  /**====================================================================== 借支额度台账 ================================================================= */
  /**
   * 新增借支额度台账
   * @param {any} item
   * @returns {ResponseData}
   */
  addBook(item: any): Observable<ResponseData> {
    return this._http.post('/jz/quota-book/add', item);
  }

  /**
   * 编辑借支额度台账
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editBook(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/jz/quota-book/edit/${id}`, item);
  }

  /**
   * 查看借支额度台账
   * @param {number} id
   * @returns {ResponseData}
   */
  viewBook(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/quota-book/get/${id}`);
  }

  /**
   * 获取借支中心额度
   * @param {number} id
   * @returns {ResponseData}
   */
  getQuotaCentre(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/quota-centre/get?sys_company_id=${id}`);
  }

  /**
   * 新增借支中心额度
   * @param {any} item
   * @returns {ResponseData}
   */
  addQuotaCentre(item: any): Observable<ResponseData> {
    return this._http.post('/jz/quota-centre/set', item);
  }

  /**
   * 借支额度台账开关
   * @param {number} id
   * @returns {ResponseData}
   */
  bookSwitch(id: number): Observable<ResponseData> {
    return this._http.post(`/jz/quota-book/switch/${id}`);
  }
  /**
   * 删除借支额度申请
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removeQuotaBook(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/jz/quota-book/delete`, { ids: ids });
  }


  /**
 * 重记借支额度
 * @param {number[]} ids
 * @returns {ResponseData}
 */
  reCalculateQuotaBook(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/jz/quota-book/re-calculate`, { ids: ids });
  }

  /**
* 禁用&启用
* @param {activeQuotaBookForm} item
* @returns {ResponseData}
*/
  activeQuotaBookForm(item: activeQuotaBookForm): Observable<ResponseData> {
    return this._http.post(`/jz/quota-book/active`, item);
  }

  /**====================================================================== 借支单列表 ================================================================= */

  /**
   * 查看借支单详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewJzd(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/record/get/${id}`);
  }

  /**
  * 借支单详情->还款明细
  * @param {object} params
  * @returns {ResponseData}
  */
  getPaymentCdDtlList(params?: object): Observable<ResponseListData> {
    return this._http.get('/jz/record-repay/list', params);
  }

  /**
  * 更新计划还款日期和回款周期
  * @returns {ResponseData}
  */
  updatePlanRepaymentAt(): Observable<ResponseData> {
    return this._http.post('/jz/record/update-plan-repayment-at');
  }
  /**
* 更新计息借支类别
* @param {number[]} ids
* @returns {ResponseData}
*/
  updateRecordType(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/jz/record/update-record-type`, { ids: ids });
  }

  /**
   * 更新计息区域经理
   * @param {any} item
   * @returns {ResponseData}
   */
  updateManager(item: any): Observable<ResponseData> {
    return this._http.post('/jz/record/update-creator', item);
  }
  /**====================================================================== 还款单列表 ================================================================= */

  /**
   * 查看借支单详情
   * @param {number} id
   * @returns {ResponseData}
   */
  viewHkd(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/record-repay/get/${id}`);
  }

  /**
   * 借支计息生成前置查询
   * @param {number} id
   * @returns {ResponseData}
   */
  interestCheckAccrual(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/interest-accrual/check-accrual/${id}`);
  }
  /**
   * 借支计息生成
   * @param {number} id
   * @returns {ResponseData}
   */
  interestAccrual(id: number): Observable<ResponseData> {
    return this._http.post(`/jz/interest-accrual/accrual/${id}`);
  }
  /**
  * 借支计息取消
  * @param {number} id
  * @returns {ResponseData}
  */
  interestDelete(id: number): Observable<ResponseData> {
    return this._http.post(`/jz/interest-accrual/delete/${id}`);
  }

  /**
  * 借支授信->部门数据
  * @param {object} params
  * @returns {ResponseData}
  */
  getDeptSettingSelect(params?: object): Observable<ResponseListData> {
    return this._http.get('/dept/list', params);
  }

  /** ================================================= 现存量查询 ================================================= */
  /**
   * 现存量查询
   * @param {any} params
   * @returns {ResponseListData}
   */
  goodsStockList(params: any): Observable<ResponseListData> {
    return this._http.get('/goods/stock/list', params);
  }

  /**
 * 基本货品选择
 * @param {string}
 * @returns {ResponseData}
 */
  getGoodsDataList(): Observable<ResponseData> {
    return this._http.get('/goods/data/select?pi=1&ps=1000');
  }

  /**====================================================================== 免息额度 ================================================================= */

  /**
 * 免息额度录入
 * @param {InterestFreeForm} item
 * @returns {ResponseData}
 */
  addInterestFree(item: InterestFreeForm): Observable<ResponseData> {
    return this._http.post('/jz/interest-free/add', item);
  }

  /**
   * 编辑免息额度
   * @param {number} id
   * @param {InterestFreeForm} item
   * @returns {ResponseData}
   */
  editInterestFree(id: number, item: InterestFreeForm): Observable<ResponseData> {
    return this._http.post(`/jz/interest-free/edit/${id}`, item);
  }

  /**
   * 查看免息额度
   * @param {number} id
   * @returns {ResponseData}
   */
  viewInterestFree(id: number): Observable<ResponseData> {
    return this._http.get(`/jz/interest-free/get/${id}`);
  }

  /**
* 删除免息额度
* @param {number[]} ids
* @returns {ResponseData}
*/
  removeInterestFree(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/jz/interest-free/delete`, { ids: ids });
  }
}

