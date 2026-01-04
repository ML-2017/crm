import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-discount-ticket-discount-details-price-list',
  templateUrl: './list.component.html',
})
export class DiscountTicketDiscountDetailsPriceListComponent extends TableBasis implements OnInit {
  url: string = '/ticket_discount/ledger/dtl/list?type=1';
  exportUrl: string = '/ticket_discount/ledger/dtl/export?type=1&export_type=2';

  searchSchema: SFSchema = {
    properties: {
      ledger_id: {
        type: 'string',
        title: '台账ID',
        ui: {
          placeholder: '请输入台账ID',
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
          dropdownStyle: { height: '50vh', 'overflow-y': 'auto' },
        },
      },
      company_name: {
        type: 'string',
        title: '商业名称',
        ui: {
          placeholder: '请输入商业名称',
        },
      },
      company_child_name: {
        type: 'string',
        title: '商业分子公司',
        ui: {
          placeholder: '请输入商业分子公司',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: {
          placeholder: '请输入货品名称',
        },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: {
          placeholder: '请输入货品ID',
        },
      },
      c_batch: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入批号',
        },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
        },
      },
      ds_date_from: {
        type: 'string',
        title: '配送日期',
        ui: { widget: 'date', end: 'ds_date_to', format: 'YYYY-MM-DD' },
      },
      ds_date_to: {
        type: 'string',
        title: '配送日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      },
      calc_type: {
        type: 'string',
        title: '票折计算模式',
        enum: this.cacheService.getNone('ddl')['TICKET_DISCOUNT_LEDGER.DTL.CALC_TYPE'],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择票折计算模式' }
      },
      is_deduct: {
        type: 'string',
        title: '剩余JS抵扣金额',
        enum: [
          { label: '已抵扣完', value: 1 },
          { label: '未抵扣完', value: 2 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择剩余JS抵扣金额' }
      },
      is_allocated: {
        type: 'string',
        title: '关联JS',
        enum: [
          { label: '已关联', value: 1 },
          { label: '未关联', value: 2 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择关联JS' }
      },
      created_at_from: {
        type: 'string',
        title: '创建日期',
        ui: { widget: 'date', end: 'created_at_to', format: 'YYYY-MM-DD' },
      },
      created_at_to: {
        type: 'string',
        title: '创建日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' },
      }
    },
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID',
      index: 'id',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
    },
    {
      title: '所属部门',
      render: 'dept',
    },
    {
      title: '商业名称',
      render: 'company',
    },
    {
      title: '商业分子公司',
      render: 'commercial_company',
    },
    {
      title: '货品',
      render: 'goods',
    },
    { title: '规格', index: 'ticket_discount_ledger.goods.type' },
    {
      title: '批号',
      index: 'c_batch',
    },
    {
      title: '终端',
      render: 'terminal',
    },
    { title: '配送日期', index: 'ds_date', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '数量', index: 'num' },
    { title: '票折计算模式', index: 'calc_type_name' },
    { title: '扣率/单价', index: 'r_p' },
    { title: '票折金额', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    {
      title: '剩余JS抵扣金额', index: 'un_deduct_amount', key: 'un_deduct_amount', statistical: { type: 'sum', currency: false },
      filter: {
        key: 'is_deduct',
        menus: [
          { text: '已抵扣完', value: 1 },
          { text: '未抵扣完', value: 2 },
        ],
        multiple: false,
      },
    },
    {
      title: '台账ID', index: 'ledger_id', type: 'link',
      click: (record: STData) => {
        this.router.navigate(['/discount/ticket-discount-ledger'], { queryParams: { keyword: record.ledger_id, pi: 1 } });
      }
    },
    {
      title: '正式流向ID', index: 'drug_flow_formal_id',
      click: (record: STData) => {
        this.router.navigate(['/flows/drugflowformal'], { queryParams: { keyword: record.drug_flow_formal_id, pi: 1 } });
      }
    },
    {
      title: '关联JS', render: 'settlement',
      filter: {
        key: 'is_allocated',
        menus: [
          { text: '已关联', value: 1 },
          { text: '未关联', value: 2 },
        ],
        multiple: false,
      },
    },
    { title: '创建人', render: 'creator' },
    { title: '创建时间', index: 'created_at', type: 'date' },
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**根据状态返回color */
  getTagColor(status: number): string {
    switch (status) {
      case 0:
        return '#2db7f5';
      case 1:
        return '#108ee9';
      case 2:
        return '#87d068';
      default:
        break;
    }
  }
}
