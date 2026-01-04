import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-achie-hospital-quantity-flow-list',
  templateUrl: './flow-list.component.html',
})
export class AchieHospitalQuantityFlowListComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  quotaDtl: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: '流向ID', index: 'id' },
    { title: '直连流向', index: 'is_direct_connect' },
    { title: '直商业公司', render: 'company' },
    { title: '终端名称', render: 'terminal_name' },
    { title: '货品名称', index: 'goods_name' },
    { title: '规格', index: 'goods_spec' },
    { title: '销售日期', index: 'sale_date' },
    { title: '销售价格', index: 'sale_price' },
    { title: '销售数量', index: 'sale_number' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.quotaDtl = `/alias/batch_sale_record/getFlowData/${this.record.id}?month=${this.record.month}`;
  }

  add(): void {
  }

}
