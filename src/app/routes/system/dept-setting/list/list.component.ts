import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { join } from 'lodash';
import { TableBasis } from '../../../table-basis';
import { SystemDeptSettingEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-system-dept-setting-list',
  templateUrl: './list.component.html',
})
export class SystemDeptSettingListComponent extends TableBasis implements OnInit {
  url: string = `/dept-config/list`;
  searchSchema: SFSchema = {
    properties: {}
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', width: 40 },
    { title: '标识', index: 'name', width: 160 },
    { title: '名称', index: 'display_name', width: 160 },
    { title: '部门', index: 'depts', render: 'depts' },
    {
      title: '操作',
      className: 'text-nowrap',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(SystemDeptSettingEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,) {
    super(_injector);
  }

  /**
   * 事业群格式化
   * @param {any[]} depts
   * @returns {string}
   */
  joinDepts(depts: any[]): string {
    return join(depts.map(m => m.name), ', ');
  }

  ngOnInit(): void { }
}
