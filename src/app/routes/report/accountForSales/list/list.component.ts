import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-account-for-sales-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.less'],
})
export class ReportAccountForSalesListComponent extends TableBasis implements OnInit {
  url: string = '/report/sale_request_dtl/yjjxs/list';
  exportUrl: string = '/report/sale_request_dtl/yjjxs/export';
  isExportLoding: boolean = true;

  searchSchema: SFSchema = {
    properties: {
      'sys_company_id[]': {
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
      type: {
        type: 'string',
        title: '订单类型',
        enum: this.cacheService.getNone('ddl')['SALE_REQ.TYPE'],
        ui: {
          widget: 'select',
          mode: 'multiple',
          allowClear: true,
          placeholder: '请选择订单类型',
        },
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
        title: '开单日期起',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' }
      },
      create_date_to: {
        type: 'string',
        title: '开单日期止',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
      approval_date_from: {
        type: 'string',
        title: 'ERP审核节点日期',
        ui: {
          widget: 'date',
          end: 'approval_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      approval_date_to: {
        type: 'string',
        title: 'ERP审核节点日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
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
      dept_name: {
        type: 'string',
        title: '部门名称',
        ui: { placeholder: '请输入部门名称' }
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' }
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
      cbatch: {
        type: 'string',
        title: '批号',
        ui: { placeholder: '请输入批号' }
      },
    }
  };
  columns: STColumn[] = [
    {
      title: '序号',
      index: 'id',
      fixed: 'left',
      width: '80px',
    },
    {
      title: '所属公司', index: 'sys_company_name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '订单类型', index: 'type_name' },
    {
      title: '审批状态', index: 'flow_status_name',
      filter: {
        key: 'flow_status',
        multiple: true,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['SALE_REQ.FLOW_STATUS'], 'label', 'value'),
      }
    },
    { title: '开单日期', index: 'created_date' },
    { title: 'ERP审批节点日期', index: 'approval_date' },
    { title: '部门名称', index: 'dept_name' },
    { title: '区域经理', index: 'creator_name' },
    { title: '客户名称', index: 'customer_name' },
    { title: '省', index: 'customer_province_name' },
    { title: '市', index: 'customer_city_name' },
    { title: '付款方式', index: 'payment_type_name' },
    { title: '配送公司', index: 'delivery_company_name' },
    { title: '收货人', index: 'sendto_name' },
    { title: '货品名称', index: 'goods_name' },
    { title: '规格', index: 'goods_type' },
    { title: '单位', index: 'goods_unit' },
    { title: 'JS类型', index: 'js_type_text' },
    { title: '申请发货数量', index: 'quantity' },
    { title: '发货日期', index: 'fhd_ddate' },
    { title: '批号', index: 'fhd_cbatch' },
    { title: '数量', index: 'fhd_iquantity' },
    { title: '件数', index: 'fhd_piece_num' },
    { title: '报价', index: 'fhd_iquotedprice' },
    { title: '含税单价', index: 'fhd_itaxunitprice' },
    { title: '价税合计', index: 'fhd_isum' },
    { title: '折扣额', index: 'fhd_idiscount' },
    { title: 'JS价', index: 'fhd_deal_price' },
    { title: '发货单号', index: 'fhd_cdlno' },
    { title: '流向uniqid', index: 'fhd_unique_id' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
