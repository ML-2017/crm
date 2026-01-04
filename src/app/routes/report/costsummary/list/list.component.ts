import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-report-costsummary-list',
  templateUrl: './list.component.html',
})
export class ReportCostsummaryListComponent extends TableBasis implements OnInit {
  url: string = '/post/costsummary';
  searchSchema: SFSchema = {
    properties: {
      dept: {
        type: 'string',
        title: '部门',
        ui: { widget: 'select', allowClear: true, placeholder: '请选择部门' },
      },
      name: {
        type: 'string',
        title: '姓名',
        ui: { placeholder: '请输入姓名' },
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '部门', index: 'dept' },
    { title: '姓名', index: 'name' },
    { title: '件数(单号计数)', sort: true, index: 'num' },
    { title: '金额', sort: true, index: 'price' },
    { title: '创建日期', sort: true, type: 'date', index: 'created_at' },
    { title: '更新日期', sort: true, type: 'date', index: 'updated_at' },
  ];

  constructor(
    private http: _HttpClient,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void { }

}
