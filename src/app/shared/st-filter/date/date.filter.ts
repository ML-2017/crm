import { Component, OnInit, OnChanges, Input, Output, EventEmitter } from '@angular/core';
import { format } from 'date-fns';

@Component({
    selector: 'fs-date-filter',
    templateUrl: './date.filter.html',
    styleUrls: ['./date.filter.less'],
})

export class DateFilter implements OnInit, OnChanges {
    /** 标题文字 */
    @Input() titleText: string;
    /** 控件类型 */
    @Input() type: string;
    /** 设置开始日期键值 */
    @Input() startKey: string = 'startDate';
    /** 设置结束日期键值 */
    @Input() endKey: string = 'endDate';
    /** 自定义筛选图标(脚手架提供的图标) */
    @Input() filterIcon: string = 'filter';
    /** 使用阿里 iconfont 图标 */
    @Input() filterFontIcon: string;

    startValue: Date | null = null;
    endValue: Date | null = null;
    isvisible: boolean = false;


    /** 确认事件 */
    @Output() confirm: EventEmitter<object> = new EventEmitter<object>();
    /** 重置事件 */
    @Output() reset: EventEmitter<string[]> = new EventEmitter<string[]>();

    constructor() {}

    ngOnInit(): void {}

    ngOnChanges(): void {}

    /** 开始日期禁用条件 */
    disabledStartDate = (startValue: Date): boolean => {
        if (!startValue || !this.endValue) {
            return false;
        }
        return startValue > this.endValue;
    }

    /** 结束日期禁用条件 */
    disabledEndDate = (endValue: Date): boolean => {
        if (!endValue || !this.startValue) {
            return false;
        }
        return endValue <= this.startValue;
    }

    /** 开始日期变化的回调 */
    onStartChange(date: Date): void {
        this.startValue = date;
    }

    /** 结束日期变化的回调 */
    onEndChange(date: Date): void {
        this.endValue = date;
    }

    /** 确认 */
    onconfirm(): void {
        this.isvisible = false;
        this.confirm.emit({[this.startKey]: format(this.startValue, 'YYYY-MM-DD'), [this.endKey]: format(this.endValue, 'YYYY-MM-DD')});
    }

    /** 重置 */
    onreset(): void {
        this.isvisible = false;
        this.startValue = this.endValue = null;
        this.reset.emit([this.startKey, this.endKey]);
    }
}
