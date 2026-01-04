import { Component, Injector, Input, OnInit } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from 'app/routes/table-basis';
import { toChinesNum } from '../../../../utils/utils';


@Component({
  selector: 'app-marketing-saleagreement-hospital-quarter',
  templateUrl: './hospital-quarter.component.html',
})
export class MarketingSaleagreementHospitalQuarterComponent extends TableBasis implements OnInit {
  @Input() data: any[] = [];

  /** 协议细单 */
  dtlColumns: STColumn[] = [
    { title: 'ID', index: 'agreement_id', width: '80px' },
    {
      title: '医院等级',
      index: 'hospital_level',
      format: (item) => {
        return toChinesNum(item.hospital_level) + '级';
      }
    },
    { title: '1季度', index: 's1' },
    { title: '2季度', index: 's2' },
    { title: '3季度', index: 's3' },
    { title: '4季度', index: 's4' },
    {
      title: '全年', index: 's4',
      format: (item) => {
        const sum = Number(item.s1) + Number(item.s2) + Number(item.s3) + Number(item.s4);
        return sum.toFixed(3);
      }
    },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit() {
  }
}
