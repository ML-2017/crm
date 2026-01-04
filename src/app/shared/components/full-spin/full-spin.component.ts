import { Component, OnInit, Input, Inject, ViewChild, TemplateRef } from '@angular/core';

@Component({
    selector: 'fs-full-spin',
    templateUrl: './full-spin.component.html',
    styleUrls: ['./full-spin.component.less'],
})

export class FullSpinComponent implements OnInit {
    /** spin组件大小 */
    @Input() size: 'large' | 'small' | 'default'  = 'large';
    /** 自定义描述文案 */
    @Input() tip: string = '正在处理请稍后...';

    @ViewChild('fullSpin', {static: true}) fullSpin: TemplateRef<any>;

    constructor() {}

    ngOnInit(): void {}
}
