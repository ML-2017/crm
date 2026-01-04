import { Component, OnInit, Input, Output, EventEmitter, forwardRef, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR  } from '@angular/forms';
import { isEmpty } from 'lodash';
interface IncreaseInput {
    /** 值 */
    value: string;
}
@Component({
    selector: 'fs-increase-input',
    templateUrl: './increase-input.component.html',
    styleUrls: ['./increase-input.component.less'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => IncreaseInputComponent),
        multi: true,
    }],
})

export class IncreaseInputComponent implements ControlValueAccessor, OnInit {
    /** 参数数据 */
    @Input() items: IncreaseInput[];
    /** 占位符 */
    @Input() placeholder: string = '请填写数据';
    /** 是否禁用 */
    @Input() disabled: boolean = false;
    /** 最大可增加数量, [0]为不限制 */
    @Input() maxNum: number = 0;
    /** 当数据变更时回调事件 */
    @Output() onChange: EventEmitter<string[]> = new EventEmitter<string[]>();
    onChangeFn: (array: string[]) => void = () => {};
    onTouchFn: () => void = () => {};

    constructor(private cdr: ChangeDetectorRef) {}

    ngOnInit(): void {
        if (isEmpty(this.items)) {
            this.items = [{value: ''}];
        }
    }

    /** 增加 */
    add(): void {
        if (this.maxNum === 0) {
            this.items.push({value: ''});
            this.emit();
        } else if (this.maxNum > this.items.length) {
            this.items.push({value: ''});
            this.emit();
        }
    }

    /** 删减 */
    remove(index: number): void {
        this.items.splice(index, 1);
        this.emit();
    }

    /**
     * 当输入框值变化时
     * @param {IncreaseInput} item 当前输入框值
     * @param {number} index 当前输入框位置
     */
    onInput(item: IncreaseInput, index: number): void {
        setTimeout(() => {
            this.emit();
        }, 0);
    }

    /** 发送emit事件 */
    emit(): void {
        this.onChange.emit(this.transformString(this.items));
    }

    /**
     * 转换成字符串数组
     * @param {IncreaseInput} array
     * @returns {string[]}
     */
    transformString(array: IncreaseInput[]): string[] {
        return array.map(v => v.value).filter(v => v );
    }

    writeValue(value: string[] | null): void {
        this.cdr.markForCheck();
    }

    registerOnChange(fn: (array: string[]) => void): void {
        this.onChangeFn = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouchFn = fn;
    }
}
