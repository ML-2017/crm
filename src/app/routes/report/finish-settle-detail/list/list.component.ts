import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { year, month } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-finishsettle-detail-list',
  templateUrl: './list.component.html',
})
export class ReportFinishsettleDetailListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/deliver_detail/export_list';
  exportUrl: string = '/deposit/deliver_detail/export';
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      deposit_id: {
        type: 'string',
        title: 'JS单号',
        ui: { placeholder: '请输入JS单号' }
      },
      cdlcode: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请输入发货单号' }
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
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      sale_request_code: {
        type: 'string',
        title: '销售申请单号',
        ui: { placeholder: '请输入销售申请单号' }
      },
      cstname: {
        type: 'string',
        title: '区域经理',
        ui: { placeholder: '请输入区域经理' }
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' }
      },
      send_company_name: {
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
      'flow_id[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 7).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          widget: 'select',
          placeholder: '请选择流程步骤',
          allowClear: true,
          mode: 'multiple',
        }
      },
      start_deliver_goods: {
        type: 'string',
        title: '开始年度',
        ui: {
          widget: 'date',
          end: 'end_deliver_goods',
          format: 'YYYY-MM-DD',
        }
      },
      end_deliver_goods: {
        type: 'string',
        title: '结束年度',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: 'JS单号', index: 'deposit_id', width: '60px', fixed: 'left' },
    { title: '细单编号', index: 'id' },
    { title: '所属公司', index: 'sys_company_name' },
    {
      title: '流程步骤', index: '_flow',
      filter: {
        key: 'flow_id',
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 7).map((m) => {
          return { text: m.name, value: m.id };
        }),
        multiple: true,
      },
    },
    { title: 'JS年度', index: 'year' },
    { title: 'JS月度', index: 'month' },
    { title: 'JS日期', index: 'created_at', type: 'date', dateFormat: 'YYYY-MM-DD', renderTitle: 'createdAt' },
    { title: '发货日期', index: 'deliver_goods_time', type: 'date', dateFormat: 'YYYY-MM-DD', renderTitle: 'deliverGoodsTime' },
    { title: '发货单号', index: 'uf_dl_code' },
    {
      title: '销售申请单号', index: 'write_order_code', type: 'link',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.write_order_code]);
      }
    },
    { title: '业务员', index: 'cpersonname' },
    { title: '配送公司名称', index: 'send_company_name' },
    { title: '区域经理', index: 'cstname' },
    { title: '销售部门', index: 'cdepname', renderTitle: 'cdepname' },
    { title: '存货名称', index: 'goods_name' },
    { title: '规格型号', index: 'goods_type' },
    { title: '批号', index: 'goods_no' },
    { title: '发货数量', index: 'deliver_goods_iquantity', key: 'deliver_goods_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '报价', index: 'iquotedprice' },
    { title: '含税单价', index: 'itaxunitprice', key: 'itaxunitprice', statistical: { type: 'sum', currency: false } },
    { title: '价税合计', index: 'isum', key: 'isum', statistical: { type: 'sum', currency: false } },
    { title: '折扣额', index: 'idiscount', key: 'idiscount', statistical: { type: 'sum', currency: false } },
    { title: '正品数量', index: 'real_iquantity', key: 'real_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '赠品数量', index: 'send_iquantity', key: 'send_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '正品JS单价', index: 'real_goods_price' },
    { title: '赠品JS单价', index: 'send_goods_price' },
    { title: 'JS金额', index: 'js_money', key: 'js_money', statistical: { type: 'sum', currency: false } },
    { title: 'JS差额', index: 'js_diff_money', key: 'js_diff_money', statistical: { type: 'sum', currency: false } },
    { title: '税额', index: 'itax', key: 'itax', statistical: { type: 'sum', currency: false } },
    { title: 'JS费用', index: 'js_fee', key: 'js_fee', statistical: { type: 'sum', currency: false } },
    { title: '备注', index: 'remark', render: 'remark' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }

  searchCallback(params: any): void {
    if (params.start_year) {
      params.start_year = (params.start_year as string).split('-')[0];
    }
    if (params.end_year) {
      params.end_year = (params.end_year as string).split('-')[0];
    }
  }
}
