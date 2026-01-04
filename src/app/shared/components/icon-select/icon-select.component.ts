import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ICONS as icons } from './icon.icon';
import { Icon } from '../../../interface/basis.interface';

@Component({
    selector: 'fs-icon-select',
    templateUrl: './icon-select.component.html',
    styleUrls: ['./icon-select.component.less'],
})

export class IconSelectComponent implements OnInit {
    /** 图标 */
    icons: any[];
    /** 是否展开 */
    isExpand: boolean;
    /** 值 */
    @Input()
    value: string;
    /** 文本框占位符 */
    @Input()
    placeholder: string;
    /** 行内样式 */
    @Input()
    styles: Object;
    /** 只读 */
    readonly: boolean;
    /** 列 */
    @Input()
    colSize: number;
    @Input()
    isAddAnticon: boolean;
    /** 选择事件 */
    @Output() onSelectChange = new EventEmitter<string>();
    constructor() {}

    ngOnInit(): void {
        this.icons = icons;
        this.isExpand = false;
        this.placeholder = '请选择图标';
        this.readonly = true;
    }

    /**
     * 切换下拉
     */
    toggle(): void {
        this.isExpand = !this.isExpand;
    }

    /** 处理前缀 */
    prefix(str: string): string {
        return str.replace(/anticon anticon-/, '');
    }

    /**
     * 触发选择回调
     * @param {icon} item
     */
    select(item: Icon): void {
        this.isExpand = false;
        this.value = item.type;
        this.onSelectChange.emit(this.isAddAnticon ? `anticon anticon-${item.type}` : item.type);
    }
}
