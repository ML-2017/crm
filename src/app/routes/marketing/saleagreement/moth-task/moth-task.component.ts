import { Component, Injector, Input, OnInit } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from 'app/routes/table-basis';

@Component({
  selector: 'app-marketing-saleagreement-moth-task',
  templateUrl: './moth-task.component.html',
})
export class MarketingSaleagreementMothTaskComponent extends TableBasis implements OnInit {
  @Input() data: any[] = [];
  
  /** 协议细单 */
  dtlColumns: STColumn[] = [
    // { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', width: '80px' },
    { title: '货品', index: 'goods.name', render: 'goods' },
    { title: '规格', index: 'goods.type' },
    { title: '1月份', index: 'agreement_monthly.m1' },
    { title: '2月份', index: 'agreement_monthly.m2' },
    { title: '3月份', index: 'agreement_monthly.m3' },
    { title: '4月份', index: 'agreement_monthly.m4' },
    { title: '5月份', index: 'agreement_monthly.m5' },
    { title: '6月份', index: 'agreement_monthly.m6' },
    { title: '7月份', index: 'agreement_monthly.m7' },
    { title: '8月份', index: 'agreement_monthly.m8' },
    { title: '9月份', index: 'agreement_monthly.m9' },
    { title: '10月份', index: 'agreement_monthly.m10' },
    { title: '11月份', index: 'agreement_monthly.m11' },
    { title: '12月份', index: 'agreement_monthly.m12' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit() {
  }
}
