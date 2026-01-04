import { Component, Input, OnInit } from '@angular/core';
import { GoodsTooltipsInterface } from '../../../interface/component/tooltip.interface';

@Component({
    selector: 'fs-goods-tooltip',
    template: `
        <div class="tooltip-wrap" *ngIf="data">
            {{data?.name}}
            <i *ngIf="data?.name" nz-tooltip [nzTitle]="goodsTemplate" nz-icon nzType="exclamation-circle" theme="outline"></i>
            <ng-template #goodsTemplate>
            <ul class="user-toopltip">
                <li>
                    <span>ID：</span>
                    <span>{{data?.id}}</span>
                </li>
                <li>
                    <span>名称：</span>
                    <span>{{data?.name}}</span>
                </li>
                <li>
                    <span>规格：</span>
                    <span>{{data?.type}}</span>
                </li>
                <li>
                    <span>所属公司：</span>
                    <span>{{data?.sys_company?.name}}</span>
                </li>
            </ul>
            </ng-template>
        </div>
    `
})

export class GoodsTooltip implements OnInit {
    /** 数据 */
    @Input() data: GoodsTooltipsInterface;

    ngOnInit(): void {}
}
