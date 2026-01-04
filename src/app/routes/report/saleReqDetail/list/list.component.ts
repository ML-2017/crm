import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformFactorySelect, transformFactoryFilter, transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-saleReqDetail-list',
  templateUrl: './list.component.html',
})
export class ReportSaleReqDetailListComponent extends TableBasis implements OnInit {
  url: string = '/report/sale_request_dtl/list';
  exportUrl: string = '/report/sale_request_dtl/export';
  isExportLoding: boolean = true;

  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '单号',
        ui: { placeholder: '请输入单号' }
      },
      invoice_no: {
        type: 'string',
        title: '发票号',
        ui: { placeholder: '请输入发票号' }
      },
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
      creator_name: {
        type: 'string',
        title: '开单人',
        ui: { placeholder: '请输入开单人' }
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
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      province_name: {
        type: 'string',
        title: '业务省份',
        ui: { placeholder: '请输入业务省份' }
      },
      sendto_name: {
        type: 'string',
        title: '收货人',
        ui: { placeholder: '请输入收货人' }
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
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      package: {
        type: 'string',
        title: '批号小号',
        ui: { placeholder: '请输入批号小号' }
      },
      create_date_from: {
        type: 'string',
        title: '开单日期起',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' }
      },
      create_date_to: {
        type: 'string',
        title: '开单日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
      fh_date_from: {
        type: 'string',
        title: '发货日期起',
        ui: { widget: 'date', end: 'fh_date_to', fromat: 'YYYY-MM-DD' }
      },
      fh_date_to: {
        type: 'string',
        title: '发货日期止',
        ui: { widget: 'date', fromat: 'YYYY-MM-DD' }
      },
      update_date_from: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          end: 'update_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      update_date_to: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      appro_date_from: {
        type: 'string',
        title: 'ERP审批节点日期',
        ui: {
          widget: 'date',
          end: 'appro_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      appro_date_to: {
        type: 'string',
        title: 'ERP审批节点日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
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
      sync_status: {
        type: 'string',
        title: '发货状态',
        enum: [
          { label: '已发货', value: 2 },
          { label: '未发货', value: 1 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择是发货状态',
          allowClear: true
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: '细单ID', index: 'id', fixed: 'left', width: '80px' },
    {
      title: '单号',
      index: 'sale_request_id',
      fixed: 'left',
      sort: { default: 'descend' },
      type: 'link',
      width: '80px',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.sale_request_id]);
      }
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
      title: '审批状态', index: 'flow_status_name',
      filter: {
        key: 'flow_status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'], 'label', 'value'),
      }
    },
    { title: '开单日期', index: 'created_at', renderTitle: 'created_at' },
    { title: 'ERP审批节点日期', index: 'appro_time', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '发货日期', index: 'fh_date', render: 'fh_date', renderTitle: 'fh_date' },
    { title: '部门名称', index: 'dept_name' },
    { title: '制单人', index: 'creator_name' },
    { title: '审核人', index: 's1_name' },
    { title: '客户名称', index: 'customer_name' },
    { title: '省', index: 'customer_province_name' },
    { title: '市', index: 'customer_city_name' },
    {
      title: '配送公司', index: 'company_name', filter: {
        key: 'company_name',
        type: 'keyword',
      },
    },
    { title: '类型', index: 'company_class_name' },
    {
      title: '收货人', index: 'sendto_name', filter: {
        key: 'sendto_name',
        type: 'keyword',
      },
    },
    { title: '货品名称', index: 'goods_name' },
    { title: '规格', index: 'goods_type' },
    { title: '单位', index: 'goods_unit' },
    { title: '折前单价', index: 'unit_price' },
    { title: '数量', index: 'quantity', key: 'quantity', statistical: { type: 'sum', currency: false } },
    { title: '批号小号', index: 'package' },
    { title: '件数', index: 'amount', key: 'amount', statistical: { type: 'sum', currency: false } },
    { title: '折前金额', index: 'total', key: 'total', statistical: { type: 'sum', currency: false } },
    { title: '折后单价', index: 'price_after_discount', key: 'price_after_discount', statistical: { type: 'sum', currency: false } },
    { title: '折后金额', index: 'total_after_discount', key: 'total_after_discount', statistical: { type: 'sum', currency: false } },
    {
      title: 'JS类', index: 'is_jsl', type: 'tag',
      tag: {
        true: { text: '是', color: 'blue' },
        false: { text: '否', color: '' },
      }
    },
    { title: '付款方式', index: 'payment_type_name' },
    { title: '折扣', index: 'discount', key: 'discount', statistical: { type: 'sum', currency: false } },
    {
      title: '是否退货', index: 'back_flag', type: 'tag',
      tag: {
        1: { text: '是', color: 'blue' },
        0: { text: '否', color: 'green' },
      }
    },
    { title: 'JS价', index: 'deal_price' },
    { title: '换算率', index: 'goods_rel' },
    { title: '浮动', index: 'price_float' },
    { title: '浮动分值', index: 'price_float_point' },
    { title: '分值', index: 'point', key: 'point', statistical: { type: 'sum', currency: false } },
    { title: '发货单号', index: 'cdlcode' },
    { title: '发票号', index: 'invoice_no_list' }
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
