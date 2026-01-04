import { Component, OnInit, Injector, Inject } from '@angular/core';
import { SliderMenuService } from '../../../../service/menu.service';
import { TableBasis } from '../../../table-basis';
import { flattenDeep } from 'lodash';
import { MiniMenuListEditComponent } from '../edit/edit.component';
import { TokenService, DA_SERVICE_TOKEN } from '@delon/auth';

@Component({
  selector: 'app-auth-mini-menu-list',
  templateUrl: './list.component.html',
  styleUrls: ['../../menu/menu.less']
})
export class AuthsMiniMenuListComponent extends TableBasis implements OnInit {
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
    { title: '路径', index: 'link' },
    { title: 'APP_ID', index: 'app_id' },
    { title: '图标', index: 'img' },
    { title: '权重', index: 'weight' },
    { title: '是否隐藏', index: 'hide' },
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
    this._sideMenu.getMiniMenusList().subscribe((res) => {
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
      .createStatic(MiniMenuListEditComponent, { i: { id: 0 } }, { size: 'lg' })
      .subscribe((res) => {
        this.getMenusData();
      });
  }

  /**
   * 编辑
   * @param {object} item
   */
  edit(item): void {
    this.modal
      .open(MiniMenuListEditComponent, { record: { id: item.id, data: item } }, 'lg')
      .subscribe((res) => {
        if (res) {
          this.getMenusData();
        }
      });
  }

  /**
   * 批量删除
   */
  batchRemove(): void {
    const ids: number[] = this.checkedItem.map(item => item.id);
    this._sideMenu.miniRemove(ids).subscribe((res) => {
      this.getMenusData();
    });
  }
}
