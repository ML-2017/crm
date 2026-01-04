import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { PermissionEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';
import { PermissionService } from '../../../../service/permission.service';

@Component({
  selector: 'app-permission-list',
  templateUrl: './list.component.html',
})
export class PermissionListComponent extends TableBasis implements OnInit {
  url: string = `/permission/list`;
  loading = false;
  expandForm = false;

  searchSchema: SFSchema = {
    properties: {
      name: {
        type: 'string',
        title: '标识',
        ui: {
          placeholder: '请输入标识',
        },
      },
      display_name: {
        type: 'string',
        title: '名称',
        ui: {
          placeholder: '请输入权限名称',
        },
      },
      category_id: {
        type: 'string',
        title: '分类',
        ui: {
          widget: 'select',
          placeholder: '请选择权限分类',
          allowClear: true,
          asyncData: () => this._permissions.getPermissionCategoriesOptions(),
        }
      },
    }
  };

  columns: STColumn[] = [
    {title: '编号', index: 'id', type: 'checkbox'},
    {title: 'ID', sort: {default: 'descend'}, index: 'id'},
    {title: '标识', index: 'name'},
    {title: '名称', index: 'display_name'},
    {title: '分类', index: 'category.name'},
    {
      title: '创建时间', sort: true, index: 'created_at', type: 'date'},
    {
      title: '更新时间', sort: true, index: 'updated_at', type: 'date' },
    {
      title: '操作',
      acl: {
        ability: ['permission.edit']
      },
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(PermissionEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          }
        },
      ],
    }
  ];

  constructor(
    private _permissions: PermissionService,
    private _injector: Injector) {
      super(_injector);
  }

  ngOnInit() {}

  /**
   * 添加权限
   */
  add() {
    this.modal
        .createStatic(PermissionEditComponent, {i: {id: 0}}, { size: 'md' })
        .subscribe(() => this.st.reload());
  }

  /** 删除权限 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._permissions.removePermission(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
