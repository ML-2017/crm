import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'fs-input-edit',
    templateUrl: './input-edit.component.html',
    styleUrls: ['./input-edit.component.less'],
    host: {
        '[class.input-edit]': 'true'
    }
})

export class InputEditComponent implements OnInit {
    /** 保存 */
    @Output() onsave: EventEmitter<any>  = new EventEmitter();
    /** 取消 */
    @Output() oncancel: EventEmitter<any>  = new EventEmitter();
    /** 值 */
    @Input() value: any;
    /** 是否货币 */
    @Input() isCurrency: boolean;
    /** 当前状态 */
    status: boolean;

    constructor() {}

    ngOnInit(): void {}

    /** 获取当前状态 */
    get getStatus(): boolean {
        return this.status;
    }

    /** 设置状态 */
    set setStatus(bool: boolean) {
        this.status = bool;
    }

    /** 编辑 */
    edit(): void {
        this.status = true;
    }

    /** 保存 */
    save(): void {
        this.onsave.emit(this.value);
    }

    /** 取消 */
    cancel(): void {
        this.status = false;
        this.oncancel.emit(this.value);
    }
}
