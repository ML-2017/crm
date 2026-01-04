import { Component, Injector, Input, OnInit, SimpleChanges } from '@angular/core';
import { STColumn } from '@delon/abc';
import { isEmpty } from 'lodash';
import { TableBasis } from 'app/routes/table-basis';
import { toChinesNum } from '../../../../utils/utils';

@Component({
  selector: 'app-marketing-saleagreement-hospital-promote',
  templateUrl: './hospital-promote.component.html',
})
export class MarketingSaleagreementHospitalPromoteComponent extends TableBasis implements OnInit {
  @Input() data: any[] = [];

  promoteSales: any[] = [];

  /** 协议细单 */
  dtlColumns: STColumn[] = [
    { title: 'ID', index: 'agreement_dtl_id', width: '80px' },
    {
      title: '医院等级',
      index: 'hospital_level',
      format: (item) => {
        return toChinesNum(item.hospital_level) + '级';
      }
    },
    { title: '货品', index: 'goods_name' },
    { title: '开发期月均销量', index: 'dev_month_sales' },
    { title: '推广期月均销量', index: 'pro_month_sales' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!isEmpty(this.data)) {
      this.promoteSales=[];
      this.data.map(h => {
        const arr = h.agreement_h_promote_sales || [];
        const _arr = arr.map(item => {
          item['goods_name'] = h.goods ? h.goods.name : ''
          return item;
        })
        this.promoteSales=this.promoteSales.concat(_arr);
      })
    }else{
      this.data = [];
    }
  }
}
