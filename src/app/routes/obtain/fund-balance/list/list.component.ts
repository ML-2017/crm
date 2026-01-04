import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ObtainZjyebAdvancedQueryComponent } from '../advanced-query/advanced-query.component';
import { filterSysCompany } from '../../../../utils/utils';
import { ObtainFundBalanceDetailComponent } from '../fund-balance-detail/detail.component';
@Component({
  selector: 'app-recognition-zjyeb-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class ObtainFundBalanceListComponent extends TableBasis implements OnInit {
  url: string = '/balance/list';
  exportUrl: string = '/balance/export';
  /** 加载动画 */
  loading: boolean;
  /** 表格数据 */
  data = [];
  /** 当前页码 */
  pageIndex = 1;
  /** 查询参数 */
  params: any = null;
  /** 导出参数 */
  exportParams: any = null;
  /** 每页显示数量 */
  pageSize = 15;
  /** 合计数据 */
  sums: any = null;
  /** 高级查询组件 */
  advancedQueryCom: any = ObtainZjyebAdvancedQueryComponent;
  /** 表格栏目字段定义 */
  tableColumn: any[] = [
    {
      title: '所属公司', index: 'organize.name',
    },
    { title: '业务员', index: 'operator_name' },
    { title: '配送公司', index: 'company_name' },
    { title: '期初', index: 'qc' },
    { title: '借方', index: 'jf' },
    { title: '贷方', index: 'df' },
    { title: '余额', index: 'ysye' },
    { title: '现款订单占用', index: 'order_occupancy_of_cash' },
    { title: '借支订单占用', index: 'order_occupancy_of_borrow' },
    { title: '发货占用', index: 'lockmny' },
    { title: '预计借支', index: 'expected_borrowing' },
    { title: '转退款待出', index: 'trans_amount_wait_out', showPoint: true },
    { title: '转退款待入', index: 'trans_amount_wait_in', showPoint: true },
    { title: '未核销借支', index: 'borrow_apportion' },
    { title: '信用余额', index: 'credit_balance' },
    { title: '期初', index: 'bzjqc' },
    { title: '借方', index: 'bzjjf' },
    { title: '贷方', index: 'bzjdf' },
    { title: '转退款待出', index: 'trans_bond_wait_out', showPoint: true },
    { title: '转退款待入', index: 'trans_bond_wait_in', showPoint: true },
    { title: '期末', index: 'bzjye' },
  ];
  searchSchema: SFSchema = {
    properties: {
      month: {
        type: 'string',
        title: '月份',
        default: new Date().getMonth() + 1,
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        default: 1,
      },
      operator_id: {
        type: 'string',
        title: '业务员',
      },
      company_id: {
        type: 'string',
        title: '配送公司',
      },
    },
    required: ['sys_company_id', 'month'],
  };
  columns: STColumn[] = [];

  constructor(
    private http: _HttpClient,
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  getData(params): this {
    this.exportParams = {
      sys_company_id: params.sys_company_id,
      company_id: params.company_id,
      operator_id: params.operator_id,
      month: params.month
    }
    this.loading = true;
    this.http.get(this.url, params).subscribe((res) => {
      this.loading = false;
      if (res.code === 0) {
        this.sums = {
          qc: res.sums.qc_sum,
          jf: res.sums.jf_sum,
          df: res.sums.df_sum,
          ysye: res.sums.ysye_sum,
          order_occupancy_of_cash: res.sums.order_occupancy_of_cash_sum,
          order_occupancy_of_borrow: res.sums.order_occupancy_of_borrow_sum,
          lockmny: res.sums.lockmny_sum,
          expected_borrowing_sum: res.sums.expected_borrowing_sum,
          trans_amount_wait_out: res.sums.trans_amount_wait_out_sum,
          trans_amount_wait_in: res.sums.trans_amount_wait_in_sum,
          borrow_apportion: res.sums.borrow_apportion_sum,
          credit_balance: res.sums.credit_balance_sum,
          bzjqc: res.sums.bzjqc_sum,
          bzjjf: res.sums.bzjjf_sum,
          bzjdf: res.sums.bzjdf_sum,
          trans_bond_wait_out: res.sums.trans_bond_wait_out_sum,
          trans_bond_wait_in: res.sums.trans_bond_wait_in_sum,
          bzjye: res.sums.bzjye_sum,

        };
        res.data.forEach(ele => {
          if (ele.operator) {
            ele.operator_name = `${ele.operator.id} ${ele.operator.name}`
          }
          if (ele.company) {
            ele.company_name = `${ele.company.id} ${ele.company.name}`
          }
        });
        this.data = res.data;
      }
    });
    return this;
  }
  /**
   * 查看详情
   */
  openDetail(item, col): void {
    const DETAIL_COLUMN_INDEXES = new Set([
      'trans_amount_wait_out',
      'trans_amount_wait_in',
      'trans_bond_wait_out',
      'trans_bond_wait_in'
    ]);

    const TYPE_MAP = {
      'trans_amount_wait_out': [1, 1],
      'trans_amount_wait_in': [1, 2],
      'trans_bond_wait_out': [2, 1],
      'trans_bond_wait_in': [2, 2]
    };

    // 快速判断是否需要处理，不符合直接返回
    if (!DETAIL_COLUMN_INDEXES.has(col.index)) return;

    const [kx_type, zk_type] = TYPE_MAP[col.index]

    const params = {
      delivery_company_id: this.deepGet(item, 'company.id'),
      sys_company_id: this.deepGet(item, 'organize.sys_company_id'),
      operator_id: this.deepGet(item, 'operator.id'),
      kx_type,
      zk_type
    };

    this.modal.create(
      ObtainFundBalanceDetailComponent,
      { record: params, type: 'balance' },
      { size: 1400 }
    ).subscribe();
  }

  /**
  * 高级查询回调
  * @param {any} value 查询参数
  */
  searchCallback(value: any): void {
    this.params = value;
    this.getData(value);
  }
}
