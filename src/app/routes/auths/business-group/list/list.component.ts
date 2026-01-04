import { Component, OnInit, HostListener, ViewChild } from '@angular/core';
import { NzFormatEmitEvent, NzTreeNode, NzTreeNodeOptions, NzTreeComponent } from 'ng-zorro-antd';
import { flattenDeep } from 'lodash';
import { STColumn } from '@delon/abc';
import { ModalHelper } from '@delon/theme';
import { SFSchemaEnum } from '@delon/form';
import { BusinessGroupService } from '../../../../service/business-group.service';
import { NccService } from '../../../../service/ncc.service';
import { RegionService } from '../../../../service/region.service';
import { AuthsBusinessGroupEditComponent } from '../edit/edit.component';
import { eachTreeData } from '../../../../utils/utils-function';

@Component({
  selector: 'app-business-group-list',
  templateUrl: './list.component.html',
  styleUrls: ['./business-group.less'],
})
export class BusinessGroupListComponent implements OnInit {
  /** 加载 */
  isLoading: boolean = false;

  /** 树节点 */
  nodes: NzTreeNodeOptions;

  /** 当前选中节点添加高亮 */
  activedNode: NzTreeNode;

  /** 当前选中的节点数据 */
  currentSelectNodeData: any = [];

  /** 拖动的节点元素 */
  dragNodeElement: any;

  /** 多选 */
  checkBoxKeys: number[];

  @HostListener('mouseleave', ['$event'])
  mouseLeave(event: MouseEvent): void {
    event.preventDefault();
    if (this.dragNodeElement && this.dragNodeElement.className.indexOf('is-dragging') > -1) {
      this.dragNodeElement.className = this.dragNodeElement.className.replace(' is-dragging', '');
    }
  }

  @HostListener('mousedown', ['$event'])
  mouseDown(): void {
    // do not prevent
    if (this.dragNodeElement && this.dragNodeElement.className.indexOf('is-dragging') > -1) {
      this.dragNodeElement.className = this.dragNodeElement.className.replace(' is-dragging', '');
    }
  }

  @ViewChild('organizTree', { static: false }) organizTree!: NzTreeComponent;

  /** 下级部门表格列配置 */
  childrenColumns: STColumn[] = [
    { title: 'ID', index: 'id', width: '60px' },
    { title: '部门名称', index: 'name' },
  ];


  constructor(
    public modal: ModalHelper,
    public nccService: NccService,
    public regionService: RegionService,
    private _businessGroup: BusinessGroupService) { }

  ngOnInit(): void {
    this.getTreeData();
  }

  /** 新增 */
  add(): void {
    this.modal.createStatic(AuthsBusinessGroupEditComponent, { i: { id: 0 } }, { size: 'md' }).subscribe(() => this.getTreeData());
  }

  /**
   * 编辑
   * @param {Event} event
   * @param {NzTreeNode} node
   */
  edit(event: Event, node: NzTreeNode): void {
    event.stopPropagation();
    this.modal.createStatic(AuthsBusinessGroupEditComponent, { record: node }, { size: 'md' }).subscribe(() => this.getTreeData());
  }

  /**
   * 获取部门数据
   * @param {Function} callback
   */
  getTreeData(callBack?: Function): void {
    this.isLoading = true;
    this._businessGroup.getBusinessGroup().subscribe((res) => {
      this.isLoading = false;
      this.nodes = res;
      this.queryDepts(this.activedNode ? this.activedNode.key : res[0].key);
      if (!this.activedNode) {
        this.activedNode = res && res[0];
      }
      this.checkBoxKeys = [];
      if (typeof (callBack) === 'function') {
        callBack();
      }
    }, (err) => {
      console.error(err);
    });
  }

  /**
   * 开始拖拽时调用
   * @param {NzFormatEmitEvent} event
   */
  dragStart({ event }: NzFormatEmitEvent): void {
    this.activedNode = null;
    this.dragNodeElement = event.srcElement;
    if (this.dragNodeElement.className.indexOf('is-dragging') === -1) {
      this.dragNodeElement.className = event.srcElement['className'] + ' is-dragging';
    }
  }

  /**
   * 选中节点
   * @param {NzFormatEmitEvent} data
   */
  activeNode({ node }: NzFormatEmitEvent): void {
    if (this.activedNode) {
      this.activedNode = null;
    }
    node.isSelected = true;
    this.queryDepts(node.key);
    this.activedNode = node;
  }

  /**
   * 双击打开展开节点
   * @param {NzTreeNode | NzFormatEmitEvent} data
   */
  openFolder(data: NzTreeNode | NzFormatEmitEvent): void {
    const node = data instanceof NzTreeNode ? data : data.node;
    const { origin, isExpanded } = node;

    if (!isExpanded) {
      origin.isLoading = true;
      setTimeout(() => {
        node.isExpanded = !isExpanded;
        origin.isLoading = false;
      }, 500);
    } else {
      node.isExpanded = !isExpanded;
    }
  }

  /**
   * 递归tree
   * @param {NzTreeNode} items
   */
  recursionTree(items: NzTreeNode[]): any[] {
    const arr: any[] = [];
    items.forEach((item, key) => {
      arr[key] = item.children.length > 0 ? this.recursionTree(item.children) : item.key;
    });
    return flattenDeep(arr);
  }

  /**
   * 点击树节点 Checkbox 触发
   * @param {NzFormatEmitEvent} item
   */
  checkBoxChange({ nodes }: NzFormatEmitEvent): void {
    this.checkBoxKeys = this.recursionTree(nodes);
  }


  /**
   * 批量删除
   */
  batchRemove(): void {
    this._businessGroup.batchRemove(this.checkBoxKeys).subscribe((res) => {
      if (res.code === 0) {
        this.activedNode = null;
        this.getTreeData();
      }
    });
  }


  /**
 * 获取事业群下部门
 * @param {number|string} deptId
 */
  queryDepts(deptId: number | string): void {
    this._businessGroup.getDeptList({ dept_business_id: deptId }).subscribe(({ data }) => {
      this.currentSelectNodeData = data;
    });
  }
}
