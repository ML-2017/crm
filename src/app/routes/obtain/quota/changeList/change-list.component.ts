import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-obtain-quota-change-detail',
  templateUrl: './change-list.component.html',
})
export class ObtainQuotaChangeListComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  quotaDtl: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '原付款期限(天)', index: 'old_payment_days' },
    { title: '付款期限(天)', index: 'new_payment_days' },
    { title: '回款周期', index: 'memo' },
    { title: '备注', index: 'remark' },
    { title: '操作者', index: 'creator.name' },
    { title: '操作日期', index: 'created_at' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    this.quotaDtl = `/jz/quota-days-log/list?quota_id=${this.record.id}`;
  }

  add(): void {
  }

}
