import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { RoleService } from '../../../../service/role.service';
import { PermissionService } from '../../../../service/permission.service';

@Component({
  selector: 'app-role-edit',
  templateUrl: './edit.component.html',
})
export class RoleEditComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '标识', maxLength: 30 },
      scope: { type: 'string', title: '权限范围', enum: this.cacheService.getNone('ddl')['ROLE.ROLE_SCOPE'] },
      display_name: { type: 'string', title: '名称', maxLength: 50 },
      permissions: { type: 'string', title: '权限' },
    },
    required: ['name', 'scope', 'display_name'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 80,
      grid: {span: 24 },
    },
    $name: {
      placeholder: '请填写角色编码',
    },
    $scope: {
      widget: 'select',
      placeholder: '请选择权限范围',
      allowClear: true,
    },
    $display_name: {
      placeholder: '请填写角色名称',
    },
    $permissions: {
      grid: { span: 24 },
      widget: 'transfer',
      showSearch: true,
      titles: [ '全部', '已选' ],
      listStyle: { 'width.%': 45, 'height.px': 300 },
      asyncData: () => {
        if (this.i.permissions) {
          return this._permission.transformTransferItem(this.i.permissions.map(m => m.id));
        } else {
          return this._permission.transformTransferItem([]);
        }
      },
    }
  };

  constructor(
    private nzmodal: NzModalRef,
    private _injector: Injector,
    private _permission: PermissionService,
    private _roleService: RoleService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._roleService.view(this.record.id)
          .subscribe((res: any) => (this.i = res.data));
    }
  }

  save(value: any) {
    if (this.record.id > 0) {
      this._roleService.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    } else {
      this._roleService.addRole(value).subscribe(res => {
        if (res.code === 0) {
          this.nzmodal.close(true);
        }
      });
    }
  }

  close() {
    this.nzmodal.destroy();
  }
}
