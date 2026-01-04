import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-report-payment-detail-list',
  templateUrl: './list.component.html',
})
export class ReportPaymentDetailListComponent extends TableBasis implements OnInit {
  url: string = '/';
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID'
      }
    }
  };

  columns: STColumn[] = [
    { title: '部门名称', index: 'no' },
    { title: '日期', type: 'date', index: 'no' },
    { title: '摘要', index: 'no' },
    { title: '收入', index: 'no' },
    { title: '支出', index: 'no' },
    { title: '余额', index: 'no' },
    { title: '备注', index: 'no' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void { }
}
