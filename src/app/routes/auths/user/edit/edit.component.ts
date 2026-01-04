import { Component, OnInit, Injector } from '@angular/core';
import { NzMessageService, NzModalRef } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { SFSchema, SFUISchema } from '@delon/form';
import { UserService } from '../../../../service/user.service';
import { RoleService } from '../../../../service/role.service';
import { PermissionService } from '../../../../service/permission.service';
import { of } from 'rxjs';
import { BaseForm } from '../../../base-form';
import { ufUserConfig } from '../../../../selects/index.select';
import { filterObjEmpty } from '../../../../utils/utils-function';
@Component({
  selector: 'app-user-edit',
  templateUrl: './edit.component.html',
})
export class UserEditComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;
  /** 当前权限点 */
  current_permissions: number[] = [];

  constructor(
    public msg: NzMessageService,
    private modal: NzModalRef,
    private _user: UserService,
    private _injector: Injector,
    private _role: RoleService,
    private _permission: PermissionService,
  ) {
    super(_injector);
  }

  schema: SFSchema = {
    properties: {
      name: { type: 'string', title: '姓名', minLength: 2 },
      position: { type: 'string', title: '职位' },
      dept_id: {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
      },
      branching: {
        type: 'string',
        title: '产品线',
        enum: this.cacheService.getNone('ddl')['BRANCHING'],
      },
      username: { type: 'string', title: '账号' },
      staff_no: { type: 'string', title: '工号' },
      password: {
        type: 'string',
        title: '密码',
        description: '可不填，不填则不修改',
      },
      status: { type: 'string', title: '状态', default: 1 },
      manager_ids: { type: 'string', title: 'ERP经办人' },
      roles: { type: 'string', title: '角色' },
      direct_permissions: { type: 'string', title: '权限' },
    },
    required: ['name', 'username', 'roles'],
  };

  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 24 },
    },
    $name: {
      placeholder: '请输入姓名',
    },
    $position: {
      placeholder: '请填写职位',
    },
    $username: {
      placeholder: '请填写账号',
    },
    $staff_no: {
      placeholder: '请填写工号',
    },
    $dept_id: {
      widget: 'tree-select',
      placeholder: '选择部门',
      dropdownStyle: { height: '52vh' },
      defaultExpandAll: true,
      allowClear: true,
      showSearch: true,
    },
    $password: {
      widget: 'password-show',
    },
    $branching: {
      widget: 'select',
      mode: 'multiple',
      allowClear: true,
      placeholder: '请选择产品线',
    },
    $status: {
      widget: 'radio',
      asyncData: () => {
        return of([
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ]);
      },
    },
    $manager_ids: {
      widget: 'select-modal',
      config: ufUserConfig(
        {
          searchParam: 'keyword',
          attr: 'uf_managers',
        },
        'checkbox',
      ),
    },
    $roles: {
      widget: 'select',
      mode: 'multiple',
      placeholder: '请选择角色',
      asyncData: () => {
        return this._role.getRoleOptions();
      },
    },
    $direct_permissions: {
      widget: 'transfer',
      titles: ['未选中', '已选中'],
      showSearch: true,
      asyncData: () => {
        return this._permission.transformTransferItem(this.current_permissions);
      },
      listStyle: { 'width.%': 44, 'height.px': 300 },
    },
  };

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._user.getUser(this.record.id).subscribe(res => {
        this.current_permissions = res.data.direct_permissions.map(m => m.id);
        if (Array.isArray(res.data.roles)) {
          res.data.roles = res.data.roles.map(m => m.id);
        }
        if (Array.isArray(res.data.branching)) {
          res.data.branching = res.data.branching.map(m => Number(m.id));
        }
        this.i = res.data;
      });
    }
  }

  save(value: any) {
    value = this.filterAttribute(value);
    if (this.record.id > 0) {
      this._user.edit(this.record.id, value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    } else {
      this._user.add(value).subscribe(res => {
        if (res.code === 0) {
          this.modal.close(true);
        }
      });
    }
  }

  close() {
    this.modal.destroy();
  }
}
