import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisAliasListEditComponent } from '../edit/edit.component';
import { AliasService } from '../../../../service/alias.service';

@Component({
  selector: 'app-basis-alias-list',
  templateUrl: './alias-list.component.html',
})
export class BasisAliasListComponent extends TableBasis implements OnInit {
  url: string = '/alias/data/list';
  searchSchema: SFSchema = {
    properties: {
      type_id: {
        type: 'string',
        title: '分类名称',
        ui: {
          placeholder: '请输入分类名称',
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: '#', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id', width: '60px', fixed: 'left' },
    { title: '分类名称', index: 'type_name' },
    { title: '标准名称', index: 'name' },
    { title: '别名', index: 'aname' },
    { title: '创建人', index: 'creator_id' },
    { title: '时间', sort: true, index: 'created_at' },
    { title: '时间', sort: true, index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['alias.data.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑',  
          click: (record) => {
            this.modal.create(BasisAliasListEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _aliasService: AliasService, 
    private _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {}

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(BasisAliasListEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._aliasService.remove(ids).subscribe((res) => {
      this.reload();
    });
  }

}
