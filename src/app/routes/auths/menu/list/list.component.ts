import { Component, OnInit, Injector, Inject } from '@angular/core';
import { SliderMenuService } from '../../../../service/menu.service';
import { TableBasis } from '../../../table-basis';
import { MenuListEditComponent } from '../edit/edit.component';
import { flattenDeep } from 'lodash';
import { TokenService, DA_SERVICE_TOKEN } from '@delon/auth';

@Component({
  selector: 'app-menu-list',
  templateUrl: './list.component.html',
  styleUrls: ['../menu.less']
})
export class MenuListComponent extends TableBasis implements OnInit {
  /** 数据 */
  data: any;
  /** 全选 */
  allChecked: boolean;
  /** 菜单默认是不是展开 */
  isExpand: boolean = true;
  /** 扩展数据缓存 */
  expandDataCache = [];
  /** 加载图标 */
  isLoading: boolean;
  /** checkbox indeterminate 状态 */
  indeterminate: boolean;
  /** 已选数量 */
  checkedItem: any[] = [];
  /** 定义列属性 */
  colunm: any[] = [
    { title: '分组', index: 'group', desc: '是否显示分组名，默认: true，指示例中的【主导航】字样' },
    { title: '路由', index: 'link', desc: '路由，link、externalLink 二选其一'},
    { title: '路由匹配', index: 'linkExact', desc: '路由是否精准匹配，默认: false #344'},
    { title: '外部链接', index: 'externalLink', desc: '外部链接，link、externalLink 二选其一' },
    { title: '链接目标', index: 'target', desc: '链接 target' },
    { title: '图标', index: 'icon', desc: '菜单图标，只对一级菜单有效' },
    { title: '隐藏菜单', index: 'hide', desc: '是否隐藏菜单' },
    { title: '面包屑', index: 'hideInBreadcrumb', desc: '隐藏面包屑，指 page-header 组件的自动生成面包屑时有效' },
    { title: 'ACL', index: 'acl', desc: 'ACL配置' },
    { title: '快捷菜单', index: 'shortcut', desc: '是否快捷菜单项' },
    { title: '根节点', index: 'shortcutRoot', desc: '快捷菜单根节点' },
    { title: '允许复用', index: 'reuse', desc: '是否允许复用，需配合 reuse-tab 组件' },
  ];

  constructor(
    private _sideMenu: SliderMenuService,
    private _injector: Injector,
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService) {
    super(_injector);
  }

  ngOnInit(): void {
    this.getMenusData();
  }

  /**
   * 折叠
   * @param {any[]} array
   * @param {any} data
   * @param {boolean} $event
   */
  collapse(array: any[], data: any, $event: boolean): void {
    if ($event === false) {
      if (data.children) {
        data.children.forEach(d => {
          const target = array.find(a => a.id === d.id);
          target.expand = false;
          this.collapse(array, target, false);
        });
      } else {
        return;
      }
    }
  }

  /**
   * 将树转换为列表，并扩展一些属性
   * @param {object->Menu} root
   * */
  convertTreeToList(root: object): any[] {
    const stack = [];
    const array = [];
    const hashMap = {};
    stack.push({ ...root, level: 0, expand: this.isExpand });

    while (stack.length !== 0) {
      const node = stack.pop();
      this.visitNode(node, hashMap, array);
      if (node.children) {
        for (let i = node.children.length - 1; i >= 0; i--) {
          stack.push({ ...node.children[ i ], level: node.level + 1, expand: this.isExpand, parent: node });
        }
      }
    }
    return array;
  }

  visitNode(node: any, hashMap: object, array: any[]): void {
    if (!hashMap[node.id]) {
      hashMap[node.id] = true;
      array.push(node);
    }
  }

  /**
   * 获取菜单数据
   */
  getMenusData(): void {
    this.isLoading = true;
    this._sideMenu.getMenusList().subscribe((res) => {
      this.data = res;
      this.isLoading = false;
      this.data.forEach(item => {
        this.expandDataCache[item.id] = this.convertTreeToList(item);
      });
      this.refreshStatus();
    });
  }

  transformRemove(children): string {
    return children ? '此菜单下面包含子菜单,将会被一并删除,确定删除吗?' : '确定删除吗?';
  }

  /**
   * target 链接目标转换
   * @param {string} value
   * @returns {string}
   */
  targetTransform(value: string): string {
    let str: string = '';
    switch (value) {
      case '_blank':
        str = '在新窗口中打开被链接文档';
        break;
      case '_self':
        str = '在相同的框架中打开被链接文档';
        break;
      case '_parent':
        str = '在父框架集中打开被链接文档';
        break;
      case '_top':
        str = '在指定的框架中打开被链接文档';
        break;
      default:
        break;
    }
    return str;
  }

  /**
   * 布尔值转换
   * @param {boolean | null} value
   */
  booleanTransform(value: boolean | null): string {
    let val: string;
    if (value === true) {
      val = '是';
    } else if (value === false) {
      val = '否';
    } else if (value === null) {
      val = '';
    } else {
      val = value;
    }
    return val;
  }

  /**
   * 字符串处理
   * @param {string} str
   */
  splitStr(str: string): string {
    if (typeof str === 'string') {
      let value = str;
      if (~str.indexOf(`anticon-`)) {
        value = value
          .split('-')
          .slice(1)
          .join('-');
      }
      return value;
    }
    return '';
  }

  /**
   * 递归修改属性
   * @param {any} data
   * @param {boolean} bool
   */
  deepMenu(data: any[], bool?: boolean) {
    data.forEach((item) => {
      item.checked = bool;
      if (item.children) {
        this.deepMenu(item.children, bool);
      }
    });
  }

  /**
   * 更新状态
   */
  refreshStatus(): void {
    const arr = flattenDeep(this.expandDataCache.filter(f => f));
    const allChecked = arr.every(v => v.checked === true);
    const allUnChecked = arr.every(v => !v.checked);
    this.allChecked = allChecked;
    this.indeterminate = !allChecked && !allUnChecked;
    this.checkedItem = arr.filter(v => v.checked);
  }

  /**
   * 清除所有已选项
   */
  clearChecked(): void {
    this.deepMenu(flattenDeep(this.expandDataCache.filter(f => f)), false);
    this.refreshStatus();
  }

  /**
   * 全选
   * @param {boolean} $event
   */
  checkAll(value: boolean): void {
    this.deepMenu(flattenDeep(this.expandDataCache.filter(f => f)), value);
    this.refreshStatus();
  }

  /** 选中的回调 */
  checkboxChange(item: any): void {
    this.refreshStatus();
  }

  /**
   * 新增
   */
  add(): void {
    this.modal
      .createStatic(MenuListEditComponent, { i: { id: 0 } }, { size: 'lg' })
      .subscribe((res) => {
        this.getMenusData();
        this._sideMenu.updateMenu();
      });
  }

  /**
   * 编辑
   * @param {object} item
   */
  edit(item): void {
    this.modal
      .open(MenuListEditComponent, { record: { id: item.id, data: item } }, 'lg')
      .subscribe((res) => {
        if (res) {
          this.getMenusData();
          this._sideMenu.updateMenu();
        }
      });
  }

  /**
   * 批量删除
   */
  batchRemove(): void {
    const ids: number[] = this.checkedItem.map(item => item.id);
    this._sideMenu.batchRemove(ids).subscribe((res) => {
      this.getMenusData();
      this._sideMenu.updateMenu();
    });
  }
}
