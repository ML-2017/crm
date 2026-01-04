import { Component, OnInit, AfterViewInit, OnChanges, Input, Output, EventEmitter, ViewChild, Injector, ElementRef } from '@angular/core';
import { SFSchemaEnumType, SFSchemaType } from '@delon/form';
import { assign, cloneDeep, isEmpty } from 'lodash';
import { fromEvent, Subscription, Observable } from 'rxjs';
import { pluck } from 'rxjs/operators';
import { NzSelectComponent } from 'ng-zorro-antd';

@Component({
    selector: 'fs-select-filter',
    templateUrl: './select.filter.html',
    styleUrls: ['./select.filter.less'],
})

export class SelectFilter implements OnInit, AfterViewInit, OnChanges {
    /** 标题文字 */
    @Input() titleText: string;
    /** 键值 */
    @Input() key: string;
    /** 组件元数据 */
    @Input() data: SFSchemaEnumType[];
    /** 自定义筛选图标(脚手架提供的图标) */
    @Input() filterIcon: string = 'filter';
    /** 使用阿里 iconfont 图标 */
    @Input() filterFontIcon: string;
    /** 下拉框高度 */
    @Input() dropdownStyle: object = {'max-height': '50vh', 'overflow-y': 'auto'};
    /** 是否多选 */
    @Input() multiple: boolean = true;

    /** 克隆数据 */
    cloneData: SFSchemaEnumType[] = [];
    isvisible: boolean = false;
    /** 筛选按钮状态 */
    filterBtnStatus: boolean = false;
    /** 单选框当前值 */
    radioValue: string = null;
    /** 多选框当前值 */
    checkboxValue: SFSchemaEnumType[] = [];
    /** rxjs 监听事件流 */
    $fromEvent: Subscription;

    /** 确认事件 */
    @Output() confirm: EventEmitter<object> = new EventEmitter<object>();
    /** 重置事件 */
    @Output() reset: EventEmitter<string[]> = new EventEmitter<string[]>();

    @ViewChild('searchInput', {static: false}) searchInput: ElementRef;
    @ViewChild('comp', {static: false}) comp: NzSelectComponent;

    constructor(private _injector: Injector) {}

    ngOnInit(): void {
        this.data = this.data.map((m) => {
            return assign(m, {disabled: false, checked: false});
        });
        this.cloneData = this.data;
    }

    ngOnChanges(): void {
        this.cloneData = cloneDeep(this.data);
    }

    ngAfterViewInit(): void {
        const $inputEvent: Observable<ElementRef | KeyboardEvent> = fromEvent(this.searchInput.nativeElement, 'input');
        this.$fromEvent = $inputEvent.pipe(
            pluck('target', 'value'),
        ).subscribe((val: string) => {
            if(isEmpty(val)) {
                this.cloneData = this.data;
            } else {
                this.cloneData = this.data.filter((v) => {
                   return v['label'].indexOf(val) != -1;
                });
            }
        });
    }

    /** 确认 */
    onconfirm(): void {
        this.isvisible = false;
        if (this.multiple) {
            this.confirm.emit({[this.key]: this.checkedValue.join(',')});
        } else {
            this.confirm.emit({[this.key]: this.radioValue});
        }
        this.checkedValue.length > 0 || !!this.radioValue ? this.filterBtnStatus = true : this.filterBtnStatus = false;
        this.cloneData = this.data;
    }

    /** 获取多选框选中值 */
    get checkedValue(): number[] | string[] {
        return this.cloneData.filter((v) => (v['checked'])).map((m => m['value']));
    }

    /** 清除选中 */
    clearSelectedItem(): void {
        if(this.multiple) {
            this.cloneData.forEach((item) => {
                item['checked'] = false;
            });
        } else {
            this.radioValue = null;
        }
    }

    /** 重置 */
    onreset(): void {
        this.isvisible = this.filterBtnStatus = false;
        this.clearSelectedItem();
        this.reset.emit([this.key]);
        this.cloneData = this.data;
        this.searchInput.nativeElement.value = '';
    }
}
