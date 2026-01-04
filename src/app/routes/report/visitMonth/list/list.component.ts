import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-report-visitMonth-list',
  templateUrl: './list.component.html',
})
export class ReportVisitMonthListComponent extends TableBasis implements OnInit {
  url: string = '/report/visit/month/list';
  exportUrl: string = '/report/visit/month/export';

  searchSchema: SFSchema = {
    properties: {
      creator_id: {
        type: 'string',
        title: '创建人',
      },
      creator_name: {
        type: 'string',
        title: '创建人名',
        ui: { placeholder: '请输入创建人名关键字' }
      },
      create_date_from: {
        type: 'string',
        title: '创建日期',
        ui: { widget: 'date', end: 'create_date_to', format: 'YYYY-MM-DD' }
      },
      create_date_to: {
        type: 'string',
        title: '创建日期',
        ui: { widget: 'date', format: 'YYYY-MM-DD' }
      }
    }
  };

  searchUi: SFUISchema = {
    $creator_id: {
      widget: 'select-modal',
      config: <selectModal>{
        url: '/uf/sync/user/list',
        searchParam: 'keyword',
        filterId: 'uf_code',
        columns: [
          {
            type: 'radio',
            title: '区域经理编码',
            index: 'id',
          },
          {
            title: '区域经理名称',
            index: 'name',
          },
        ],
      }
    },
  };

  columns: STColumn[] = [
    { title: '月份', sort: {default: 'descend'}, index: 'created_ym' },
    { title: '商机数量', index: 'quantity' },
    { title: '客户经理', index: 'creator_name' },
  ];

  constructor(private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}
}
