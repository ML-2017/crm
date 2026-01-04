import { Component, OnInit, OnChanges, Input, Output, EventEmitter, ViewChild, Injector } from '@angular/core';
import { NzTreeNodeOptions, NzTreeNode, NzTreeSelectComponent, NzFormatEmitEvent } from 'ng-zorro-antd';
import { ArrayService } from '@delon/util';

@Component({
    selector: 'fs-dept-filter',
    templateUrl: './dept.filter.html',
    styleUrls: ['./dept.filter.less'],
})

export class DeptFilter implements OnInit, OnChanges {
    /** 标题文字 */
    @Input() titleText: string;
    /** 控件类型 */
    @Input() type: string;
    /** 键值 */
    @Input() key: string = 'dept_ids[]';
    /** 组件元数据 */
    @Input() data: NzTreeNodeOptions[] | NzTreeNode[];
    /** 自定义筛选图标(脚手架提供的图标) */
    @Input() filterIcon: string = 'filter';
    /** 使用阿里 iconfont 图标 */
    @Input() filterFontIcon: string;
    /** 下拉框高度 */
    @Input() dropdownStyle: object = {'max-height': '50vh', 'overflow-y': 'auto'};
    /** 是否节点前添加复选框 */
    @Input() isCheckable: boolean = true;
    /** 节点是否全部展开 */
    @Input() expandAll: boolean = true;
    /** 结果是否逗号分割 */
    @Input() isCommaSpilt: boolean = false;

    isvisible: boolean = false;
    /** 筛选按钮状态 */
    filterBtnStatus: boolean = false;
    /** 查询框结果 */
    searchValue: string = null;
    /** 已选项 */
    selectedValue: string[] = [];

    /** 确认事件 */
    @Output() confirm: EventEmitter<object> = new EventEmitter<object>();
    /** 重置事件 */
    @Output() reset: EventEmitter<string[]> = new EventEmitter<string[]>();

    @ViewChild('comp', {static: false}) comp: NzTreeSelectComponent;

    constructor(private _injector: Injector) {}

    ngOnInit(): void {}

    ngOnChanges(): void {}

    /** 点击树节点回调 */
    onCheckBoxChange(data: NzFormatEmitEvent): void {
        this.selectedValue = data.keys;
    }

    /** 确认 */
    onconfirm(): void {
        this.isvisible = false;
        this.getSelectedKey.length > 0 ? this.filterBtnStatus = true : this.filterBtnStatus = false;
        this.confirm.emit({[this.key]: this.isCommaSpilt ? this.getSelectedKey.join(',') : this.getSelectedKey});
    }

    /** 获取所选择的项key */
    get getSelectedKey(): string[] {
        if (this.comp as NzTreeSelectComponent) {
            return this._injector.get(ArrayService).treeToArr(this.comp.getCheckedNodeList()).map(m => m.key);
        } else {
            return [];
        }
    }

    /** 清除选中 */
    clearSelectedItem(): void {
        this._injector.get(ArrayService).visitTree(this.comp.getTreeNodes(), (item, parent) => {
            item.isChecked = false;
            item.isHalfChecked = false;
        });
        this.selectedValue = [];
    }

    /** 重置 */
    onreset(): void {
        this.isvisible = this.filterBtnStatus = false;
        this.clearSelectedItem();
        this.reset.emit([this.key]);
    }
}
