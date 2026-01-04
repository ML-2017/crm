import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-obtain-quota-book-book-log',
  templateUrl: './book-log.component.html',
})
export class ObtainQuotaBookBookLogComponent extends TableBasis implements OnInit {
  url: string = '';
  record: any
  searchSchema: SFSchema = {
    properties: {
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id' },
    { title: '原部门', index: 'old_dept.name', render: 'oldDept' },
    { title: '现部门', index: 'new_dept.name', render: 'newDept' },
    { title: '原配送公司', index: 'old_company.name', render: 'oldCompany' },
    { title: '现配送公司', index: 'new_company.name', render: 'newCompany' },
    { title: '原业务员', index: 'old_operator.name', render: 'oldOperator' },
    { title: '现业务员', index: 'new_operator.name', render: 'newOperator' },
    { title: '备注', index: 'remark', render: 'remark' },
    { title: '操作者', index: 'updater.name', render: 'updater' },
    { title: '操作日期', index: 'updated_at' },
  ];

  constructor(
    private _injector: Injector,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    this.url = `/jz/quota-book-log/list?quota_book_id=${this.record.id}`
  }

}
