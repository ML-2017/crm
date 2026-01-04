import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseListData, ResponseData } from '../interface/basis.interface';
import { GoodsStockItemParams } from '../interface/params.interface';
import { SFSchemaEnumType } from '@delon/form';
import { TransferItem } from 'ng-zorro-antd/transfer';
import {
  GoodsDataForm,
  GoodsDgForm,
  GoodsDeptForm,
  BatchTaxrate,
  GoodsDeptBindTerminalForm,
  GoodsDeptDeleteBindTerminalForm,
  GoodDgCompanyForm,
  SetProvinceForm,
  GoodDgBatchCompanyForm,
  BatchStatusChangeForm
} from '../interface/from.interface';

@Injectable({
  providedIn: 'root',
})
export class GoodsService {
  private URL: string = '/goods/data/list';
  private NewURL: string = '/goods/data/select';
  http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /** ===================================  货品基本信息  ==================================== */
  // 获取列表数据
  getGoodsData(params?: any): Observable<ResponseListData> {
    return this.http.get(this.URL, params);
  }

  // 获取列表穿梭框数据
  getGoodsDataTransfer(params?: any): Observable<TransferItem[]> {
    return this.http.get(this.NewURL, params).pipe(
      map(m => {
        const attr: TransferItem[] = [];
        m.data.forEach(item => {
          attr.push({
            key: item.id,
            title: item.name,
            type: item.type,
            direction: 'left',
            sys_company_name: item.sys_company_name,
          });
        });
        return attr;
      }),
    );
  }

