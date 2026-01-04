import { Component, Input, OnInit } from '@angular/core';
import { CustomerTooltipInterface } from '../../../interface/component/tooltip.interface';

@Component({
    selector: 'fs-customer-tooltip',
    template: `
        <div class="tooltip-wrap" *ngIf="data">
            <span class="pr-xs gray-400" *ngIf="data?.id">{{data?.id}}</span>
            {{data?.name}}
            <i *ngIf="data?.name" nz-tooltip [nzTitle]="customerTemplate" nz-icon nzType="exclamation-circle" theme="outline"></i>
            <ng-template #customerTemplate>
            <ul class="user-toopltip">
                <li>
                <span>ID：</span>
                <span>{{data?.id}}</span>
                </li>
                <li>
                <span>姓名：</span>
                <span>{{data?.name}}</span>
                </li>
                <li *ngIf="data?.uf_code">
                <span>ERP编码：</span>
                <span>{{data?.uf_code}}</span>
                </li>
                <li *ngIf="data?.uf_name">
                <span>ERP名称：</span>
                <span>{{data?.uf_name}}</span>
                </li>
                <li>
                <span>省份：</span>
                <span>{{data?.province_name}}</span>
                </li>
                <li>
                <span>城市：</span>
                <span>{{data?.city_name}}</span>
                </li>
            </ul>
            </ng-template>
        </div>
    `
})

export class CustomerTooltip implements OnInit {
    /** 数据 */
    @Input() data: CustomerTooltipInterface;

    ngOnInit(): void {}
}
