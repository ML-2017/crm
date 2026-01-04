import { Component, OnInit, Injector } from '@angular/core';
import { STColumn} from '@delon/abc';
import { SFSchema } from '@delon/form';
import { RoleEditComponent } from '../edit/edit.component';
import { TableBasis } from '../../../table-basis';
import { RoleService } from '../../../../service/role.service';

@Component({
  selector: 'app-role-list',
  templateUrl: './list.component.html',
})
export class RoleListComponent extends TableBasis implements OnInit {
  url: string = `/role/list`;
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
          placeholder: '请输入角色名称',
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: '编号', index: 'id', type: 'checkbox' },
    { title: 'ID', sort: {default: 'descend'}, index: 'id' },
    { title: '标识', index: 'name' },
    { title: '名称', index: 'display_name' },
    {
      title: '创建时间', sort: true, index: 'created_at', type: 'date',
      sorter: () => true,
    },
    {
      title: '更新时间', sort: true, index: 'updated_at', type: 'date',
      sorter: () => true,
    },
    {
      title: '操作',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(RoleEditComponent, {record}, {size: 'md'}).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _role: RoleService,
    private _injector: Injector) {
      super(_injector);
  }

  ngOnInit() {
  }

  /**
   * 新增
   */
  add() {
    this.modal
        .createStatic(RoleEditComponent, {i: {id: 0}}, {size: 'md'})
        .subscribe(() => this.st.reload());
  }

  /**
   * 批量删除角色
   */
  batchRemove() {
    const ids = this.selectedRows.map(function (item) {
      return item.id;
    });
    this._role.batchRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 删除角色
   * @param {Object} record
   */
  remove(record) {
    this._role.remove(record.id).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
