import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-marketing-custom-contact-change-log',
  templateUrl: './change-log.component.html',
})
export class MarketingCustomerContactChangeLogComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '原职务', index: 'old_duty', render: 'old_duty' },
    {
      title: '现职务', index: 'duty', render: 'duty'
    },
    { title: '原联系人', index: 'old_name', render: 'old_name' },
    { title: '现联系人', index: 'name', render: 'name' },
    { title: '原联系电话', index: 'old_mobile', render: 'old_mobile' },
    { title: '现联系电话', index: 'mobile', render: 'mobile' },
    { title: '操作者', index: 'creator.name' },
    { title: '操作日期', index: 'created_at' },
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.url = `/contact/change_list?id=${this.record.id}`
  }

}
