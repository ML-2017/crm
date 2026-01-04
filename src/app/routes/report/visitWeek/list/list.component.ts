import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { selectModal } from '../../../../shared/widgets/widgets.interface';

@Component({
  selector: 'app-report-visitWeek-list',
  templateUrl: './list.component.html',
})
export class ReportVisitWeekListComponent extends TableBasis implements OnInit {
  url: string = '/report/visit/week/list';
  exportUrl: string = '/report/visit/week/export';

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
      year: {
        type: 'string',
        title: '年度',
        ui: { widget: 'date', mode: 'year', format: 'YYYY', placeholder: '请选择年度' }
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
    { title: '年度', sort: {default: 'descend'}, index: 'created_y' },
    { title: '周数', index: 'created_w' },
    { title: '商机数量', sort: true, index: 'quantity' },
    { title: '客户经理', index: 'creator_name' },
  ];

  constructor(private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {}
}
