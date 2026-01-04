import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { FlowTerminalEditComponent } from '../edit/edit.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-flow-terminal-list',
  templateUrl: './list.component.html',
})
export class FlowTerminalListComponent extends TableBasis implements OnInit {
  url: string = `/alias/terminal/list`;
  exportUrl: string = '/alias/terminal/export';

  searchSchema: SFSchema = {
    properties: {
      terminal_name: {
        type: 'string',
        title: '终端标准名',
        ui: {placeholder: '请输入终端标准名'}
      },
      alias_name: {
        type: 'string',
        title: '终端别名',
        ui: {placeholder: '请输入终端别名'}
      },
      delivery_company_name: {
        type: 'string',
        title: '商业公司',
        ui: {placeholder: '请输入商业公司'}
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '启用', value: '1' },
          { label: '停用', value: '0' },
        ],
        ui: {
          placeholder: '请选择状态',
          widget: 'select',
          allowClear: true,
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', type: 'link' },
    { title: '商业公司名称', index: 'company.name' },
    { title: '终端标准名', index: 'terminal.name', render: 'terminal_name' },
    { title: '终端别名', index: 'alias_name' },
    { title: '终端类型', index: 'terminal.type_name' },
    { title: '终端省市县', index: 'city', render: 'region' },
    { title: '状态', index: 'status_text',
      filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '启用', value: '1' },
          { text: '停用', value: '0' },
        ]
      }
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['alias.terminal.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(FlowTerminalEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _flowService: FlowService,
    private _injector: Injector) {
      super(_injector);
    }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(FlowTerminalEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '智能终端',
        tempUrl: '/alias/terminal/downloadTpl',
        fileName: '智能终端模板',
        url: '/alias/terminal/import'
      }, {size: 'sm'}).subscribe(() => this.reload());
  }

  /**
   * 批量修改状态
   * @param {number} status
   */
   statusChange(status): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._flowService.aliasTerminalChangeStatus(ids, status).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.aliasTerminalDelete(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
