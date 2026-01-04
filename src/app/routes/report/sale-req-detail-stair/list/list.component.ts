import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-sale-req-detail-stair-list',
  templateUrl: './list.component.html',
})
export class ReportSaleReqDetailStairListComponent extends TableBasis implements OnInit {
  url: string = '/report/sale_request_dtl/list';
  exportUrl: string = '/report/sale_request_dtl/export';
  isExportLoding: boolean = true;

  searchSchema: SFSchema = {
    properties: {
      'filter[sys_company_id][]': {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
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
        ui: { placeholder: '请输入销售申请单号' }
      },
      sync_status: {
        type: 'string',
        title: '订单类型',
        enum: [
          { label: '已发货', value: 2 },
          { label: '未发货', value: 1 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择订单类型',
          allowClear: true
        }
      },
      'flow_status[]': {
        type: 'string',
        title: '审批状态',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'],
        ui: {
          widget: 'select',
          mode: 'multiple',
          allowClear: true,
          placeholder: '请选择审批状态',
        },
      },
      create_date_from: {
        type: 'string',
        title: '开单日期',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' }
      },
      create_date_to: {
        type: 'string',
        title: '开单日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
      fh_date_from: {
        type: 'string',
        title: 'ERP审核节点',
        ui: { widget: 'date', end: 'fh_date_to', fromat: 'YYYY-MM-DD' }
      },
      fh_date_to: {
        type: 'string',
        title: 'ERP审核节点',
        ui: { widget: 'date', fromat: 'YYYY-MM-DD' }
      },
      update_date_from: {
        type: 'string',
        title: '发货日期',
        ui: {
          widget: 'date',
          end: 'update_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      update_date_to: {
        type: 'string',
        title: '发货日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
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
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入业务员' }
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' }
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' }
      },
      package: {
        type: 'string',
        title: '批号',
        ui: { placeholder: '请输入批号' }
      },
    }
  };
  columns: STColumn[] = [
    {
      title: '单号',
      index: 'sale_request_id',
      width: '80px',
    },
    {
      title: '所属公司', index: 'sys_company_name',
      filter: {
        key: 'filter[sys_company_id]',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: true,
      }
    },
    {
      title: '销售申请单号', index: 'id',
      type: 'link',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.sale_request_id]);
      }
    },
    { title: '订单类型', index: 'payment_type_name' },
    {
      title: '审批状态', index: 'flow_status_name',
      filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'], 'label', 'value'),
      }
    },
    { title: '开单日期', index: 'created_at' },
    { title: 'ERP审批节点日期', index: 'created_at' },
    { title: '发货日期', index: 'fh_date' },
    { title: '部门名称', index: 'dept_name' },
    { title: '区域经理', index: 'creator_name' },
    { title: '客户名称', index: 'customer_name' },
    { title: '省', index: 'customer_province_name' },
    { title: '市', index: 'customer_city_name' },
    { title: '付款方式', index: 'payment_type_name' },
    { title: '配送公司', index: 'company_name' },
    { title: '收货人', index: 'sendto_name' },
    { title: '货品名称', index: 'goods_name' },
    { title: '规格', index: 'goods_type' },
    { title: '单位', index: 'goods_unit' },
    { title: '批号小号', index: 'package' },
    { title: '数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '件数', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '报价', index: 'unit_price' },
    { title: '含税单价', index: 'price_after_discount' },
    { title: '价税合计', index: 'total', key: 'total', statistical: { type: 'sum', currency: false } },
    { title: '折扣额', index: 'total_after_discount', key: 'total_after_discount', statistical: { type: 'sum', currency: false } },
    {
      title: 'JS类', index: 'is_jsl', type: 'tag',
      tag: {
        true: { text: '是', color: 'blue' },
        false: { text: '否', color: '' },
      }
    },
    { title: 'JS价', index: 'deal_price' },
    { title: '发货单号', index: 'cdlcode' },
    { title: '流向flow_id', index: 'invoice_no_list' }
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
