import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { STColumn } from '@delon/abc';
import { assign } from 'lodash';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-marketing-salerecord-query-salerecord-payee',
  templateUrl: './query-salerecord-payee.component.html',
})
export class MarketingSalerecordQuerySalerecordPayeeComponent extends TableBasis implements OnInit {
  url: string = '/sale_record/payee/list?status=1';
  record: any = {};

  constructor(
    private _injector: Injector,
    private _modal: NzModalRef
  ) {
    super(_injector);
  }

  columns: STColumn[] = [
    { title: '#', type: 'no' },
    { title: '备案表编码', sort: { default: 'descend' }, index: 'sale_record_id', width: '120px', fixed: 'left' },
    { title: '推广人', render: 'promoter' },
    { title: '业务员', render: 'customer' },
    { title: '收款人', index: 'name' },
    { title: '类型', index: 'type_name' },
  ];

  ngOnInit(): void { }

  set isRepeat(value: boolean) {
    this.listQueryParams = assign(this.listQueryParams, { filter_repeat: Number(value) });
    this.reload();
  }

  close() {
    this._modal.destroy();
  }
}
