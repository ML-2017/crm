import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { STColumn, STComponent } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { map } from 'rxjs/operators';
import { NzTreeNodeOptions } from 'ng-zorro-antd';
import { UserService } from '../../../../service/user.service';
import { RoleService } from '../../../../service/role.service';
import { OrganizationService } from '../../../../service/organization.service';
import { UserEditComponent } from '../edit/edit.component';
import { UserBindJsDeptComponent } from '../bind-js-dept/bind-js-dept.component';
import { UserBindOrderDeptComponent } from '../bind-order-dept/bind-order-dept.component';
import { UserBindCompanyComponent } from '../bind-company/bind-company.component';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';

@Component({
  selector: 'app-user-list',
  templateUrl: './list.component.html',
})
export class UserListComponent extends TableBasis implements OnInit {
  url: string = `/user/list`;
  expandForm = false;
  isModalShow: boolean;
  modalTitle: string = '新增用户';
  treeData: NzTreeNodeOptions;

  @ViewChild('addForm', { static: true }) addForm: STComponent;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: {
          placeholder: '请输入用户姓名',
        }
      },
      name: {
        type: 'string',
        title: '姓名',
        ui: {
          placeholder: '请输入用户姓名',
        },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        ui: {
          widget: 'fs-tree-select',
          allowClear: true,
          multiple: true,
          placeholder: '请选择部门',
          defaultExpandAll: true,
          checkable: true,
          dropdownStyle: { 'max-height': '60vh' },
          asyncData: () => {
            return this._os.getTreeOptions();
          }
        }
      },
      role_ids: {
        type: 'string',
        title: '角色',
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择角色',
          asyncData: () => {
            const array = [];
            return this._role.getRoleList({ ps: 100 }).pipe(
              map(m => {
                m.data.forEach((item) => {
                  array.push({ label: item.display_name, value: item.id });
                });
                return array;
              })
            );
          }
        }
      },
      branching: {
        type: 'string',
        title: '产品线',
        enum: this.cacheService.getNone('ddl')['BRANCHING'],
        ui: {
          widget: 'select',
          mode: 'multiple',
          allowClear: true,
          placeholder: '请选择产品线',
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '停用', value: 0 },
          { label: '启用', value: 1 }
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true,
        }
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '80px', fixed: 'left' },
    { title: '姓名', index: 'name' },
    { title: '账号', index: 'username' },
    { title: '工号', index: 'staff_no' },
    { title: '所属公司', index: 'company', render: 'companys' },
    { title: '所属部门', index: 'dept_name' },
    { title: '职位', index: 'position', render: 'position' },
    {
      title: '产品线', index: 'branching', render: 'branching'
    },
    {
      title: '状态', type: 'tag', index: 'status',
      tag: {
        0: { text: '停用', color: '' },
        1: { text: '启用', color: 'green' },
      },
      filter: {
        menus: [
          { text: '停用', value: 0 },
          { text: '启用', value: 1 },
        ],
        multiple: false,
      }
    },
    { title: 'ERP经办人', index: 'manager', render: 'manager' },
    { title: '角色', index: 'roles', render: 'roles' },
    { title: '辅助部门', index: 'assist_depts', render: 'assist_depts' },
    { title: '创建时间', sort: true, type: 'date', index: 'created_at' },
    { title: '更新时间', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      fixed: 'right',
      acl: {
        ability: ['user.edit']
      },
      width: '0px',
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(UserEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          iif: (item) => {
            // 判断只有JS会计才有权限
            const roleNames = this.deepGet(item, 'roles').map(m => m.name).filter(v => v === 'jskj');
            return roleNames.includes('jskj');
          },
          text: 'JS部门',
          click: (record) => {
            this.modal.createStatic(UserBindJsDeptComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '监管部门',
          // iif: (item) => {
          //   // 判断只有订单审批人&学术推广经理才有权限 xstgjl ddsp
          //   const roleNames = this.deepGet(item, 'roles').map(m => m.name).filter(v => v === 'ddsp' || v === 'xstgjl');
          //   return roleNames.includes('ddsp') || roleNames.includes('xstgjl');
          // },
          click: (record) => {
            this.modal.createStatic(UserBindOrderDeptComponent, { record }, { size: 460 }).subscribe(() => this.reload());
          },
        },
        {
          text: '绑定公司',
          click: (record) => {
            this.modal.createStatic(UserBindCompanyComponent, { record }, { size: 460 }).subscribe(() => this.reload());
          },
        }
      ],
    }
  ];

  constructor(
    public userService: UserService,
    private _os: OrganizationService,
    private _injector: Injector,
    private _user: UserService,
    private _role: RoleService,

  ) {
    super(_injector);
  }

  /**
   * 添加用户
   */
  add() {
    this.modal
      .createStatic(UserEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._user.removed(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  ngOnInit(): void {
    this.userService.change.subscribe(() => {
      this.st.reload();
    });
    this._os.getOrganization().subscribe((res) => {
      this.treeData = res;
    });
  }

  handleCancel() {
    this.isModalShow = false;
  }
}
