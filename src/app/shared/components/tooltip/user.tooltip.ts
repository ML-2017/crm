import { Component, Input, OnInit } from '@angular/core';
import { UserTooltips } from '../../../interface/component/tooltip.interface';

@Component({
    selector: 'fs-user-tooltip',
    template: `
        <div class="tooltip-wrap" *ngIf="data">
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
                <span>部门：</span>
                <span>{{data?.dept_name}}</span>
                </li>
                <li>
                <span>职位：</span>
                <span>{{data?.position}}</span>
                </li>
            </ul>
            </ng-template>
        </div>
    `
})

export class UserTooltip implements OnInit {
    /** 数据 */
    @Input() data: UserTooltips;

    ngOnInit(): void {}
}