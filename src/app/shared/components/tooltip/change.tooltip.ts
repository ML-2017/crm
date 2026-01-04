import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'fs-change-tooltip',
    template: `
        <div *ngIf="!visible">{{value}}</div>
        <div *ngIf="visible">
            <span *ngIf="old!==undefined; else elseBlock" class="i point" nz-tooltip [nzTitle]="this.old == null || this.old == ' '?'空':old">{{value}}</span>
            <ng-template #elseBlock>{{value}}</ng-template>
        </div>
    `,
    styles: [`
        .i {
            background: #ceffad;
            padding: 0px 2px;
            border-radius: 2px;
        }
    `]
})

export class ChangeTooltip implements OnInit {
    /** 当前数据 */
    @Input() value: string;
    /** 原数据 */
    @Input() old: string;
    /** 是否显示原数据的数据 */
    @Input() visible: boolean = false;

    ngOnInit(): void {}
}