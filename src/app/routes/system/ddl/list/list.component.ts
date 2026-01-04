import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { DdlEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';
import { ddlService } from '../../../../service/ddl.service';

@Component({
  selector: 'app-ddl-list',
  templateUrl: './list.component.html',
})
export class DdlListComponent extends TableBasis implements OnInit {
  url: string = '/ddl/list';
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '名称',
        }
      },
      keyword: {
        type: 'string',
        title: '键',
        ui: {
          placeholder: '键',
        }
      },
    }
  };
  
  constructor(
    private _ddl: ddlService, 
    private _injector: Injector) { 
    super(_injector);
  }

  columns: STColumn[] = [
    { title: '#', index: 'id', sort: {default: 'descend'}, type: 'checkbox' },
    { title: '中文名称', index: 'name' },
    { title: '键', index: 'keyword' },
    { 
      title: '值', 
      index: 'value', 
      sort: {
        key: '_value',
        reName: { ascend: 'asc', descend: 'desc' }
      } 
    },
    { 
      title: '是否启用', 
      index: 'is_active', 
      type: 'tag', 
      filter: {
        multiple: false,
        menus: [
          { text: '已禁用', value: 0 },
          { text: '已启用', value: 1 },
        ],
      },
      tag: {
        0: { text: '已禁用', color: 'red' },
        1: { text: '已启用', color: 'green' }
      }  
    },
    { title: '权重', index: 'weight' },
    { title: '附加值', index: 'extra_value' },
    {
      title: '操作',
      buttons: [
      { 
        text: '编辑',
        click: (record) => {
          this.modal.create(DdlEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
        },
      }]
    }
  ];

  ngOnInit() { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(DdlEditComponent, { i: { id: 0 } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /** 
   * 批量删除
   */
  batchRemove(): void {
    let ids: number[] = this.selectedRows.map(item => item.id);
    this._ddl.batchRemove(ids).subscribe((res) => {
      this.reload();
    });
  }
}
