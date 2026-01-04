import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { SalereqService } from '../../../../service/salereq.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-fhdhkjsb-list',
  templateUrl: './list.component.html',
})
export class ReportFhdhkjsbListComponent extends TableBasis implements OnInit {
  url: string = '/report/fhd/list';
  exportUrl: string = '/report/fhd/export';
  sumData: any;

  searchSchema: SFSchema = {
    properties: {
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
      cdlno: {
        type: 'string',
        title: '发货单号',
        ui: {placeholder: '请输入发货单号'}
      },
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: {placeholder: '请输入销售申请单号'}
      },
      cstname: {
        type: 'string',
        title: '区域经理',
        ui: {placeholder: '请输入区域经理'}
      },
      cpersonname: {
        type: 'string',
        title: '业务员',
        ui: {placeholder: '请输入业务员'}
      },
      ccusname: {
        type: 'string',
        title: '配送公司',
        ui: {placeholder: '请输入配送公司'}
      },
      cinvname: {
        type: 'string',
        title: '货品',
        ui: {placeholder: '请输入货品'}
      },
      hxw: {
        type: 'string',
        title: '核销状态',
        enum: [
          { label: '核销完', value: 1 },
          { label: '未核销完', value: 0 },
        ],
        ui: { widget: 'select', placeholder: '请选择是否回款完成', allowClear: true },
      },
      jsw: {
        type: 'string',
        title: 'JS完成',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', placeholder: '请选择是否JS完成', allowClear: true },
      },
      status: {
        type: 'string',
        title: '单据状态',
        enum: [
          { label: '正常', value: 1 },
          { label: '关闭', value: 0 },
          { label: '手工关闭', value: -1 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择单据状态',
          allowClear: true
        },
      },
      ddate_from: {
        type: 'string',
        title: '发货日期起',
        ui: { widget: 'date', end: 'ddate_to' }
      },
      ddate_to: {
        type: 'string',
        title: '发货日期止',
        ui: { widget: 'date' }
      }
    }
  };

  columns: STColumn[] = [
    { title: '单据状态', index: 'status', type: 'badge', width: '100px', fixed: 'left',
      badge: {
        1: { text: '正常', color: 'success' },
        0: { text: '关闭', color: 'error'},
        '-1': { text: '手工关闭', color: 'error' },
      },
      filter: {
        key: 'status',
        menus: [
          {text: '正常', value: 1},
          {text: '关闭', value: 0},
          {text: '手工关闭', value: -1},
        ],
        multiple: false,
      }
    },
    { title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '部门名称', index: 'cdepname' },
    { title: '发货单ID', index: 'id' },
    { title: '发货单号', index: 'cdlno' },
    { title: '销售申请单号', index: 'sale_request_id' },
    { title: '发货单退货记录', index: 'sale_request_code' },
    { title: '发货日期', sort: {default: 'descend'}, index: 'ddate', renderTitle: 'ddate' },
    { title: '区域经理', index: 'cstname' },
    { title: '配送公司', index: 'ccusname' },
    { title: '业务员', index: 'cpersonname' },
    { title: '货品名称', index: 'cinvname' },
    { title: '规格', index: 'cinvstd' },
    { title: '批号', index: 'cbatch' },
    { title: '预计扣率', index: 'itaxrate' },
    { title: '应结金额', sort: true, index: 'yj_amount', key: 'yj_amount', statistical: {type: 'sum', currency: false } },
    { title: '已结金额', sort: true, index: 'yj_amount1', key: 'yj_amount1', statistical: {type: 'sum', currency: false } },
    { title: '未结金额', sort: true, index: 'wj_amount', key: 'wj_amount', statistical: {type: 'sum', currency: false } },
    { title: '已付金额', sort: true, index: 'yf_amount', key: 'yf_amount', statistical: {type: 'sum', currency: false } },
    { title: '未付金额', sort: true, index: 'wf_amount', key: 'wf_amount', statistical: {type: 'sum', currency: false } },
    { title: '发货数量', sort: true, index: 'iquantity', formatCash: false, key: 'iquantity', statistical: {type: 'sum', currency: false } },
    { title: '销售单价', sort: true, index: 'itaxunitprice' },
    { title: '销售金额', sort: true, index: 'sale_amount', key: 'sale_amount', statistical: {type: 'sum', currency: false } },
    { title: '参考价', sort: true, index: 'ref_price' },
    { title: '参考金额', sort: true, index: 'ref_amount', key: 'ref_amount', statistical: {type: 'sum', currency: false } },
    { title: '扣除分值', sort: true, index: 'dec_point', formatCash: false, key: 'dec_point', statistical: {type: 'sum', currency: false } },
    { title: '核销状态', index: 'hxw_name',
      filter: {
        key: 'hxw',
        menus: [
          {text: '核销完', value: 1},
          {text: '未核销完', value: 0},
        ],
        multiple: false,
      }
    },
    { title: '已核销', index: 'yhx_money', key: 'yhx_money', statistical: {type: 'sum', currency: false } },
    { title: '未核销', index: 'whx_monty', key: 'whx_monty', statistical: {type: 'sum', currency: false } },
    {
      title: 'JS完',
      index: 'jsw',
      filter: {
        key: 'jsw',
        menus: [
          {text: '是', value: 1},
          {text: '否', value: 0},
        ],
        multiple: false,
      }
    },
    { title: '一级已结', index: 'js_total_1' },
    { title: '一级未结', index: 'wjs_total_1' },
    { title: '二级已结', index: 'js_total_2' },
    { title: '二级未结', index: 'wjs_total_2' },
    { title: '一级预占', index: 'js_yz_total_1' },
    { title: '二级预占', index: 'js_yz_total_2' },
    {
      title: '已结分值',
      index: 'settled_score_all',
      formatCash: false,
      key: 'settled_score_all',
      statistical: {type: 'sum', currency: false }
    },
    {
      title: '应结分值',
      index: 'accrued_score_all',
      formatCash: false,
      key: 'accrued_score_all',
      statistical: {type: 'sum', currency: false }
    },
    {
      title: '期初已结分值',
      index: 'qc_settled_score',
      formatCash: false,
      key: 'qc_settled_score',
      statistical: {type: 'sum', currency: false }
    },
    { title: '关闭数量', index: 'close_quantity' },
    { title: '调整分值', index: 'score_adjust' },
  ];

  constructor(
    private _injector: Injector,
    private _salereqService: SalereqService) {
      super(_injector);
    }

  ngOnInit(): void {
    this._salereqService.reportFhdSumData().subscribe((res) => (this.sumData = res.data));
  }

  /** 导出 */
  export(): void {}
}
