import { Component, Input, OnInit } from '@angular/core';
import { HospitalTooltipInterface } from '../../../interface/component/tooltip.interface';

@Component({
    selector: 'fs-hospital-tooltip',
    template: `
        <div class="tooltip-wrap" *ngIf="data">
            {{data?.name}}
            <i *ngIf="data?.name" nz-tooltip [nzTitle]="drugstoreTemplate" nz-icon nzType="exclamation-circle" theme="outline"></i>
            <ng-template #drugstoreTemplate>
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
                    <span>地区：</span>
                    <span>
                        {{data?.province_name}}
                        <span *ngIf="item?.drugstore?.province_name">/</span>
                        {{data?.city_name}}
                        <span *ngIf="item?.drugstore?.city_name">/</span>
                        {{data?.district_name}}
                    </span>
                    </li>
                </ul>
            </ng-template>
        </div>
    `
})

export class HospitalTooltip implements OnInit {
    /** 数据 */
    @Input() data: HospitalTooltipInterface;

    ngOnInit(): void {}
}
