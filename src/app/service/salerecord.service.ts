import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { ResponseData, ResponseListData } from '../interface/basis.interface';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  Salerecord,
  SalerecordDtl,
  SalerecordPayee,
  AgreementEdit,
  TerminalPartner,
  SalerecordDisabledPayee,
  PriceAdjustmentForm,
  BatchConfirmParams,
  promoterChangeNoticeForm,
  LastPayeeInfoParams,
  RepeatNoticeForm
} from '../interface/from.interface';
import { mergeRegionId, regionExcision } from '../utils/utils';

@Injectable({
  providedIn: 'root',
})
export class SaleRecordService {
  private http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }
  /** ===============================  备案申请  ============================= */
  /**
   * 获取备案申请列表
   * @param {object} params
   * @returns {ResponseListData}
   */
  getList(params: object): Observable<ResponseData> {
    return this._http.get('/sale_record/list', params);
  }

  /**
   * 新增
   * @param {Salerecord} item
   * @returns {ResponseData}
   */
  add(item: Salerecord): Observable<ResponseData> {
    // 拆分region字段
    item['cascader'] ? regionExcision(item, ['province_id', 'city_id']) : item;
    return this._http.post('/sale_record/add', item);
  }

  /**
   * 编辑
   * @param {number} id
   * @param {Salerecord} item
   * @returns {ResponseData}
   */
  edit(id: number, item: Salerecord): Observable<ResponseData> {
    // 拆分region字段
    item['cascader'] ? regionExcision(item, ['province_id', 'city_id']) : item;
    return this._http.post(`/sale_record/edit/${id}`, item);
  }

  /**
   * 查看
   * @param {number} id
   * @returns {ResponseData}
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_record/get/${id}`).pipe(
      map((m: ResponseData) => {
        m.data = Object.assign(
          m.data,
          mergeRegionId(m.data, ['province_id', 'city_id'], 'cascader'),
          { is_old_name: m.data.is_old == 1 ? '是' : '否' },
          { need_flow_name: m.data.need_flow == 1 ? '是' : '否' },
          { sys_company_id: parseInt(m.data['sys_company_id']) },
          { customer_id: parseInt(m.data['customer_id']) },
          { change_promoter_count: m.change_promoter_count },
        );
        return m;
      }),
    );
  }

  /**
   * 备案表推广人姓名重复列表
   * @param {number} id
   * @returns {ResponseListData}
   */
  promoterDuplicateNameList(id: number): Observable<ResponseListData> {
    return this._http.get(`/sale_record/repeat_name_notice/${id}`);
  }

  /**
   * 备案表收款人重复数据PX
   * @param {number} id
   * @returns {ResponseListData}
   */
  promoterDuplicatePayeeList(id: number): Observable<ResponseListData> {
    return this._http.get(`/sale_record/payee/get_payee_repeat/${id}`);
  }

  /**
   * 备案表推广人号码重复列表
   * @param {number} id
   * @returns {ResponseListData}
   */
  promoterDuplicateMobileList(id: number): Observable<ResponseListData> {
    return this._http.get(`/sale_record/repeat_mobile_notice/${id}`);
  }

  /**
   * 备案表推广人号码变更记录
   * @param {number} id
   * @returns {ResponseListData}
   */
  promoterOperationList(id: number): Observable<ResponseListData> {
    return this._http.get(`/sale_record/change_mobile_notice/${id}`);
  }

  /**
   * 备案表推广人变更数据
   * @param {number} id
   * @param {promoterChangeNoticeForm} params
   * @returns {ResponseListData}
   */
  promoterChangeNotice(id: number, params: promoterChangeNoticeForm): Observable<ResponseListData> {
    return this._http.get(`/sale_record/change_promoter_notice/${id}`, params);
  }

  /**
   * 备案表重复备案数据
   * @param {number} id
   * @returns {ResponseListData}
   */
  promoterRepeat(id: number): Observable<ResponseListData> {
    return this._http.get(`/sale_record/dtl/get_repeat/${id}`);
  }

  /**
   * 删除
   * @param {number[]} id
   * @returns {ResponseData}
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post(`/sale_record/delete`, { ids: ids });
  }

  /**
   * 作废备案表
   * @param {number} id
   * @returns {ResponseData}
   */
  abandon(id: number): Observable<ResponseData> {
    return this._http.post(`/sale_record/abandon/${id}`);
  }

  /**
   * 激活备案表（与作废相反）
   * @param {number} id
   * @returns {ResponseData}
   */
  activate(id: number): Observable<ResponseData> {
    return this._http.post(`/sale_record/activate/${id}`);
  }

  /**
   * 变更备案表 TODO
   * @param {number} id
   * @returns {ResponseData}
   */
  change(id: number): Observable<ResponseData> {
    return this._http.post(`/sale_record/change/${id}`);
  }

  /**
   * 合并备案表
   * @param {number[]} ids 需要合并的备案单ID
   * @returns {ResponseData}
   */
  merge(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_record/merge', { ids: ids });
  }

  /**
   * 同部门推广人数据
   * @param {object} params
   * @returns {ResponseData}
   */
  getExcludingCurrentUsers(params: object): Observable<ResponseData> {
    return this._http.get(`/dept/get_excluding_current_users`, params);
  }

  /**
   * 推广人数据
   * @param {object} params
   * @returns {ResponseData}
   */
  getContactsByUserCustomer(params: object): Observable<ResponseData> {
    return this._http.get(`/sale_record/get_contacts_by_user_customer`, params);
  }

  /**
   * 业务转移
   * @param {object} params
   * @returns {ResponseData}
   */
  businessTransfer(params: object): Observable<ResponseData> {
    return this._http.post(`/sale_record/business_transfer`, params);
  }

  /**========================================== 细单 =======================================*/
  /**
   * 查询细单列表
   * @param {number} sale_record_id 备案主单ID
   * @param {any} params
   */
  queryDtlList(id: number, params?: any): Observable<ResponseListData> {
    return this._http.get('/sale_record/dtl/list', {
      sale_record_id: id,
      params,
    });
  }

  /**
   * 新增细单
   * @param {SalerecordDtl} item
   */
  addDtl(item: SalerecordDtl): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/add', item);
  }

  /**
   * 编辑细单
   * @param {number} id 细单ID
   * @param {SalerecordDtl} item 主体参数
   */
  editDtl(id: number, item: SalerecordDtl): Observable<ResponseData> {
    return this._http.post(`/sale_record/dtl/edit/${id}`, item);
  }


  /**
   * 备案表重复备案提醒
  * @param {number} id
  * @param {RepeatNoticeForm} item
   * @returns {ResponseData}
   */
  getDiffrentSaleRecords(id: number, item: RepeatNoticeForm): Observable<ResponseData> {
    return this._http.post(`/sale_record/get_diffrent_sale_records/${id}`, item);
  }

  /**
   * 查看细单
   * @param {number} id
   */
  viewDtl(id: number, isTrans: boolean = true): Observable<ResponseData> {
    return this._http.get(`/sale_record/dtl/get/${id}`).pipe(
      map((m: ResponseData) => {
        if (isTrans) {
          m.data = Object.assign(m.data, {
            // hospitals: this.transformTerminal(m.data.hospitals),
            // drugstores: this.transformTerminal(m.data.drugstores),
            industrys: m.data.hy_terminals.map(m => {
              return m.terminal;
            }),
            custom_terminals: this.transformTerminal(
              m.data.custom_terminals,
              'input',
            ),
          });
        }
        return m;
      }),
    );
  }

  /**
   * 复制细单
   * @param {number} id
   * @returns {ResponseData}
   */
  copyDtl(id: number): Observable<ResponseData> {
    return this.http.post(`/sale_record/dtl/copy/${id}`);
  }

  /**
   * 终端数据转换
   * @param {any[]} array
   * @param {type} 类型; 'select | input'
   */
  transformTerminal(array: any[], type: 'select' | 'input' = 'select'): any[] {
    return array.map(m => {
      return type === 'select'
        ? {
          type: m.terminal_type,
          id: m.terminal_id,
          name: m.terminal_name,
        }
        : {
          value: m.terminal.name,
        };
    });
  }

  /**
   * 删除细单
   * @param {number[]} ids
   */
  removeDtl(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/delete', { ids: ids });
  }

  /**
   * 作废
   * @param {number} id
   * @returns {ResponseData}
   */
  abandonDtl(id: number): Observable<ResponseData> {
    return this._http.post(`/sale_record/dtl/abandon/${id}`);
  }

  /**
   * 激活（与作废相反）
   * @param {number} id
   * @returns {ResponseData}
   */
  activateDtl(id: number): Observable<ResponseData> {
    return this._http.post(`/sale_record/dtl/activate/${id}`);
  }

  /**
   * 合并备案表细单
   * @param {number[]} ids 需要合并的备案单ID
   * @returns {ResponseData}
   */
  mergeDtl(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/merge', { ids: ids });
  }

  /**
   * 批量修改协议
   * @param {AgreementEdit} item
   * @returns {ResponseData}
   */
  editAgreement(item: AgreementEdit): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/edit_code', item);
  }

  /**
   * 批量绑定明细终端合伙人
   * @param {TerminalPartner} item
   * @returns {ResponseData}
   */
  bindDetailTerminalPartner(item: TerminalPartner): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/terminal/edit', item);
  }

  /**
 * 终端激活
 * @param {number[]} ids
 */
  terminalActive(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/terminal/active', { ids: ids });
  }


  /**
* 终端废除
* @param {number[]} ids
*/
  terminalAbandon(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/terminal/abandon', { ids: ids });
  }

  /**
   * 调价
   * @param {number} id 细单ID
   * @param {PriceAdjustmentForm} item 主体参数
   */
  priceAdjustment(id: number, item: PriceAdjustmentForm): Observable<ResponseData> {
    return this._http.post(`/sale_record/dtl/change_price_record/add/${id}`, item);
  }

  /** ===================================== 备案收款人 ==================================== */
  /**
   * 查询收款人记录
   * @param {any} params
   * @returns {ResponseListData}
   */
  queryPayeeList(params?: any): Observable<ResponseListData> {
    return this._http.get(`/sale_record/payee/list`, params);
  }

  /**
   * 结算获取备案选择
   * @param {number} id 结算ID
   */
  payeeSelect(id: number): Observable<ResponseData> {
    return this._http.get(
      `/sale_record/payee/list_by_settlement?settlement_id=${id}`,
    );
  }

  /**
   * 新增收款人
   * @param {SalerecordPayee} item
   * @returns {ResponseData}
   */
  addPayee(item: SalerecordPayee): Observable<ResponseData> {
    return this._http.post('/sale_record/payee/add', item);
  }

  /**
   * 编辑收款人
   * @param {number} id
   * @param {SalerecordPayee} item
   * @returns {ResponseData}
   */
  editPayee(id: number, item: SalerecordPayee): Observable<ResponseData> {
    return this._http.post(`/sale_record/payee/edit/${id}`, item);
  }

  /**
   * 获取最新收款人信息
   * @param {LastPayeeInfoParams} params
   * @returns {ResponseData}
   */
  getLastPayeeInfo(params: LastPayeeInfoParams): Observable<ResponseData> {
    return this._http.get(`/sale_record/payee/get_last_payee_info`, params);
  }

  /**
   * 删除收款人
   * @param {number[]} ids
   * @returns {ResponseData}
   */
  removePayee(ids: number[]): Observable<ResponseData> {
    return this._http.post('/sale_record/payee/delete', { ids: ids });
  }

  /**
   * 查看收款人
   * @param {number} id
   */
  viewPayee(id: number): Observable<ResponseData> {
    return this._http.get(`/sale_record/payee/get/${id}`);
  }

  /**
   * 禁用收款人
   * @param {SalerecordDisabledPayee} item
   * @returns {ResponseData}
   */
  disabledPayee(item: SalerecordDisabledPayee): Observable<ResponseData> {
    return this._http.post('/sale_record/payee/activate', item);
  }

  /**获取批量确认列表
   * @param {BatchConfirmParams} item
   * @returns {ResponseData}
   */
  getBatchConfirmList(item: BatchConfirmParams): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/terminal/get_batch_confirm_list', item);
  }

  /**
   * 批量备案终端
   * @param {BatchConfirmParams} params
   * @returns {ResponseData}
   */
  addTerminal(params: any): Observable<ResponseData> {
    return this._http.post('/sale_record/dtl/terminal/batch_confirm', params);
  }

  /**
   * 获取资质认证表
   */
  promoterCmafList(value): Observable<ResponseData> {
    return this._http.get('/promoter_cmaf/list', {
      pi: 1,
      ps: 10,
      _sort: 'id.descend',
      keyword: value,
    });
  }

  /**
   * 获取资质认证表2 (新增收款人用)
   */
  promoterCmafSelectList(value): Observable<ResponseData> {
    return this._http.get('/promoter_cmaf/select', {
      pi: 1,
      ps: 10,
      status: 1,
      _sort: 'id.descend',
      keyword: value,
    });
  }
}
