import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { ObtainService } from '../../../../service/obtain.service';
import { NzMessageService } from 'ng-zorro-antd';
import { filterSysCompany } from '../../../../utils/utils';
import { _HttpClient } from '@delon/theme';
import { filterObjEmpty } from '../../../../utils/utils-function';

@Component({
  selector: 'app-obtain-customer-balance-sheet-list',
  templateUrl: './list.component.html',
})
export class ObtainCustomerBalanceSheetListComponent extends TableBasis
  implements OnInit {
  sumData: any = {
    hk_qc_moneys_sum: 0,
    hk_dh_moneys_sum: 0,
    hk_cd_moneys_sum: 0,
    hk_zk_moneys_sum: 0,
    hk_yt_moneys_sum: 0,
    hk_jz_moneys_sum: 0,
    hk_hk_moneys_sum: 0,
    hk_qk_moneys_sum: 0,
    hk_khzz_moneys_sum: 0,
    bzj_qc_moneys_sum: 0,
    bzj_dh_moneys_sum: 0,
    bzj_cd_moneys_sum: 0,
    bzj_zk_moneys_sum: 0,
    bzj_hz_moneys_sum: 0
  }
  /** 加载动画 */
  loading: boolean;
  url: string = '/payment/sales_person_customer_balance/list';
  exportUrl: string = '/payment/sales_person_customer_balance/export';
  params: any = {
    sys_company_id: this.userBindSysCompany[0].id,
  };
  /** 表格数据 */
  data = [];
  /** 总页数 */
  total: number = 0;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 10;
  /** 当前页码 */
  pageIndex = 1;
  /** 导出参数 */
  exportParams: any = null;
  /** 每页显示数量 */
  pageSize = 10;
  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属公司',
        },
      },
      operator_name: {
        type: 'string',
        title: '业务员',
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      is_write_off: {
        type: 'string',
        title: '发货单未核销总额',
        enum: [{ label: '核销完', value: 1 }, { label: '未核销完', value: 2 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择发货单未核销总额状态', spanLabelFixed: 120, }
      },

    },
  };
  /** 表格栏目字段定义 */
  tableColumn: any[] = [
    { title: '所属公司', index: 'companies_alias' },
    { title: '部门', index: 'dept' },
    { title: '业务员', index: 'operator_name' },
    { title: '配送公司', index: 'delivery_company' },

    { title: '期初', index: 'hk_qc_moneys' },
    { title: '电汇', index: 'hk_dh_moneys' },
    { title: '承兑', index: 'hk_cd_moneys' },
    { title: '转款', index: 'hk_zk_moneys' },
    { title: '余额汇总', index: 'hk_yt_moneys' },
    { title: '发货单未核销总额', index: 'hk_fhd_moneys' },
    { title: '核销后客户余额', index: 'hk_hxhkh_moneys' },
    { title: '借支金额', index: 'hk_jz_moneys' },
    { title: '还款金额', index: 'hk_hk_moneys' },
    { title: '欠款金额', index: 'hk_qk_moneys' },
    { title: '客户最终余额', index: 'hk_khzz_moneys' },

    { title: '期初', index: 'bzj_qc_moneys' },
    { title: '电汇', index: 'bzj_dh_moneys' },
    { title: '承兑', index: 'bzj_cd_moneys' },
    { title: '转款', index: 'bzj_zk_moneys' },
    { title: '保证金汇总', index: 'bzj_hz_moneys' }
  ]
  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService,
    private http: _HttpClient,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.getData()
  }

  getData(): this {
    this.sumData = {
      hk_qc_moneys_sum: 0,
      hk_dh_moneys_sum: 0,
      hk_cd_moneys_sum: 0,
      hk_zk_moneys_sum: 0,
      hk_yt_moneys_sum: 0,
      hk_fhd_moneys_sum: 0,
      hk_hxhkh_moneys_sum: 0,
      hk_jz_moneys_sum: 0,
      hk_hk_moneys_sum: 0,
      hk_qk_moneys_sum: 0,
      hk_khzz_moneys_sum: 0,
      bzj_qc_moneys_sum: 0,
      bzj_dh_moneys_sum: 0,
      bzj_cd_moneys_sum: 0,
      bzj_zk_moneys_sum: 0,
      bzj_hz_moneys_sum: 0
    }
    this.exportParams = filterObjEmpty(this.params)
    this.loading = true;
    this.http.get(this.url, this.params).subscribe((res) => {
      this.loading = false;
      if (res.code === 0) {
        res.data.forEach(ele => {
          ele.operator_name = ele.operator_id + ' ' + ele.operator_name
          ele.delivery_company = ele.delivery_company_id + ' ' + ele.company_name
          ele.dept = ele.dept_id + ' ' + ele.dept_name
          this.sumData.hk_qc_moneys_sum += ele.hk_qc_moneys
          this.sumData.hk_dh_moneys_sum += ele.hk_dh_moneys
          this.sumData.hk_cd_moneys_sum += ele.hk_cd_moneys
          this.sumData.hk_zk_moneys_sum += ele.hk_zk_moneys
          this.sumData.hk_yt_moneys_sum += ele.hk_yt_moneys
          this.sumData.hk_fhd_moneys_sum += ele.hk_fhd_moneys
          this.sumData.hk_hxhkh_moneys_sum += ele.hk_hxhkh_moneys
          this.sumData.hk_jz_moneys_sum += ele.hk_jz_moneys
          this.sumData.hk_hk_moneys_sum += ele.hk_hk_moneys
          this.sumData.hk_qk_moneys_sum += ele.hk_qk_moneys
          this.sumData.hk_khzz_moneys_sum += ele.hk_khzz_moneys
          this.sumData.bzj_qc_moneys_sum += ele.bzj_qc_moneys
          this.sumData.bzj_dh_moneys_sum += ele.bzj_dh_moneys
          this.sumData.bzj_cd_moneys_sum += ele.bzj_cd_moneys
          this.sumData.bzj_zk_moneys_sum += ele.bzj_zk_moneys
          this.sumData.bzj_hz_moneys_sum += ele.bzj_hz_moneys
        });
        this.total = res.count
        this.data = res.data;
      }
    });
    return this;
  }
  // text搜索
  inputSearch(item) {
    if (item.type == "search") {
      this.params.keyword = item.value
    } else if (item.type == "clear") {
      delete this.params.keyword
    } else if (item.type == "clearAdvanced") {
      this.params.sys_company_id = this.userBindSysCompany[0].id
      delete this.params.operator_name
      delete this.params.delivery_company_name
      delete this.params.is_write_off
    }
    this.pi = 1;
    this.params.pi = 1
    this.getData()
  }

  /**
  * 高级查询回调
  * @param {any} value 查询参数
  */
  searchCallback(value: any): void {
    delete this.params.operator_name
    delete this.params.delivery_company_name
    delete this.params.is_write_off
    this.params = { ...this.params, ...filterObjEmpty(value) }
    this.pi = 1;
    this.params.pi = 1
    this.getData()
  }

  changePageIndex(pageIndex) {
    this.pi = pageIndex;
    this.params.pi = pageIndex
    this.getData();
  }
  changePageSize(pageSize) {
    this.ps = pageSize;
    this.params.ps = pageSize;
    this.getData();
  }
  // /**
  //  * 查看
  //  * @param {any} data 行数据
  //  */
  // viewPage(data): void {
  //   this.router.navigate(['/obtain/hkdlb', data.id], {
  //     queryParams: this.exportParams,
  //   });
  // }
  // /**
  //  * 销售申请
  //  * @param {any} data 行数据
  //  */
  // viewSaleRequest(data): void {
  //   this.router.navigate(['/marketing/salereq', data.sale_request_id], {
  //     queryParams: this.exportParams,
  //   });
  // }
}
