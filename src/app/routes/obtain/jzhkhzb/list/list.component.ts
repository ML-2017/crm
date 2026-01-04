import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { UFService } from '../../../../service/uf.service';
import { ObtainService } from '../../../../service/obtain.service';
import { filterSysCompany } from '../../../../utils/utils';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { NzMessageService } from 'ng-zorro-antd';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-obtain-jzhkhzb-list',
  templateUrl: './list.component.html',
})
export class ObtainJzhkhzbListComponent extends TableBasis implements OnInit {
  url: string = '/jz/report/summary-list';
  exportUrl: string = '/jz/report/summary-list/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  // 部门数据
  deptData: any[] = [];
  searchSchema: SFSchema = {
    properties: {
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
      user_name: {
        type: 'string',
        title: '区域经理',
      },
      operator_name: {
        type: 'string',
        title: '业务员',
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
      },
      id: {
        type: 'string',
        title: '借支单号',
        ui: { placeholder: '请输入借支单号' },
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
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' },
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
        title: '欠款金额',
        enum: [
          { label: '有', value: 0 },
          { label: '无', value: 1 },
        ],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择欠款金额',
        },
      },
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'rowno', type: 'checkbox', fixed: 'left' },
    { title: '借支单号', index: 'id', width: '80px', fixed: 'left' },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '配送公司', index: 'company', render: 'company' },
    { title: '借支日期', index: 'start_at' },
    { title: '借支金额（元）', index: 'amount', render: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '计息金额', index: 'interest_amount' },
    { title: '累计还款金额', index: 'amount_repaid', render: 'amount_repaid', key: 'amount_repaid', statistical: { type: 'sum', currency: false } },
    { title: '欠款金额', index: 'amount_weihuan', render: 'amount_weihuan', key: 'amount_weihuan', statistical: { type: 'sum', currency: false } },
    { title: '回款周期', index: 'memo' },
    { title: '计划还款日期', index: 'plan_repayment_at' },
    { title: '付款方式', index: 'sale_request.payment_type_name' },
    { title: '借支类别', index: 'type', render: 'type', },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '大部门', index: 'big_dept_name' },
    { title: '区域经理', index: 'manager.name', render: 'manager' },
  ];

  constructor(
    private _ufService: UFService,
    private _injector: Injector,
    private _obtainService: ObtainService,
    public msg: NzMessageService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this._ufService.deptSelect().subscribe((data: any[]) => {
      this.deptData = data;
    });
  }

  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['/obtain/hkdlb', data.id], {
      queryParams: this.exportParams,
    });
  }
  /**
   * 销售申请
   * @param {any} data 行数据
   */
  viewSaleRequest(data): void {
    this.router.navigate(['/marketing/salereq', data.sale_request_id], {
      queryParams: this.exportParams,
    });
  }
}
