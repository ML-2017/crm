import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-report-should-settle-detail-list',
  templateUrl: './list.component.html',
})
export class ReportShouldSettleDetailListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/deliver_detail/export_able_list';
  exportUrl: string = '/deposit/deliver_detail/export_able';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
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
      cdlcode: {
        type: 'string',
        title: '发货单号',
        ui: {
          placeholder: '请输入发货单号',
        }
      },
      sale_request_code: {
        type: 'string',
        title: '销售申请单号',
        ui: {
          placeholder: '请输入销售申请单号',
        }
      },
      cstname: {
        type: 'string',
        title: '区域经理',
        ui: {
          placeholder: '请输入区域经理',
        }
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员',
        }
      },
      send_company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司',
        }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        }
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        }
      },
      hxw: {
        type: 'string',
        title: '结算完',
        enum: [{ label: '已JS完', value: 1 }, { label: '未JS完', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择是否已JS完',
        }
      },
      status: {
        type: 'string',
        title: '单据状态',
        enum: [
          { label: '手动关闭', value: -1 },
          { label: '系统关闭', value: 0 },
          { label: '正常', value: 1 }
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择单据状态',
        }
      },
      ddate_from: {
        type: 'string',
        title: '发货日期',
        ui: {
          widget: 'date',
          end: 'ddate_to',
          format: 'YYYY-MM-DD',
        }
      },
      ddate_to: {
        type: 'string',
        title: '结束日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      hx_time_from: {
        type: 'string',
        title: '核销日期',
        ui: {
          widget: 'date',
          end: 'hx_time_to',
          format: 'YYYY-MM-DD',
        }
      },
      hx_time_to: {
        type: 'string',
        title: '结束日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: '编号', index: 'id', width: '70px', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '区域经理', index: 'cstname' },
    { title: '部门名称', index: 'cdepname', renderTitle: 'dept' },
    { title: '发货日期', index: 'deliver_goods_time', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm' },
    { title: '发货单号', index: 'cdlcode' },
    {
      title: '销售申请单号', index: 'write_order_code', type: 'link',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.write_order_code]);
      }
    },
    { title: '业务员', index: 'cpersonname' },
    { title: '配送公司', index: 'send_company_name' },
    { title: '货品名称', index: 'cinvname' },
    { title: '货品型号', index: 'cinvstd' },
    { title: '批号', index: 'cbatch' },
    { title: '发货数量', index: 'deliver_goods_iquantity', key: 'deliver_goods_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '报价', index: 'iquotedprice' },
    { title: '含税单价', index: 'itaxunitprice' },
    { title: '无税金额', index: 'imoney', key: 'imoney', statistical: { type: 'sum', currency: false } },
    { title: '税额', index: 'itax', key: 'itax', statistical: { type: 'sum', currency: false } },
    { title: '价税合计', index: 'isum', key: 'isum', statistical: { type: 'sum', currency: false } },
    { title: '折扣额', index: 'idiscount', key: 'idiscount', statistical: { type: 'sum', currency: false } },
    { title: '底价金额', index: 'base_moeny', key: 'base_moeny', statistical: { type: 'sum', currency: false } },
    { title: '已结算数量', index: 'had_js_iquantity', key: 'had_js_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '已结算价税', index: 'js_isum', key: 'js_isum', statistical: { type: 'sum', currency: false } },
    { title: '已结算底价', index: 'js_base_money', key: 'js_base_money', statistical: { type: 'sum', currency: false } },
    { title: '未结数量', index: 'not_js_iquantity', key: 'not_js_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '未结价税金额', index: 'no_js_isum', key: 'no_js_isum', statistical: { type: 'sum', currency: false } },
    { title: '未结底价金额', index: 'no_js_base_money', key: 'no_js_base_money', statistical: { type: 'sum', currency: false } },
    { title: '数量', index: 'js_iquantity', key: 'js_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '核销金额', index: 'hx_money', key: 'hx_money', statistical: { type: 'sum', currency: false } },
    { title: '正品结算单价', index: 'goods.real_goods_price' },
    { title: '赠品结算单价', index: 'goods.send_goods_price' },
    { title: '正品数量', index: 'real_iquantity', key: 'real_iquantity', statistical: { type: 'sum', currency: false } },
    { title: '赠品数量', index: 'send_iquantity', key: 'send_iquantity', statistical: { type: 'sum', currency: false } },
    {
      title: 'JS完', index: 'hxw', type: 'yn', yn: { truth: 1 },
      filter: {
        menus: [
          { text: '已JS完', value: 1 },
          { text: '未JS完', value: 0 },
        ],
        multiple: false,
      },
    },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
