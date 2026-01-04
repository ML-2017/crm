import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-settlement-bgz-receivables-detail-list',
  templateUrl: './list.component.html',
})
export class SettlementBgzReceivablesDetailListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/deliver_detail/export_receivable_list';
  exportUrl: string = '/deposit/deliver_detail/export_receivable';

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      ddate_from: {
        type: 'string',
        title: '发货日期起',
        ui: {widget: 'date', end: 'ddate_to', format: 'YYYY-MM-DD'}
      },
      ddate_to: {
        type: 'string',
        title: '发货日期止',
        ui: {widget: 'date', format: 'YYYY-MM-DD'}
      },
      cdlcode: {
        type: 'string',
        title: '发货单号',
        ui: {placeholder: '请输入发货单号'},
      },
      sale_request_code: {
        type: 'string',
        title: '销售申请单号',
        ui: {placeholder: '请输入销售申请单号'},
      },
      cstname: {
        type: 'string',
        title: '区域经理',
        ui: {placeholder: '请输入区域经理'},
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
          dropdownStyle: {'height': '50vh', 'overflow-y': 'auto'},
        }
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: {placeholder: '请输入业务员'},
      },
      send_company_name: {
        type: 'string',
        title: '配送公司',
        ui: {placeholder: '请输入配送公司'},
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {placeholder: '请输入货品名称'},
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {placeholder: '请输入货品规格'},
      },
      hxw: {
        type: 'string',
        title: '核销状态',
        enum: [{label: '未核销', value: 0}, {label: '已核销', value: 1}],
        ui: {
          widget: 'select',
          placeholder: '请选择核销状态',
          allowClear: true,
        },
      },
      hx_time_from: {
        type: 'string',
        title: '核销日期',
        ui: {widget: 'date', end: 'hx_time_to', format: 'YYYY-MM-DD'}
      },
      hx_time_to: {
        type: 'string',
        title: '核销日期',
        ui: {widget: 'date', format: 'YYYY-MM-DD'}
      },
    }
  };
  
  columns: STColumn[] = [
    { title: '编号', index: 'id', width: '60px', fixed: 'left' },
    { title: '所属公司', index: 'sys_company.name', 
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '销售单号', index: 'sale_request_id', type: 'link', width: '80px', fixed: 'left',
      click: (item) => {
        this.router.navigate(['/marketing/salereq', item.sale_request_id], {queryParams: this.exportParams});
      }
    },
    { title: '区域经理', index: 'cstname', render: 'cst', filter: {type: 'keyword'} },
    { title: '部门名称', index: 'cdepname', render: 'dept', renderTitle: 'dept' },
    { title: '发货日期', index: 'ddate' },
    { title: '业务员', index: 'cpersonname', render: 'cperson', filter: {type: 'keyword'} },
    { title: '配送公司', index: 'ccusname', filter: {type: 'keyword', key: 'send_company_name'} },
    { title: '货品名称', index: 'cinvname', render: 'goods', filter: {type: 'keyword', key: 'goods_name'} },
    { title: '货品规格', index: 'cinvstd', filter: {type: 'keyword', key: 'goods_type'} },
    { title: '货品批号', index: 'cbatch' },
    { title: '发货数量', index: 'iquantity', key: 'iquantity', statistical: {type: 'sum', currency: false } },
    { title: '报价', index: 'iquotedprice' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '无税金额', index: 'imoney', key: 'imoney', statistical: {type: 'sum', currency: false } },
    { title: '税额', index: 'itax', key: 'itax', statistical: {type: 'sum', currency: false } },
    { title: '价税合计', index: 'isum', key: 'isum', statistical: {type: 'sum', currency: false } },
    { title: '折扣额', index: 'idiscount', key: 'idiscount', statistical: {type: 'sum', currency: false } },
    { title: 'JSL', index: 'jsl', type: 'yn' },
    { title: '核销状态', index: 'hxw', type: 'tag',  
      filter: {
        menus: [{text: '未核销', value: 0}, {text: '已核销', value: 1}],
        multiple: false,
      },
      tag: {
        0: { text: '未核销', color: '' },
        1: { text: '已核销', color: 'green' },
      }
    },
    { title: '已核销', index: 'sum_amount', key: 'sum_amount', statistical: {type: 'sum', currency: false } },
    { title: '未核销', index: 'diff_hx_money', key: 'diff_hx_money', statistical: {type: 'sum', currency: false } },
  ];

  constructor(
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}

  add(): void {
    // this.modal
    //   .createStatic(FormEditComponent, { i: { id: 0 } })
    //   .subscribe(() => this.st.reload());
  }

}
