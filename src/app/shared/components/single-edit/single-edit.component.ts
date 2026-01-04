import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { fromEvent } from 'rxjs';
import { pluck, distinctUntilChanged } from 'rxjs/operators';
import { clone } from 'lodash';

@Component({
    selector: 'fs-single-edit',
    templateUrl: './single-edit.component.html',
    styleUrls: ['./single-edit.component.less'],
    host: {
        '[class.single-edit]': 'true'
    }
})

export class SingleEditComponent implements OnInit, AfterViewInit {
    /** 类型 */
    @Input() type: string = 'number';
    /** 控件类型 */
    @Input() mode: 'input'|'textarea' = 'input';
    /** 值 */
    @Input() value: any;
    /** 信息提示 */
    @Input() message: string;
    /** 值变更 */
    @Output() onchange: EventEmitter<any>  = new EventEmitter();
    /** 失去焦点 */
    @Output() blur: EventEmitter<any>  = new EventEmitter();
    /** 是否可编辑 */
    @Input() isEdit: boolean = true;
    /** 是否可以查看 */
    @Input() isView: boolean = true;
    /** 角色权限点配置 */
    @Input() editAcl: number | number[] | string | string[];
    /** 是否货币格式 */
    @Input() isCurrency: boolean;
    /** 超出长度省略 */
    @Input() ellipsLength: number = 22;
    /** 颜色 */
    @Input() className: string;
    /** 原始值 */
    oldValue: any;
    /** 状态 */
    isEditState: boolean;
    /** 请求中 */
    loading: boolean;
    @ViewChild('singleInput', { static: false }) input: ElementRef;

    constructor() {}

    ngOnInit(): void {
        this.oldValue = clone(this.value);
    }

    ngAfterViewInit(): void {
        setTimeout(() => {
            fromEvent(this.input.nativeElement, 'change').pipe(
            pluck('target', 'value'),
            distinctUntilChanged()).subscribe((value: string) => {
                this.loading = true;
                if (this.type === 'number') {
                    this.onchange.emit(parseFloat(value));
                } else {
                    this.onchange.emit(value);
                }
            });
        }, 1);
    }

    /** 恢复原始值 */
    recoverValue(): void {
        this.loading = false;
        this.value = this.oldValue;
        this.isEditState = true;
        setTimeout(() => {
            this.input.nativeElement.focus();
        }, 10);
    }

    /** 保存成功 */
    saveSuccess(): void {
        this.loading = false;
    }

    /** 编辑 */
    edit(): void {
        this.isEditState = true;
        setTimeout(() => {
            this.input.nativeElement.focus();
        }, 10);
    }

    /** 失去焦点时回调 */
    onblur(): void {
        this.isEditState = false;
        if (this.type === 'number') {
            this.blur.emit(parseFloat(this.value));
        } else {
            this.blur.emit(this.value);
        }
    }

    /** 取消 */
    cancel(): void {}
}
