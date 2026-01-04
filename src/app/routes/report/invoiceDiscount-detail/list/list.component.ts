import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-report-invoiceDiscountRep-list',
  templateUrl: './list.component.html',
})
export class ReportInvoiceDiscountDetailListComponent extends TableBasis implements OnInit {
  url: string = '/report/ticket_discount_dtl/list';
  exportUrl: string = '/report/ticket_discount_dtl/export';

  searchSchema: SFSchema = {
    properties: {
      sale_request_id: {
        type: 'string',
        title: '销售申请单号',
        ui: {
          placeholder: '请输入销售申请单号',
        },
      },
      customer_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员名称',
        },
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司名称',
        },
      },
      goods_code: {
        type: 'string',
        title: '货品编码',
        ui: {
          placeholder: '请输入货品编码',
        },
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入输入货品名称',
        },
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        },
      },
      batch: {
        type: 'string',
        title: '批号',
        ui: {
          placeholder: '请输入货品批号',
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
    { title: '发货日期', index: 'ddate', fixed: 'left', width: '100px' },
    { title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '发货单号', index: 'uf_dl_code' },
    { title: '销售申请单号', index: 'sale_request_id', type: 'link',
      click: (record) => {
        this.router.navigate(['/marketing/salereq', record.sale_request_id]);
      }
    },
    { title: '业务员', index: 'customer_name' },
    { title: '配送公司', index: 'ccusname' },
    { title: '货品编码', index: 'cinvcode' },
    { title: '货品名称', index: 'goods_name' },
    { title: '货品规格', index: 'goods_type' },
    { title: '单位', index: 'goods_unit' },
    { title: '批号', index: 'cbatch' },
    { title: '流向数量', index: 'drug_flows_quantity' },
    { title: { text: '预留金额', optionalHelp: '预留金额，根据结算单的票折金额所关联的流向，按流向数量拆分预留金额' }, index: 'ylje' },
    { title: '终端ID', index: 'terminal_id' },
    { title: '终端名称', index: 'terminal_name' },
  ];

  constructor(
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void { }
}
