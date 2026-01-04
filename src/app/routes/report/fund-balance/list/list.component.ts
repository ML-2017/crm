import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ReportZjyebAdvancedQueryComponent } from '../advanced-query/advanced-query.component';
import { filterSysCompany } from '../../../../utils/utils';
import { sgSearchCallback } from '../../../../interface/from.interface';
import { ObtainFundBalanceDetailComponent } from '../../../obtain/fund-balance/fund-balance-detail/detail.component';
@Component({
  selector: 'app-report-zjyeb-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class ReportFundBalanceListComponent extends TableBasis implements OnInit {
  url: string = '/sg_balance/list';
  exportUrl: string = '/sg_balance/export';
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
  advancedQueryCom: any = ReportZjyebAdvancedQueryComponent;
  /** 表格栏目字段定义 */
  tableColumn: any[] = [
    {
      title: '所属公司', index: 'sys_company.name',
    },
    { title: '打款人', index: 'payer_name' },
    { title: '期初', index: 'shbzj_qc' },
    { title: '借方', index: 'shbzj_jf' },
    { title: '贷方', index: 'shbzj_df' },
    { title: 'NCC退款待出', index: 'shbzj_tkdmoney' },
    { title: 'NCC转款待出', index: 'shbzj_outzkdmoney' },
    { title: 'NCC转款待入', index: 'shbzj_inzkdmoney' },
    { title: 'NCC余额', index: 'shbzj_ye' },
    { title: '北极星转退款待出', index: 'shbzj_wait_out', showPoint: true },
    { title: '北极星转退款待入', index: 'shbzj_wait_in', showPoint: true },
    { title: '最终余额', index: 'shbzj_final_amount' },
    { title: '期初', index: 'dck_qc' },
    { title: '借方', index: 'dck_jf' },
    { title: '贷方', index: 'dck_df' },
    { title: 'NCC退款待出', index: 'dck_tkdmoney' },
    { title: 'NCC转款待出', index: 'dck_outzkdmoney' },
    { title: 'NCC转款待入', index: 'dck_inzkdmoney' },
    { title: 'NCC余额', index: 'dck_ye' },
    { title: '北极星转退款待出', index: 'dck_wait_out', showPoint: true },
    { title: '北极星转退款待入', index: 'dck_wait_in', showPoint: true },
    { title: '最终余额', index: 'dck_final_amount' },
  ];
  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        default: 1,
      },
      payer_id: {
        type: 'string',
        title: '打款人',
      },
    },
    required: ['sys_company_id', 'payer_id'],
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
      payer_id: params.payer_id,
    }
    this.loading = true;
    this.http.get(this.url, params).subscribe((res) => {
      this.loading = false;
      if (res.code === 0) {
        this.sums = {
          shbzj_qc_sum: res.sums.shbzj_qc_sum,
          shbzj_jf_sum: res.sums.shbzj_jf_sum,
          shbzj_df_sum: res.sums.shbzj_df_sum,
          shbzj_ye_sum: res.sums.shbzj_ye_sum,
          shbzj_tkdmoney_sum: res.sums.shbzj_tkdmoney_sum,
          shbzj_outzkdmoney_sum: res.sums.shbzj_outzkdmoney_sum,
          shbzj_inzkdmoney_sum: res.sums.shbzj_inzkdmoney_sum,
          shbzj_wait_out_sum: res.sums.shbzj_wait_out_sum,
          shbzj_wait_in_sum: res.sums.shbzj_wait_in_sum,
          shbzj_final_amount_sum: res.sums.shbzj_final_amount_sum,
          dck_qc_sum: res.sums.dck_qc_sum,
          dck_jf_sum: res.sums.dck_jf_sum,
          dck_df_sum: res.sums.dck_df_sum,
          dck_tkdmoney_sum: res.sums.dck_tkdmoney_sum,
          dck_outzkdmoney_sum: res.sums.dck_outzkdmoney_sum,
          dck_inzkdmoney_sum: res.sums.dck_inzkdmoney_sum,
          dck_ye_sum: res.sums.dck_ye_sum,
          dck_wait_out_sum: res.sums.dck_wait_out_sum,
          dck_wait_in_sum: res.sums.dck_wait_in_sum,
          dck_final_amount_sum: res.sums.dck_final_amount_sum,
        };
        res.data.forEach(ele => {
          if (ele.payer) {
            ele.payer_name = `${ele.payer.id} ${ele.payer.name}`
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
      'shbzj_wait_out',
      'shbzj_wait_in',
      'dck_wait_out',
      'dck_wait_in'
    ]);

    const TYPE_MAP = {
      'shbzj_wait_out': [1, 1],
      'shbzj_wait_in': [1, 2],
      'dck_wait_out': [2, 1],
      'dck_wait_in': [2, 2]
    };

    // 快速判断是否需要处理，不符合直接返回
    if (!DETAIL_COLUMN_INDEXES.has(col.index)) return;

    const [kx_type, zk_type] = TYPE_MAP[col.index]

    const params = {
      sys_company_id: this.deepGet(item, 'sys_company.id'),
      payer_id: this.deepGet(item, 'payer.id'),
      kx_type,
      zk_type
    };

    this.modal.create(
      ObtainFundBalanceDetailComponent,
      { record: params, type: 'sg_balance' },
      { size: 1400 }
    ).subscribe();
  }


  /**
  * 高级查询回调
  * @param {any} value 查询参数
  */
  searchCallback(value: sgSearchCallback): void {
    this.params = value;
    this.getData(value);
  }
}
