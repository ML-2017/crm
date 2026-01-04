import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef } from 'ng-zorro-antd';

@Component({
  selector: 'app-marketing-salereq-detail-code',
  templateUrl: './detail-code.component.html',
})
export class MarketingSalereqDetailCodeComponent extends TableBasis implements OnInit {
  url: string = '';
  exportUrl: string = '';
  record: any
  pageType: string = '';
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: '监管码', index: 'drug_code' },
  ];

  constructor(private _injector: Injector,
    private nzmodal: NzModalRef
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    if (this.pageType === 'regulatory-code') {
      this.url = `/sale_request/dtl/drug-code-list/${this.record.sale_request_dtl_id}?batch_id=${this.record.id}`
    } else {
      this.url = `/sale_request/dtl/drug-code-list/${this.record.id}`
      this.exportUrl = `/sale_request/dtl/export-drug-code?id=${this.record.id}`
    }
  }
}