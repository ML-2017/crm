import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-report-yjsmxbjc-list',
  templateUrl: './list.component.html',
})
export class ReportYjsmxbjcListComponent extends TableBasis implements OnInit {
  url: string = '/report/centralized_procurement_settlement_dtl/list';
  exportUrl: string = '/report/centralized_procurement_settlement_dtl/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      settlement_id: {
        type: 'string',
        title: '结算单号',
        ui: { placeholder: '请输入结算单号' }
      },
      id: {
        type: 'string',
        title: '结算细单号',
        ui: { placeholder: '请输入结算细单号' }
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
      uf_dl_no: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' }
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' }
      },
      creator_name: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人' }
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' }
      },
      goods_name: {
        type: 'string',
        title: '货品',
        ui: { placeholder: '请输入货品名称' }
      },
      fy_types: {
        type: 'string',
        title: '费用形式',
        enum: this.cacheService.getNone('ddl')['SETTLEMENT.FY_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择费用形式',
        }
      },
      js_type: {
        type: 'string',
        title: 'JS类型',
        enum: this.cacheService.getNone('ddl')['CENTRALIZED_PROCUREMENT.JS_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择JS类型',
        }
      },
      flow_status: {
        type: 'string',
        title: '审批状态',
        enum: [{ label: '未审批', value: 1 }, { label: '审批中', value: 2 }, { label: '已审批', value: 3 }],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择审批状态' }
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 2).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        }
      },
      ddate_from: {
        type: 'string',
        title: '发货日期起',
        ui: {
          widget: 'date',
          end: 'ddate_to',
          format: 'YYYY-MM-DD',
        }
      },
      ddate_to: {
        type: 'string',
        title: '发货日期止',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      pay_date_from: {
        type: 'string',
        title: '付款日期起',
        ui: {
          widget: 'date',
          end: 'pay_date_to',
        }
      },
      pay_date_to: {
        type: 'string',
        title: '付款日期止',
        ui: { widget: 'date' }
      },
      create_date_from: {
        type: 'string',
        title: 'JS日期起',
        ui: {
          widget: 'date',
          end: 'create_date_to',
        }
      },
      create_date_to: {
        type: 'string',
        title: 'JS日期止',
        ui: { widget: 'date' }
      },
      s3_date_from: {
        type: 'string',
        title: '结算会计审批',
        ui: { widget: 'date', end: 's3_date_to', format: 'YYYY-MM-DD' }
      },
      s3_date_to: {
        type: 'string',
        title: '结算会计审批',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      },
      payee_name: {
        type: 'string',
        title: '收款人',
        ui: {
          placeholder: '请输入收款人名',
        },
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: {
          placeholder: '请输入终端名称',
        },
      },
    }
  };
  columns: STColumn[] = [
    {
      title: 'JS单号',
      index: 'settlement_id',
      type: 'link',
      fixed: 'left',
      className: 'text-center',
      width: '90px',
      click: (record) => {
        this.router.navigate(['/settlement-jc/apply', record.settlement_id]);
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
    { title: 'JS细单单号', index: 'id' },
    {
      title: '流程步骤', index: 'flow_step',
      // filter: {
      //   key: 'flow_process',
      //   menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 2).map((m) => {
      //     return { text: m.name, value: m.id };
      //   }),
      //   multiple: true,
      // }
    },
    { title: 'JS日期', index: 'created_at' },
    { title: '部门名称', index: 'dept_name' },
    { title: '发货单号', index: 'uf_dl_code' },
    { title: '发货部门', index: 'cdepname' },
    { title: '手写单号', index: 'sale_request_id' },
    { title: '发货单退货记录', index: 'sale_request_code' },
    { title: '发货日期', index: 'ddate', },
    { title: '区域经理', index: 'creator_name' },
    { title: '配送公司', index: 'ccusname' },
    { title: '终端名称', index: 'terminal_name', render: 'terminal_name' },
    { title: '省份', index: 'province_name' },
    { title: '业务员', index: 'customer_name' },
    { title: '推广人', index: 'promoter_name' },
    { title: '补充金额', index: 'bc_amount', key: 'bc_amount', statistical: { type: 'sum', currency: false } },
    { title: '扣除金额', index: 'sub_money', key: 'bc_amount', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: 'JS类型', index: 'js_type_name' },
    { title: '保证金', index: 'is_bond' },
    { title: 'JS系数', index: 'js_rat' },
    { title: '品名', index: 'goods_name' },
    { title: '规格', index: 'goods_type' },
    { title: '批号', index: 'cbatch' },
    { title: '流向数量', index: 'iquantity', key: 'iquantity', statistical: { type: 'sum', currency: false } },
    {
      title: '直连',
      index: 'is_direct_connect',
    },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '含税金额', index: 'isum', key: 'isum', statistical: { type: 'sum', currency: false } },
    { title: '标准配送费率', index: 'delivery_rate' },
    { title: '中标价', index: 'bid_price' },
    { title: '基内JS数量', index: 'basis_sales', key: 'basis_sales', statistical: { type: 'sum', currency: false } },
    { title: '基内价', index: 'basis_price' },
    { title: '基内JS金额', index: 'basis_sales_money', key: 'basis_sales_money', statistical: { type: 'sum', currency: false } },
    { title: '基外JS数量', index: 'promotion_sales', key: 'promotion_sales', statistical: { type: 'sum', currency: false } },
    { title: '基外价', index: 'outside_basis_price' },
    { title: '计算时JS系数', index: 'settling_js_rat' },
    { title: '基外JS金额', index: 'promotion_sales_money', key: 'promotion_sales_money', statistical: { type: 'sum', currency: false } },
    { title: 'JS金额', index: 'js_money', key: 'js_money', statistical: { type: 'sum', currency: false } },
    { title: '基内JS分值', index: 'basis_score' },
    { title: '基外JS分值', index: 'promotion_score' },
    { title: '基外补差分值', index: 'promotion_mkdiff_score' },
    { title: '折扣', index: 'discount_rate' },
    { title: 'JS分值', index: 'js_score', key: 'js_score', statistical: { type: 'sum', currency: false } },
    { title: '费用形式', index: 'fy_type_text' },
    { title: '分配金额', index: 'allocated', key: 'allocated', statistical: { type: 'sum', currency: false } },
    { title: '排款单位', index: 'bill_office', render: 'bill_office' },
    { title: '排款日期', index: 'pk_at', render: 'pk_at' },
    { title: '付款ID/收款人/分配金额/付款日期/身份证号', index: 'payees', render: 'payees' },
  ];

  constructor(
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
