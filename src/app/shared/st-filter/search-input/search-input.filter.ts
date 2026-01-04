import { Component, OnInit, OnChanges, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'fs-search-input-filter',
    templateUrl: './search-input.filter.html',
    styleUrls: ['./search-input.filter.less'],
})

export class SearchInputFilter implements OnInit, OnChanges {
    /** 占位符 */
    @Input() placeholder: string = '请输入关键字查询';
    /** 标题文字 */
    @Input() titleText: string;
    /** 控件类型 */
    @Input() type: string;
    /** 设置开始日期键值 */
    @Input() key: string = 'key';
    /** 自定义筛选图标(脚手架提供的图标) */
    @Input() filterIcon: string = 'filter';
    /** 使用阿里 iconfont 图标 */
    @Input() filterFontIcon: string;

    value: string = null;
    isvisible: boolean = false;


    /** 确认事件 */
    @Output() confirm: EventEmitter<object> = new EventEmitter<object>();
    /** 重置事件 */
    @Output() reset: EventEmitter<string[]> = new EventEmitter<string[]>();

    constructor() {}

    ngOnInit(): void {}

    ngOnChanges(): void {}

    /** 确认 */
    onconfirm(): void {
        this.isvisible = false;
        this.confirm.emit({[this.key]: this.value});
    }

    /** 重置 */
    onreset(): void {
        this.isvisible = false;
        this.value = null;
        this.reset.emit([this.key]);
    }
}
