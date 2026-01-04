import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../table-basis';
import { transformSTColumnFilterMenu } from '../../../utils/utils-function';

@Component({
  selector: 'app-report-fhdhx-detail',
  templateUrl: './fhdhx-detail.component.html',
})
export class ReportFhdhxDetailComponent extends TableBasis implements OnInit {
  url: string = '/report/fhdhx/list';
  exportUrl: string = '/report/fhdhx/export';

  searchSchema: SFSchema = {
    properties: {
      cdlno: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' },
      },
      sale_request_id: {
        type: 'string',
        title: '销售单号',
        ui: { placeholder: '请输入销售单号' },
      },
      cstname: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' },
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
      },
      'dept_ids[]': {
        type: 'string',
        title: '销售部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择销售部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      ccusname: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' },
      },
      cinvname: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      cinvstd: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      cbatch: {
        type: 'string',
        title: '货品批号',
        ui: { placeholder: '请输入货品批号' },
      },
      'payment_types[]': {
        type: 'string',
        title: '付款方式',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.PAYMENT_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择付款方式',
        },
      },
      jsl: {
        type: 'string',
        title: 'JSL',
        enum: [{ label: '全部', value: null }, { label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: {
          placeholder: '请选择是否JSL',
          widget: 'select',
          allowClear: true,
        },
      },
      hxw: {
        type: 'string',
        title: '核销状态',
        enum: [
          { label: '全部', value: null },
          { label: '核销完', value: 1 },
          { label: '未核销完', value: 0 }
        ],
        ui: {
          placeholder: '请选择核销状态',
          widget: 'select',
          allowClear: true,
        },
      },
      ddate_from: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_to' },
      },
      ddate_to: {
        type: 'string',
        title: '发货日期',
        ui: { widget: 'date', end: 'ddate_to' },
      },
    }
  };
  columns: STColumn[] = [
    {
      title: '销售单号', index: 'sale_request_id', type: 'link', width: '80px', fixed: 'left',
      click: (item) => {
        this.router.navigate(['/marketing/salereq', item.sale_request_id]);
      }
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '区域经理', index: 'cstname' },
    { title: '部门名称', index: 'cdepname' },
    { title: '发货日期', index: 'ddate' },
    { title: '发货单号', index: 'cdlno' },
    { title: '业务员', index: 'cpersonname', render: 'cpersonname' },
    {
      title: '配送公司', index: 'ccusname',
      filter: {
        type: 'keyword',
        key: 'ccusname',
      },
    },
    {
      title: '付款方式', index: 'payment_type_name',
      filter: {
        key: 'payment_types',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.PAYMENT_TYPE'], 'label', 'value'),
      }
    },
    { title: '货品名称', index: 'cinvname', render: 'cinvname' },
    { title: '货品规格', index: 'cinvstd' },
    { title: '货品批号', index: 'cbatch' },
    { title: '发货数量', index: 'iquantity', key: 'iquantity', statistical: { type: 'sum', currency: false } },
    { title: '报价', index: 'iquotedprice' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '无税金额', index: 'imoney', key: 'imoney', statistical: { type: 'sum', currency: false } },
    { title: '税额', index: 'itax', key: 'itax', statistical: { type: 'sum', currency: false } },
    { title: '价税合计', index: 'isum', key: 'isum', statistical: { type: 'sum', currency: false } },
    { title: '折扣额', index: 'idiscount', key: 'idiscount', statistical: { type: 'sum', currency: false } },
    { title: 'JS价金额', index: 'js_amount' },
    {
      title: 'JSL', index: 'is_jsl',
      filter: {
        key: 'jsl',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      }
    },
    {
      title: '核销状态', index: 'hxw_name',
      filter: {
        key: 'hxw',
        menus: [
          { text: '核销完', value: 1 },
          { text: '未核销完', value: 0 },
        ],
        multiple: false,
      },
    },
    { title: '已核销', index: 'yhx_money', key: 'yhx_money', statistical: { type: 'sum', currency: false } },
    { title: '未核销', index: 'whx_monty', key: 'whx_monty', statistical: { type: 'sum', currency: false } },
  ];

  constructor(
    private http: _HttpClient,
    private _injector: Injector) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (Object.keys(params).length != 0) {
        this.listQueryParams = params;
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void { }
}
