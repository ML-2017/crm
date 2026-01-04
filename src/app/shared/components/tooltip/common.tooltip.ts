import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { deepGet } from '../../../utils/utils-function';
import { TipColumns } from '../../../interface/component/tooltip.interface';

@Component({
    selector: 'fs-tooltip',
    template: `
        <div class="tooltip-wrap" *ngIf="data">
            <span class="pr-xs" *ngFor="let val of values; index as i; first as isFirst">
                {{deepGet(data, val)}}
                <i *ngIf="deepGet(data, val) && isFirst" class="pl-xs" nz-tooltip [nzTitle]="customerTemplate" nz-icon nzType="exclamation-circle" theme="outline"></i>
            </span>
            <ng-template #customerTemplate>
            <ul class="user-toopltip">
                <li *ngFor="let col of columns">
                    <span>{{col.title}}：</span>
                    <span>{{deepGet(data, col.index)}}</span>
                </li>
            </ul>
            </ng-template>
        </div>
    `
})

export class Tooltip implements OnInit, OnChanges {
    /** 显示值 */
    @Input() values: string | string[];
    /** 列栏目配置 */
    @Input() columns: TipColumns[] = [];
    /** 源数据 */
    @Input() data: any = {};
    /** 辅助函数 */
    deepGet: Function = deepGet;

    ngOnChanges(changes: SimpleChanges): void {
        if ('values' in changes) {
            if (Array.isArray(changes.values.currentValue)) {
                this.values = changes.values.currentValue;
            } else {
                this.values = changes.values.currentValue.split(',');
            }
        }
    }

    ngOnInit(): void {}
}
