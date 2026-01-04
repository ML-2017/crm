import { Component, OnInit, Input } from '@angular/core';
@Component({
    selector: 'fs-check-signet',
    templateUrl: './check-signet.component.html',
    styleUrls: ['./check-signet.component.less'],
    host: {
        '[class.check-signet]': 'true'
    }
})

export class CheckSignetComponent implements OnInit {
    /** 待审批 */
    img0: string = require('../../../../assets/images/check0.png');
    /** 审批中 */
    img1: string = require('../../../../assets/images/check1.png');
    /** 已审批 */
    img2: string = require('../../../../assets/images/check2.png');
    /** 大小 */
    @Input() size: 'sm' | 'md' | 'lg';
    /** 状态 0->待审批; 1->已审批; 2->审批中 */
    @Input() status: 0 | 1 | 2;
    constructor() {}

    ngOnInit(): void {}
}
