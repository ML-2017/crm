import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { LogisticsTagsForm, LogisticsTagsBatchForm, DeliveryFeeExemptForm } from '../interface/from.interface';
import { InitialDeliveryFeePayerParams, initialDeliveryMethodParams } from '../interface/params.interface';
import { SFSchemaEnumType } from '@delon/form';
import { TransferItem } from 'ng-zorro-antd/transfer';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LogisticsManagementService {
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * 获取列表
   * @param {any} params
   * @returns {ResponseListData}
   */
  getCourierList(params?: any): Observable<ResponseListData> {
    return this._http.get('/express/company/list', params);
  }
  /** ========================================  物流标签 ======================================= */
  /**
   * 物流标签查询列表
   * @param {any} params
   * @returns {ResponseData}
   */
  logisticsTagsPage(params: any): Observable<ResponseData> {
    return this._http.get('/express/label/list', params);
  }

  /**
   * 物流标签新增
   * @param {LogisticsTagsForm} item
   * @returns {ResponseData}
   */
  logisticsTagsAdd(item: LogisticsTagsForm): Observable<ResponseData> {
    return this._http.post('/express/label/add', item);
  }

  /**
   * 物流标签编辑
   * @param {number} id
   * @param {LogisticsTagsForm} item
   * @returns {ResponseData}
   */
  logisticsTagsEdit(id: number, item: LogisticsTagsForm): Observable<ResponseData> {
    return this._http.post(`/express/label/edit/${id}`, item);
  }

  /**
   * 物流标签单个查看
   * @param {number} id
   * @returns {ResponseData}
   */
  logisticsTagsView(id: number): Observable<ResponseData> {
    return this._http.get(`/express/label/get/${id}`);
  }

  /**
   * 物流标签删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  logisticsTagsRemove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/express/label/delete', { ids: ids });
  }

  /**
   * 物流标签初始数据By销售申请
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  expressLabelInitialBySaleRequests(ids: number[]): Observable<ResponseData> {
    return this._http.get('/express/label/initial-by-sale-requests', { 'ids[]': ids });
  }

  /**
   * 物流标签批量生成
   * @param {LogisticsTagsBatchForm} item
   * @returns {ResponseData}
   */
  expressLabelBatchGenerate(item: LogisticsTagsBatchForm): Observable<ResponseData> {
    return this._http.post('/express/label/batch-generate', item);
  }

  /**
   * 编辑打印次数
   * @param {number} id
   * @param {number} number_of_prints
   * @returns {ResponseData}
   */
  editPrintNumber(id: number, number_of_prints: number): Observable<ResponseData> {
    return this._http.post(`/express/label/edit-print-number/${id}`, { number_of_prints: number_of_prints });
  }

  /**
   * 编辑物流简称
   * @param {number} id
   * @param {number} express_company_id
   * @returns {ResponseData}
   */
  editExpressCompany(id: number, express_company_id: number): Observable<ResponseData> {
    return this._http.post(`/express/label/edit-express-company/${id}`, { express_company_id: express_company_id });
  }

  /**
   * 获取送货方式
   * @returns {ResponseData}
   * @param {initialDeliveryMethodParams} params
   */
  getDeliveryMethod(params: initialDeliveryMethodParams): Observable<ResponseData> {
    return this._http.get('/express/label/initial-delivery-method', params);
  }
  /**
   * 获取送货费支付方
   * @param {InitialDeliveryFeePayerParams} params
   * @returns {ResponseData}
   */
  getDeliveryFeePayer(params: InitialDeliveryFeePayerParams): Observable<ResponseData> {
    return this._http.get('/express/label/initial-delivery-fee-payer', params);
  }

  /**
   * 物流标签取消出库
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  logisticsTagsCancelOutbound(ids: number[]): Observable<ResponseData> {
    return this._http.post('/express/label/cancel-outbound', { ids: ids });
  }
  /**
     * 根据销售申请id获取发货单数据
     * @param {number[]} ids
   * @returns {ResponseData}
   */
  getFhdListForPrint(ids: number[]): Observable<ResponseData> {
    return this._http.get('/uf/sync/fhd/list_for_print', { 'sale_request_ids[]': ids });
  }

  /**
   * 销售单打印模板获取
   * @param {number} sys_company_id 所属公司ID
   * @returns {ResponseData}
   */

  getSaleRequestPrintTplList(sys_company_id: number): Observable<ResponseData> {
    return this._http.get(`/sale_request/print_tpl_list?sys_company_id=${sys_company_id}`);
  }

  /** ========================================  送货上门费用豁免明细 ======================================= */

  /**
* 物流标签转换成下拉数据
*/
  logisticsTagsOptions(): Observable<SFSchemaEnumType[]> {
    return this._http.get('/express/company/list').pipe(
      map(m => {
        return m.data.map(v => ({ label: v.name, value: v.id }));
      })
    );
  }

  /**
   * 豁免状态切换
   * @param {number} id
   * @returns {ResponseData}
   */
  switchFeeExemptionStatus(id: number): Observable<ResponseData> {
    return this._http.post(`/delivery-fee-exempt/switch/${id}`);
  }

  /**
   * 豁免删除
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  deleteFeeExemption(ids: number[]): Observable<ResponseData> {
    return this._http.post('/delivery-fee-exempt/delete', { ids: ids });
  }

  /**
   * 添加豁免
   * @param {DeliveryFeeExemptForm} item
   * @returns {ResponseData}
   */
  addFeeExemption(item: DeliveryFeeExemptForm): Observable<ResponseData> {
    return this._http.post('/delivery-fee-exempt/add', item);
  }

  /**
   * 编辑豁免
   * @param {DeliveryFeeExemptForm} item
   * @param {number} id
   * @returns {ResponseData}
   */
  editFeeExemption(id: number, item: DeliveryFeeExemptForm): Observable<ResponseData> {
    return this._http.post(`/delivery-fee-exempt/edit/${id}`, item);
  }

  /**
   * 豁免查看
   * @param {number} id
   * @returns {ResponseData}
   */
  viewFeeExemption(id: number): Observable<ResponseData> {
    return this._http.get(`/delivery-fee-exempt/get/${id}`);
  }

  // 获取货品列表穿梭框数据
  getGoodsClassTransfer(params?: any): Observable<TransferItem[]> {
    return this.http.get('/goods/class/select', params).pipe(
      map(m => {
        const attr: TransferItem[] = [];
        m.data.forEach(item => {
          attr.push({
            key: item.id,
            sys_company_name: item.sys_company_name,
            title: item.name,
            type_text: item.type_text,
            direction: 'left',

          });
        });
        return attr;
      }),
    );
  }

  /**
 * 获取豁免关联货品信息
 * @param {any} params
 * @returns {ResponseData}
 */
  getBindGoods(params: any): Observable<ResponseData> {
    return this._http.get(
      '/delivery-fee-exempt/get-rela-product',
      params,
    );
  }

  /**
   * 豁免关联货品信息
   * @param {number} id 豁免ID
   * @param {any} ids 关联货品ID列表
   * @returns {ResponseData}
   */
  relaProduct(id: number, ids: any): Observable<ResponseData> {
    return this._http.post(`/delivery-fee-exempt/rela-product/${id}`, ids);
  }

  /**
   * 豁免关联货品信息删除
   * @param {number} id 豁免ID
   * @param {number[]} ids 关联货品ID列表
   * @returns {ResponseData}
   */
  removeRelaProduct(id: number, ids: number[]): Observable<ResponseData> {
    return this._http.post(`/delivery-fee-exempt/delete-rela-product/${id}`, { ids: ids });
  }

  /**
* 豁免关联商业信息删除
* @param {number} id 豁免ID
* @param {number[]} ids 关联商业ID列表
* @returns {ResponseData}
*/
  removeRelaBusiness(id: number, ids: number[]): Observable<ResponseData> {
    return this._http.post(`/delivery-fee-exempt/delete-rela-business/${id}`, { ids: ids });
  }

  // 获取商业列表穿梭框数据
  getBusinessTransfer(params?: any): Observable<TransferItem[]> {
    return this.http.get('/uf/sync/company/select', params).pipe(
      map(m => {
        const attr: TransferItem[] = [];
        m.data.forEach(item => {
          attr.push({
            key: item.id,
            title: item.name,
            direction: 'left',
          });
        });
        return attr;
      }),
    );
  }

  /**
* 获取豁免关联商业信息
* @param {any} params
* @returns {ResponseData}
*/
  getBindBusiness(params: any): Observable<ResponseData> {
    return this._http.get(
      '/delivery-fee-exempt/get-rela-business',
      params,
    );
  }

  /**
 * 豁免关联商业信息
 * @param {number} id 豁免ID
   * @param {any} ids 关联货品ID列表
 * @returns {ResponseData}
 */
  relaBusiness(id: number, ids: any): Observable<ResponseData> {
    return this._http.post(`/delivery-fee-exempt/rela-business/${id}`, ids);
  }

  /** ========================================  物流交接单 ======================================= */
  /**
   * 获取列表
   * @param {any} params
   * @returns {ResponseData}
   */
  getLogisticsHandoverList(params?: any): Observable<ResponseData> {
    return this._http.get('/express/label/sale-request-express', params);
  }

  /**
   * 获取打印文件流
   * @param {any} params
   * @returns {ResponseData}
   */
  getPrintTplStream(params: any): Observable<ResponseData> {
    return this._http.get('/sale_request/print_tpl_stream', params);
  }
}
