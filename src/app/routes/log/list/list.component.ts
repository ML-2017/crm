import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { isEmpty } from 'lodash';
import { TableBasis } from '../../table-basis';
import { LogService } from '../../../service/log.service';

@Component({
  selector: 'app-log-list',
  templateUrl: './list.component.html',
})
export class LogListComponent extends TableBasis implements OnInit {
  url: string = '/activity_log/list';
  /** 查询参数 */
  url_params: object = {};

  searchSchema: SFSchema = {
    properties: {
      created_from: {
        type: 'string',
        title: '时间段',
        ui: {
          widget: 'date',
          end: 'created_to',
          grid: {span: 12},
        }
      },
      created_to: {
        type: 'string',
        ui: {
          widget: 'date',
          end: 'created_to',
        },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '名称', index: 'log_name' },
    { title: '描述', index: 'description' },
    // { title: '操作类', index: 'subject_type' },
    { title: '引发者',  render: 'causer' },
    { title: '开始记录时间', sort: true, index: 'created_at' },
  ];

  constructor(private _injector: Injector, private _logService: LogService) {
      super(_injector);
    }

  ngOnInit() {
    this.STConfig.scroll = {}; // 重置滚动
    if (!isEmpty(this.url_params)) {
      this.STConfig.req.params = Object.assign(this.STConfig.req.params, this.url_params);
    }
  }

}
