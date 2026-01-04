import { Component, OnInit, ViewChild, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { SFSchema, SFUISchema, SFComponent } from '@delon/form';
import { SliderMenuService } from '../../../../service/menu.service';
import { Menu } from '@delon/theme';
import { isEmpty, isString} from 'lodash';
import { RoleService } from '../../../../service/role.service';
import { PermissionService } from '../../../../service/permission.service';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-menu-list-edit',
  templateUrl: './edit.component.html',
})
export class MenuListEditComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  @ViewChild('sf', { static: true }) sf: SFComponent;
  schema: SFSchema = {
    properties: {
      source: {
        type: 'string',
        title: '菜单归属',
        enum: [
          { label: 'CRM', value: 'CRM' },
        ],
        default: 'CRM'
      },
      parent_id: {
        type: 'string',
        title: '父级菜单',
      },
      text: { type: 'string', title: '菜单名称' },
      i18n: { type: 'string', title: 'i18n主键' },
      group: { type: 'boolean', title: '分组' },
      linkExact: { type: 'boolean', title: '精准匹配' },
      link: { type: 'string', title: '路由' },
      component_name: { type: 'string', title: '组件路径' },
      externalLink: { type: 'string', title: '外部链接' },
      target: {
        type: 'string',
        title: '链接目标',
        enum: [
          { label: '在新窗口中打开', value: '_blank' },
          { label: '在相同的框架中打开', value: '_self' },
          { label: '在父框架集中打开', value: '_parent' },
          { label: '在整个窗口中打开', value: '_top' },
        ]
      },
      icon: { type: 'string', title: '图标' },
      hide: { type: 'boolean', title: '隐藏菜单' },
      hideInBreadcrumb: { type: 'boolean', title: '隐藏面包屑' },
      shortcut: { type: 'boolean', title: '快捷菜单项' },
      shortcutRoot: { type: 'boolean', title: '快捷菜单根节点' },
      reuse: { type: 'boolean', title: '允许复用' },
      weight: { type: 'number', title: '权重', default: 100 },
      role: { type: 'string', title: '角色' },
      ability: { type: 'number', title: '权限' },
    },
    required: ['source', 'text', 'weight'],
  };
  ui: SFUISchema = {
    '*': {
      spanLabelFixed: 100,
      grid: { span: 12 },
    },
    $source: {
      placeholder: '请选择菜单归属',
    },
    $parent_id: {
      placeholder: '请选择父级菜单',
      widget: 'tree-select',
      defaultExpandAll: true,
      allowClear: true,
      dropdownStyle: { height: '60vh', 'overflow-y': 'auto' },
      asyncData: () => {
        return this._sideMenu.getMenusOptions();
      },
    },
    $text: {
      placeholder: '请填写菜单名称',
    },
    $i18n: {
      placeholder: '请填写i18n主键',
    },
    $group: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $link: {
      placeholder: '请填写路由,link、externalLink 二选其一',
    },
    $component_name: {
      visibleIf: {
        source: (value: any) => {
          return value === 'IMC';
        }
      }
    },
    $linkExact: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $externalLink: {
      placeholder: '请填写外部链接,link、externalLink 二选其一',
    },
    $target: {
      placeholder: '请选择链接target',
      allowClear: true,
    },
    $icon: {
      placeholder: '请填写图标',
      widget: 'select-icon',
      colSize: 2,
      isAddAnticon: true,
    },
    $hide: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $hideInBreadcrumb: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $shortcut: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $shortcutRoot: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $reuse: {
      checkedChildren: '是',
      unCheckedChildren: '否'
    },
    $weight: {
      placeholder: '请填写权重',
    },
    $role: {
      placeholder: '请选择角色',
      widget: 'select',
      allowClear: true,
      maxTagCount: 2,
      mode: 'multiple',
      asyncData: () => this._role.getRoleOptions(),
    },
    $ability: {
      grid: { span: 24 },
      widget: 'transfer',
      showSearch: true,
      titles: [ '全部', '已选' ],
      listStyle: { 'width.%': 46, 'height.px': 300 },
      asyncData: () => {
        const acl = this.record && this.record.data && this.record.data.acl;
        if (acl) {
          return this._permission.transformTransferItem(isEmpty(acl) ? [] : acl.ability);
        } else {
          return this._permission.transformTransferItem([]);
        }
      },
    },
  };

  constructor(
    private nzmodal: NzModalRef,
    private _role: RoleService,
    private _injector: Injector,
    private _permission: PermissionService,
    private _sideMenu: SliderMenuService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this._sideMenu.view(this.record.id).subscribe(res => {
        res.data = Object.assign(res.data, {role: res.data.acl && res.data.acl.role});
        this.i = this.splitAcl(res.data);
      });
    }
  }

  transformAcl(item): void {
    if (item) {
      item.acl = { role: item.role, ability: item.ability };
      delete(item.role);
      delete(item.ability);
    }
  }

  splitAcl(item): Object {
    let obj: object = {};
    if (item && item.acl) {
      for (const i in item) {
        if (i === 'acl' && isString(item[i])) {
          item[i] = JSON.parse(item[i]);
          obj = Object.assign(obj, { role: item[i].role, ability: item[i].ability });
        } else {
          obj = Object.assign(obj, item);
        }
      }
      delete(item.acl);
    }
    return isEmpty(obj) ? item : obj;
  }

  save(item: Menu): void {
    this.transformAcl(item);
    if (this.record.id > 0) {
      this._sideMenu.edit(this.record.id, item).subscribe(res => {
        this.nzmodal.close(item);
      });
    } else {
      this._sideMenu.add(item).subscribe(res => {
        this.nzmodal.close(item);
      });
    }
  }

  close(): void {
    this.nzmodal.destroy(false);
  }
}
