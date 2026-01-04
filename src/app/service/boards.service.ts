import { Injectable } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import {
  ResponseListData,
  PageParam,
  ResponseData,
} from 'app/interface/basis.interface';
import {
  AreaCodeAndTypeForm,
  TerminalStatForm,
} from 'app/routes/boards/boards.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BoardsService {
  public http: _HttpClient;

  constructor(private _http: _HttpClient) {
    this.http = this._http;
  }

  /**
   * @description: 驾驶舱公共接口 -> 获取不同区域的终端数(地图使用)
   * @param {AreaCodeAndTypeForm} params
   */
  getStatisticByAreaCode(
    params: AreaCodeAndTypeForm,
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/getStatisticByAreaCodeAndType', params);
  }

  /**
   * @description: 驾驶舱公共接口 -> 获取不同区域下终端统计数据
   * @param {AreaCodeAndTypeForm} params
   */
  terminalStatistics(params: TerminalStatForm): Observable<ResponseListData> {
    return this.http.get('/cabin/getTerminalStatistics', params);
  }

  /**
   * @description: 驾驶舱公共接口 -> 目标金额完成情况
   * @param {string}    url     请求地址
   * @param {PageParam} params  分页
   * @param {Object}    data    {target}必须是 month、year、total三个参数之一分别代表当月，年度，累计
   */
  targetAchieve(
    url: string,
    params: PageParam,
    data: object,
  ): Observable<ResponseListData> {
    return this.http.get(url, { ...params, ...data });
  }

  /**
   * @description: 驾驶舱公共接口 -> 重点产品销量情况
   * @param {PageParam} params  分页
   * @param {Object} data  请求参数
   */
  keyProductList(
    url: string,
    params: PageParam,
    data: object,
  ): Observable<ResponseListData> {
    return this.http.get(url, { ...params, ...data });
  }

  /**
   * @description: 驾驶舱公共接口 -> 获取排行
   * @param {PageParam} params  分页
   * @param {Object}    data 	  {time}参数必须为 year,month,week三个常量之一
   */
  rankList(
    url: string,
    params: PageParam,
    data: object,
  ): Observable<ResponseListData> {
    return this.http.get(url, { ...params, ...data });
  }

  /** ================================================== 中心驾驶舱 ============================================ */

  /**
   * @description: 中心驾驶舱 -> 获取销售地区排行
   * @param {PageParam} params  分页
   * @param {Object}    data 	  {time}参数必须为 year,month,week三个常量之一
   */
  getSaleAreaRank(
    params: PageParam,
    data: {
      time: 'year' | 'month' | 'week';
    },
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/core/sale.area.sort', { ...params, ...data });
  }

  /**
   * @description: 中心驾驶舱 -> 目标金额完成情况
   * @param {PageParam} params  分页
   * @param {Object}    data    {target}必须是 month、year、total三个参数之一分别代表当月，年度，累计
   */
  getTargetAchieve(
    params: PageParam,
    data: {
      target: 'month' | 'year' | 'total';
    },
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/core/target.achieve', { ...params, ...data });
  }

  /**
   * @description: 中心驾驶舱 -> 重点产品销量情况
   * @param {PageParam} params  分页
   */
  getProductSale(params: PageParam): Observable<ResponseListData> {
    return this.http.get('/cabin/product/year.on.year.sale', params);
  }
  /**
   * @description: 中心驾驶舱 -> 指标分数完成情况
   * @param {PageParam} params  分页
   */

  getTargetPoint(
    params: PageParam,
    data: {
      target: 'month' | 'year' | 'total';
    },
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/core/target.point', { ...params, ...data });
  }

  /** ================================================== 重点产品驾驶舱 ============================================ */
  /**
   * @description: 重点产品驾驶舱 -> 销量占比
   */
  getProductRate(): Observable<ResponseData> {
    return this.http.get('/cabin/product/rate.of.sale');
  }

  /**
   * @description: 重点产品驾驶舱 -> 部门销售分布
   * @param {PageParam} params  分页
   */
  getSalesDepartment(params: PageParam): Observable<ResponseListData> {
    return this.http.get('/cabin/product/department.sales', params);
  }

  /**
   * @description: 重点产品驾驶舱 -> 销售总额
   */
  getSalesTotal(): Observable<ResponseData> {
    return this.http.get('/cabin/product/total.sales');
  }

  /** ================================================== 部门驾驶舱 ============================================ */
  /**
   * @description: 部门驾驶舱 -> 获取销售地区排行
   * @param {PageParam} params  分页
   * @param {Object}    data 	  {dept_id}部门id
   * @param {Object}    data 	  {time}参数必须为 year,month,week三个常量之一
   */
  departRank(
    params: PageParam,
    data: {
      time: 'year' | 'month' | 'week';
      dept_id: string;
    },
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/depart/member.sales.top', {
      ...params,
      ...data,
    });
  }
  /**
   * @description: 部门驾驶舱 -> 目标金额完成情况
   * @param {PageParam} params  分页
   * @param {Object}    data 	  {dept_id}部门id
   * @param {Object}    data 	  {time}参数必须为 year,month,week三个常量之一
   */
  departTargetAchieve(
    params: PageParam,
    data: {
      target: 'month' | 'year' | 'total';
      dept_id: string;
    },
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/depart/depart.target.achieve', {
      ...params,
      ...data,
    });
  }
  /**
   * @description: 部门重点产品驾驶舱 -> 重点产品销量占比
   */
  departKeyProductRate(
    params: PageParam,
    data: {
      dept_id: string;
    },
  ): Observable<ResponseData> {
    return this.http.get('/cabin/depart_import_prod/year.on.year.sale', {
      ...params,
      ...data,
    });
  }

  /**
   * @description: 部门重点产品驾驶舱 -> 指标分数完成情况
   * @param {PageParam} params  分页
   */

  departTargetPoint(
    params: PageParam,
    data: {
      target: 'month' | 'year' | 'total';
      dept_id: string;
    },
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/depart/depart.target.point', {
      ...params,
      ...data,
    });
  }

  /**
   * @description: 部门重点产品驾驶舱 -> 销量占比
   */
  departProductRate(data: object): Observable<ResponseData> {
    return this.http.get(
      '/cabin/depart_import_prod/depart.rate.of.sales',
      data,
    );
  }

  /**
   * @description: 部门重点产品驾驶舱 -> 销量分布
   */
  departProductDepart(
    params: PageParam,
    data: object,
  ): Observable<ResponseData> {
    return this.http.get('/cabin/depart_import_prod/depart.sales', {
      ...params,
      ...data,
    });
  }

  /**
   * @description: 部门重点产品驾驶舱 -> 销量总额
   */
  departProductSales(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/depart_import_prod/imp.prod.sales', data);
  }
  /** ================================================== 产品驾驶舱 ============================================ */

  /**
   * @description: 产品驾驶舱 -> 指标完成情况
   */
  saleTargetCompletion(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/product_sales/salesTargetCompletion', {
      ...data,
    });
  }
  /**
   * @description: 产品驾驶舱 -> 产品销售总额
   */
  saleTotal(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/product_sales/goods.sales.money', {
      ...data,
    });
  }
  /**
   * @description: 产品驾驶舱 -> 销量趋势
   * 类型 money 销售金额 score 分值
   */
  saleTrend(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/product_sales/salesTrend', {
      ...data,
    });
  }

  /**
   * @description: 产品驾驶舱 -> 销量配送信息
   */
  saleDistributionInfo(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/product_sales/saleDistributionInfo', {
      ...data,
    });
  }

  /**
   * @description: 产品驾驶舱 -> 产品部门分布
   */
  goodsDistribute(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/product_sales/goods.depart.distribute', {
      ...data,
    });
  }

  /**
   * @description: 产品驾驶舱 -> 销售情况产品分数
   */
  goodsScoreRate(data: object): Observable<ResponseData> {
    return this.http.get('/cabin/product_sales/good.score.rate', {
      ...data,
    });
  }
  /** ================================================== 纯销看板驾驶舱 ============================================ */
  /**
 * @description: 驾驶舱纯销看板 -> 获取不同区域的终端数(地图使用)
 * @param {AreaCodeAndTypeForm} params
 */
  getPureSaleStatisticsByMapCode(
    params: AreaCodeAndTypeForm,
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/pure_sale/getStatisticsByMapCode', params);
  }
  /**
 * @description: 驾驶舱纯销看板 -> 地图上方数据
 * @param {any} params
 */
  getStatisticsByTerminalLevel(
    params: any,
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/pure_sale/getStatisticsByTerminalLevel', params);
  }
  /**
* @description: 驾驶舱纯销看板 -> 地图左边数据
* @param {any} params
*/
  getTerminalSalesByLevel(
    params: any,
  ): Observable<ResponseListData> {
    return this.http.get('/cabin/pure_sale/getTerminalSalesByLevel', params);
  }


  /** ================================================== 销售行为看板驾驶舱 ============================================ */

  /**
* @description: 驾驶舱销售行为看板 -> 地图左上数据
*/
  getTodayVisitWarning(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/today_visit_warning');
  }

  /**
* @description: 驾驶舱销售行为看板 -> 地图左下数据
*/
  getTonlineDataStatisticsg(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/online_data_statistics');
  }
  /**
* @description: 驾驶舱销售行为看板 -> 地图左下数据
*/
  getTodayVisitCompleteRate(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/today_visit_complete_rate');
  }

  /**
* @description: 驾驶舱销售行为看板 -> 地图左下数据
*/
  getDeptPlanCompleteRate(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/dept_plan_complete_rate');
  }

  /**
* @description: 驾驶舱销售行为看板 -> 重点产品销售排行
*/
  getSaleDataStatistics(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/sale_data_statistics');
  }

  /**
* @description: 驾驶舱销售行为看板 -> 重点产品销售排行
*/
  getImportantGoodsRank(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/important_goods_rank');
  }

  /**
* @description: 驾驶舱销售行为看板 -> 地图
*/
  getMapVisitList(): Observable<ResponseListData> {
    return this.http.get('/cabin/market_dashboard/map_visit_list');
  }

  /**
* @description: 驾驶舱销售行为看板 -> 当日订单/拜访
*/
getAvgOrderAndVisitList(): Observable<ResponseListData> {
  return this.http.get('/cabin/market_dashboard/avg_order_and_visit');
}
}
