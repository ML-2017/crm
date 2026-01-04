import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { FlowTableHeadEditComponent } from '../edit/edit.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-flow-table-head-list',
  templateUrl: './list.component.html',
})
export class FlowTableHeadListComponent extends TableBasis implements OnInit {
  url: string = `/alias/header/list`;
  exportUrl: string = '/alias/header/export';

  searchSchema: SFSchema = {
    properties: {
      origin_header: {
        type: 'string',
        title: '原始表头',
        ui: {placeholder: '请输入原始表头'}
      },
      stander_header: {
        type: 'string',
        title: '标准表头',
        ui: {placeholder: '请输入标准表头'}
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
    { title: '原始表头', index: 'origin_header' },
    { title: '标准表头名称', index: 'stander_header' },
    { title: '商业公司名称', index: 'company.name' },
    { title: '商业公司编码', index: 'company.uf_code' },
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
        ability: ['ai_header.edit']
      },
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(FlowTableHeadEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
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
      .createStatic(FlowTableHeadEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 批量修改状态
   * @param {number} status
   */
   statusChange(status): void {
    const ids: number[] = this.selectedRows.map(m => m.id);
    this._flowService.aliasHeaderChangeStatus(ids, status).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 导入 */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, {
        title: '智能表头',
        tempUrl: '/alias/header/downloadTpl',
        fileName: '智能表头模板.xlsx',
        url: '/alias/header/import'
      }, {size: 'sm'}).subscribe(() => this.reload());
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._flowService.aliasHeaderDelete(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
