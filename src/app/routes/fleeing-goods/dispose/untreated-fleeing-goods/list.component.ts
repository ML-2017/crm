import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-fleeing-goods-dispose-untreated-fleeing-goods-list',
  templateUrl: './list.component.html',
})
export class FleeingGoodsDisposeUntreatedFleeingGoodsListComponent extends TableBasis implements OnInit {
  record: any = {};
  url: string = '';
  type: string = '';
  i: any;
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: '窜货处理ID', index: 'id' },
    {
      title: '单据状态',
      index: 'flow_status_name',
    },
    {
      title: '窜货业务员',
      render: 'customer',
    },
    {
      title: '窜货商业公司',
      render: 'delivery_company',
    },
    {
      title: '窜货区域经理',
      render: 'user',
    },
    {
      title: '窜货部门',
      render: 'dept',
    },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    let url = '';
    if (this.type === 'delivery_company') {
      url = `/fleeing-goods/handle/list?delivery_company_name=${this.deepGet(this.record, 'company.name')}&is_incomplete=1`;
    } else if (this.type === 'customer') {
      url = `/fleeing-goods/handle/list?customer_name=${this.deepGet(this.record, 'operator.name')}&is_incomplete=1`;
    }
    this.url = url;
  }

}
