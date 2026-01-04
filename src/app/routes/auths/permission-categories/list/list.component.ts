import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { PermissionCategoriesEditComponent } from '../edit/edit.component';
import { PermissionService } from '../../../../service/permission.service';

@Component({
  selector: 'app-permission-categories-list',
  templateUrl: './list.component.html',
})
export class PermissionCategoriesListComponent extends TableBasis implements OnInit {
  url: string = `/permission_categorie/list`;
  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入名称',
        }
      }
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '名称', index: 'name' },
    { title: '描述', index: 'description' },
    { title: '创建时间', sort: true, index: 'created_at' },
    { title: '更新时间', sort: true, index: 'updated_at' },
    {
      title: '操作',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(PermissionCategoriesEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _permissionCate: PermissionService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /**
   * 新增权限分类
   */
  add(): void {
    this.modal
      .createStatic(PermissionCategoriesEditComponent, { record: { id: 0, title: '新增权限分类' } }, {size: 'md'})
      .subscribe(() => this.st.reload());
  }

  /**
   * 删除多少
   * @param {number[]} ids 以逗号分割
   */
  batchRemove(): void {
    const ids: number[] = this.selectedRows.map(item => item.id);
    this._permissionCate.batchRemoveCatetory(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