  /**
   * 新增
   * @param {GoodsDataForm} item
   * @returns {ResponseData}
   */
  add(item: GoodsDataForm): Observable<ResponseData> {
    return this._http.post('/goods/data/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {GoodsDataForm} item
   * @returns {ResponseData}
   */
  edit(id: number, item: GoodsDataForm): Observable<ResponseData> {
    return this._http.post(`/goods/data/edit/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  remove(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/data/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   */
  view(id: number): Observable<ResponseData> {
    return this._http.get(`/goods/data/get/${id}`);
  }

  /**
   * 上传货品到ERPerp
   * @return {ResponseData}
   */
  uploadUfERP(): Observable<ResponseData> {
    return this._http.post('/goods/data/upload_erp');
  }

  /**
   * 批量修改货品税率
   * @param {BatchTaxrate} item
   * @returns {ResponseData}
   */
  batchTaxrate(item: BatchTaxrate): Observable<ResponseData> {
    return this._http.post('/goods/data/edit_tax_rate', item);
  }

  /** ===================================  货品部门信息  ==================================== */
  /** 获取列表数据 */
  getDeptData(params?): Observable<ResponseListData> {
    return this._http.get('/goods/dept/list', params);
  }

  /**
   * 转换成下拉数据
   */
  transformDeptData(): Observable<SFSchemaEnumType[]> {
    return this.getDeptData().pipe(
      map(v => {
        return v.data.map(m => {
          return { label: m.name, value: m.dept_id };
        });
      }),
    );
  }

  /**
   * 新增
   * @param {GoodsDeptForm} item
   */
  addDept(item: GoodsDeptForm): Observable<ResponseData> {
    return this._http.post('/goods/dept/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {GoodsDeptForm} item
   */
  editDept(id: number, item: GoodsDeptForm): Observable<ResponseData> {
    return this._http.post(`/goods/dept/edit/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  removeDept(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/dept/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   */
  viewDept(id: number): Observable<ResponseData> {
    return this._http.get(`/goods/dept/get/${id}`);
  }

  /** ===================================  货品信息  ==================================== */
  /** 获取列表数据 */
  getGoodInfoData(): Observable<ResponseListData> {
    return this._http.get('/goods/dg/list');
  }

  /**
   * 转换成下拉数据
   */
  goodsDeptOptions(): Observable<SFSchemaEnumType[]> {
    return this._http.get('/goods/dept/options').pipe(map(m => m.data));
  }

  /**
   * 部门货品绑定目标终端列表
   * @param {GoodsDeptBindTerminalForm} item
   * @returns {ResponseData}
   */
  goodsDeptBindTerminal(
    item: GoodsDeptBindTerminalForm,
  ): Observable<ResponseData> {
    return this._http.post('/goods/dept/terminal_bind', item);
  }

  /**
   * 部门货品绑定目标终端删除
   * @param {GoodsDeptDeleteBindTerminalForm} item
   * @returns {ResponseData}
   */
  goodsDeptDeleteBindTerminal(
    item: GoodsDeptDeleteBindTerminalForm,
  ): Observable<ResponseData> {
    return this._http.post('/goods/dept/terminal_delete', item);
  }

  /**
   * 新增
   * @param {goodsDgForm} item
   * @returns {ResponseData}
   */
  addGoodInfo(item: GoodsDgForm): Observable<ResponseData> {
    return this._http.post('/goods/dg/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {goodsDgForm} item
   * @returns {ResponseData}
   */
  editGoodInfo(id: number, item: GoodsDgForm): Observable<ResponseData> {
    return this._http.post(`/goods/dg/edit/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  removeGoodInfo(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/dg/delete', { ids: ids });
  }

  /**
   * 查看
   * @param {number} id
   */
  viewGoodInfo(id: number): Observable<ResponseData> {
    return this._http.get(`/goods/dg/get/${id}`);
  }

  /**
   * 编辑状态
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editStatus(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/goods/dg/status/${id}`, item);
  }

  /**
   * 部门货品批量启用禁用
   * @param {BatchStatusChangeForm} item
   * @returns {ResponseData}
   */
  batchStatusChange(item: BatchStatusChangeForm): Observable<ResponseData> {
    return this._http.post(`/goods/dg/batch_status_change`, item);
  }

  /**
   * 获取底限价
   * @param {number} goods_dept_id
   * @param {number} goods_id
   * @param {number} base_price
   */
  checkFloorPrice(
    goods_dept_id?: number,
    goods_id?: number,
    base_price?: number,
  ): Observable<ResponseListData> {
    return this._http.get(
      `/goods/dg/check_floor_price?goods_dept_id=${goods_dept_id}&goods_id=${goods_id}&base_price=${base_price}`,
    );
  }

  /**
   * 单个货品库存查询
   * @param {GoodsStockItemParams} params
   * @returns {ResponseData}
   */
  queryGoodsStockItem(params: GoodsStockItemParams): Observable<ResponseData> {
    return this._http.get('/goods/stock/item', params);
  }


  /**
   * 新增商业白/黑名单商业配送公司
   * @param {GoodDgCompanyForm} item
   * @returns {ResponseData}
   */
  addGoodDgCompany(item: GoodDgCompanyForm): Observable<ResponseData> {
    return this._http.post('/goods/dg/company/add', item);
  }

  /**
   * 删除商业白/黑名单商业配送公司数据
   * @param {number[]} ids
   */
  removeGoodDgCompany(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/dg/company/delete', { ids: ids });
  }

  /**
 * 指定部门货品省份
 * @param {number} id
 * @param {SetProvinceForm} item
 * @returns {ResponseData}
 */
  setProvince(id: number, item: SetProvinceForm): Observable<ResponseData> {
    return this._http.post(`/goods/dg/set_province/${id}`, item);
  }


  /**
   *   批量设置商业公司黑/白名单
   * @param {GoodDgBatchCompanyForm} item
   * @returns {ResponseData}
   */
  batchSetGoodDgCompany(item: GoodDgBatchCompanyForm): Observable<ResponseData> {
    return this._http.post('/goods/dg/company/batch_set', item);
  }

  /** ===================================  货品信息  ==================================== */

  /**
   * 查看
   * @param {number} id
   */
  getGoodsClassInfo(id: number): Observable<ResponseData> {
    return this._http.get(`/goods/class/get/${id}`);
  }

  /**
   * 新增
   * @param {any} item
   * @returns {ResponseData}
   */
  addGoodsClassInfo(item: any): Observable<ResponseData> {
    return this._http.post('/goods/class/add', item);
  }

  /**
   * 编辑数据
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  editGoodClassInfo(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/goods/class/edit/${id}`, item);
  }
  /**
   * 编辑数据
   * @param {number} id
   * @param {any} item
   * @returns {ResponseData}
   */
  changeStatusGoodClassInfo(id: number, item: any): Observable<ResponseData> {
    return this._http.post(`/goods/class/change_status/${id}`, item);
  }

  /**
   * 删除数据
   * @param {number[]} ids
   */
  removeGoodClassInfo(ids: number[]): Observable<ResponseData> {
    return this._http.post('/goods/class/delete', { ids: ids });
  }
}
