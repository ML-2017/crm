import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-marketing-borrow-ticket',
  templateUrl: './borrow-ticket.component.html',
})
export class MarketingInvoiceBorrowTicketComponent extends TableBasis implements OnInit {
  url: string = null;
  record: any = {};
  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '区域经理', index: 'fhd.cstname', render: 'cst' },
    { title: '部门名称', index: 'fhd.cdepname', render: 'dept' },
    { title: '业务员', index: 'fhd.cpersonname', render: 'person' },
    { title: '商业配送公司', index: 'fhd.ccusname', render: 'company' },
    { title: '终端名称', index: 'drug_flow_formal.terminal_name' },
    { title: '货品名称', index: 'fhd.cinvname', render: 'goods' },
    { title: '货品规格', index: 'fhd.cinvstd' },
    { title: '货品批号', index: 'fhd.cbatch' },
    { title: '销售申请单号', index: 'fhd.sale_request_id' },
    { title: '流向数量', index: 'drug_flow_formal.quantity' },
    { title: '票折金额', index: 'ticket_discount_money' },
  ];

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef,
  ) {
    super(_injector);
  }

  ngOnInit(): void {}

  close() {
    this._modal.destroy();
  }
}
