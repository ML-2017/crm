import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { ObtainService } from '../../../../service/obtain.service';
import { NzMessageService } from 'ng-zorro-antd';
import { filterSysCompany } from '../../../../utils/utils';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { ObtainJzdlbUpdateCreatorComponent } from '../update-creator/update-creator.component';

@Component({
  selector: 'app-obtain-jzdlb-list',
  templateUrl: './list.component.html',
  styleUrls: ['../jzdlb.view.less'],
})
export class ObtainJzdlbListComponent extends TableBasis implements OnInit {
  url: string = '/jz/record/list';
  exportUrl: string = '/jz/record/export';
  // 部门数据
  deptData: any[] = [];
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      type: {
        type: 'string',
        title: '借支类别',
        enum: [
          { label: '部门担保借支', value: 1 },
          { label: '客户信用额度', value: 2 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择借支类别',
        },
      },
      'sys_company_id[]': {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
      },
      operator_name: {
        type: 'string',
        title: '业务员',
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
      },
      user_name: {
        type: 'string',
        title: '区域经理',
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
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      start_at_begin: {
        type: 'string',
        title: '借支日期',
        ui: {
          widget: 'date',
          end: 'start_at_end',
          format: 'YYYY-MM-DD',
        },
      },
      start_at_end: {
        type: 'string',
        title: '借支日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      plan_repayment_at_begin: {
        type: 'string',
        title: '计划还款日期',
        ui: {
          widget: 'date',
          end: 'plan_repayment_at_end',
          format: 'YYYY-MM-DD',
        },
      },
      plan_repayment_at_end: {
        type: 'string',
        title: '计划还款日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        },
      },
      pay_off: {
        type: 'string',
        title: '是否还完',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择是否还完',
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'rowno', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', width: '100px', fixed: 'left', render: 'id' },
    {
      title: '销售申请单号',
      index: 'sale_request_id',
      type: 'link',
      click: item => {
        this.router.navigate([
          '/marketing/salereq',
          item.sale_request_id
        ]);
      },
    },
    { title: '账龄天数', index: 'days' },
    { title: '付款方式', index: 'sale_request.payment_type_name' },
    {
      title: '单据借支类别',
      index: 'type',
      render: 'type',
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '大部门', index: 'big_dept_name' },
    { title: '单据区域经理', index: 'manager', render: 'manager' },
    { title: '借支金额(元)', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '借支日期', sort: true, index: 'start_at' },
    { title: '计划还款日期', sort: true, index: 'plan_repayment_at' },
    { title: '回款周期', index: 'memo' },
    { title: '已还金额', index: 'amount_repaid', key: 'amount_repaid', statistical: { type: 'sum', currency: false } },
    { title: '欠款金额', index: 'amount_weihuan', key: 'amount_weihuan', statistical: { type: 'sum', currency: false } },
    { title: '计息借支类别', index: 'jx_type_name' },
    { title: '计息区域经理', index: 'jx_creator', render: 'jx_creator' },
    { title: '单据计息金额', index: 'interest_amount', key: 'interest_amount', statistical: { type: 'sum', currency: false } },
    { title: '已还计息金额', index: 'sum_interest_amount_repaid', key: 'sum_interest_amount_repaid', statistical: { type: 'sum', currency: false } },
    { title: '欠款计息金额', index: 'interest_amount_qiankuan', key: 'interest_amount_qiankuan', statistical: { type: 'sum', currency: false } },
    { title: '更新人', index: 'updater', render: 'updater' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService,
  ) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
    this._ufService.deptSelect().subscribe((data: any[]) => {
      this.deptData = data;
    });
  }

  /**
   * 是否禁用更新类别
   * @returns {boolean}
   */
  get isDisabledUpdateType(): boolean {
    return this.selectedRows.some(item => item.jx_type !== 1 || item.interest_amount_qiankuan <= 0) || this.selectedRows.length <= 0;
  }
  /**
   * 是否禁用更新区域经理
   * @returns {boolean}
   */
  get isDisabledUpdateManagerType(): boolean {
    if (this.selectedRows.length === 0) return false;
    const firstId = this.selectedRows[0].sys_company_id;
    return this.selectedRows.slice(1).every(item => item.sys_company_id === firstId);
  }


  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['/obtain/jzdlb', data.id], {
      queryParams: this.exportParams,
    });
  }

  /**
   * 更新计划还款日期和回款周期
   */
  updateTime(): void {
    this._obtainService.updatePlanRepaymentAt().subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 更新计息借支类别
   */
  updateType(): void {
    const ids: number[] = this.getRowCheckIds();
    this._obtainService.updateRecordType(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 更改计息区域经理 */
  updateManager(): void {
    const ids: number[] = this.getRowCheckIds();
    const sys_company_id = this.selectedRows[0].sys_company_id;
    this.modal
      .createStatic(ObtainJzdlbUpdateCreatorComponent, { i: { id: 0, ids: ids, sys_company_id: sys_company_id } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }
}
