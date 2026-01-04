import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { BasisAliasTypeEditComponent } from '../edit/edit.component';
import { AliasService } from '../../../../service/alias.service';

@Component({
  selector: 'app-basis-alias-type',
  templateUrl: './alias-type.component.html',
})
export class BasisAliasTypeComponent extends TableBasis implements OnInit {
  url: string = `/alias/type/list`;
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '分类名称',
        ui: {
          placeholder: '请选择分类名称',
        },
      }
    }
  };
  columns: STColumn[] = [
    { title: '#', index: 'id', type: 'checkbox' },
    { title: '#', sort: {default: 'descend'}, index: 'id' },
    { title: '分类名称', index: 'name' },
    { title: '识别码', index: 'op_code' },
    { title: '建立时间', sort: true, type: 'date', index: 'created_at' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      acl: {
        ability: ['alias.type.edit']
      },
      buttons: [
        { 
          iif: (item) => item._auth.edit,
          text: '编辑', 
          click: (record) => {
            this.modal.create(BasisAliasTypeEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _aliasService: AliasService) {
    super(_injector);
  }

  ngOnInit() { }

  /**
   * 删除
   */
  add(): void {
    this.modal
      .createStatic(BasisAliasTypeEditComponent, { i: { id: 0 } } , { size: 'md' })
      .subscribe(() => this.st.reload());
  }
  
  /**
   * 删除
   */
  remove() {
    let ids: number[] = this.getRowCheckIds();
    this._aliasService.removeAliasType(ids).subscribe((res) => {
      this.reload();
    });
  }
}
