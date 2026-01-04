import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { month } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-cd-poundage-detail-list',
  templateUrl: './list.component.html',
})
export class ReportCdPoundageDetailListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/apply/export_receivable_list';
  exportUrl: string = '/deposit/apply/export_receivable';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      'dept_ids[]': {
        type: 'string',
        title: '部门名称',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      start_apply_time: {
        type: 'string',
        title: '结算日期',
        ui: { widget: 'date', end: 'end_apply_time' }
      },
      end_apply_time: {
        type: 'string',
        title: '结算日期',
        ui: { widget: 'date' }
      },
      start_year: {
        type: 'string',
        title: '开始年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY-MM',
        }
      },
      end_year: {
        type: 'string',
        title: '结束年度',
        ui: {
          widget: 'date',
          mode: 'year',
          format: 'YYYY-MM',
        }
      },
      start_month: {
        type: 'string',
        title: '开始月度',
        enum: month().map(v => ({ label: v, value: v })),
        ui: {
          widget: 'select',
          placeholder: '请选择开始月度',
          allowClear: true,
        }
      },
      end_month: {
        type: 'string',
        title: '结束月度',
        enum: month().map(v => ({ label: v, value: v })),
        ui: {
          widget: 'select',
          placeholder: '请选择结束月度',
          allowClear: true,
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: 'JS单号', index: 'id' },
    { title: 'JS年度', index: 'year' },
    { title: 'JS月度', index: 'month' },
    { title: 'JS日期', type: 'date', index: 'created_at', renderTitle: 'createdAt' },
    { title: '所属公司', index: 'sys_company_name' },
    { title: '部门名称', renderTitle: 'dept', index: 'dept_name' },
    { title: '承兑回款金额', index: 'receivable_money' },
    { title: '承兑扣点', index: 'deduct_point' },
    { title: '承兑手续费', index: 'service_fee' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
