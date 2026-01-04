import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { NzModalRef } from 'ng-zorro-antd';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';

@Component({
  selector: 'app-marketing-invoice-receipt-list',
  templateUrl: './receipt-list.component.html',
})
export class MarketingInvoiceReceiptListComponent extends TableBasis implements OnInit {
  url: string = '/invoice/dtl/list';
  record: any = null;
  params: any = {};

  columns: STColumn[] = [
    { title: '发票号', index: 'invoice.cinfotypecode' },
    { title: '货品信息', index: 'fhd.cinvname' },
    { title: '货品数量', index: 'fhd.iquantity' },
    { title: '货品价格', index: 'fhd.itaxunitprice' },
    { title: '货品规格', index: 'fhd.cinvstd' },
    { title: '发票金额', index: 'fhd.isum' },
  ];

  constructor(
    private _modal: NzModalRef,
    private _injector: Injector,
    private _flowService: FlowService) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record) {
      this.STConfig.req.params = Object.assign(this.STConfig.req.params, { cinfotypecode: this.record.invoice.cinfotypecode });
    }
  }

  close() {
    this._modal.destroy();
  }
}
