import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-bond-sz-detail-list',
  templateUrl: './list.component.html',
})
export class BondGSDetailListComponent extends TableBasis implements OnInit {
  url: string = '/bond/dtl/list';
  exportUrl: string = '/bond/dtl/export';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: { widget: 'select', allowClear: true, placeholder: '请选择所属公司' },
      },
      deal_time_from: {
        type: 'string',
        title: '交易日期',
        ui: {
          widget: 'date',
          end: 'deal_time_to',
          format: 'YYYY-MM-DD'
        },
      },
      deal_time_to: {
        type: 'string',
        title: '交易日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD'
        },
      },
      source: {
        type: 'string',
        title: '来源',
        enum: this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'],
        ui: {
          widget: 'select',
          placeholder: '请选择来源',
          allowClear: true,
        },
      },
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BOND.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择类型',
          allowClear: true,
        },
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
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      customer: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员名称'
        },
      },
      company: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司名称'
        },
      },
      real_payee: {
        type: 'string',
        title: '实际打款人',
        ui: {
          placeholder: '请输入实际打款人名称'
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', width: '80px', fixed: 'left' },
    {
      title: '所属公司', index: 'bond.sys_company_name', width: '100px', fixed: 'left',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '交易日期', index: 'deal_time', renderTitle: 'dealTime', width: '100px', fixed: 'left' },
    {
      title: '来源', index: 'source_type_name', width: '80px', fixed: 'left',
      filter: {
        key: 'sources',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.DTL.SOURCE'], 'label', 'value'),
      },
    },
    {
      title: '类型', index: 'type', width: '80px', fixed: 'left',
      format: (item) => {
        return this.cacheService.getNone('ddl')['BOND.TYPE'].filter((v) => v.value == item.type)[0].label;
      },
      filter: {
        key: 'type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.TYPE'], 'label', 'value'),
      },
    },
    { title: '审批状态', index: '_flow.status_name' },
    { title: '部门名称', index: 'dept_name', render: 'dept', renderTitle: 'dept' },
    { title: '业务员', index: 'operator_name', render: 'operator_name', filter: { type: 'keyword', key: 'customer' } },
    { title: '配送公司', index: 'delivery_company_name', render: 'company', filter: { type: 'keyword', key: 'company' } },
    { title: '金额', index: 'money', key: 'money', statistical: { type: 'sum', currency: false } },
    { title: '实际打款人', index: 'real_payee', filter: { type: 'keyword', key: 'real_payee' } },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.countFiexdW(this.columns);
  }
}
