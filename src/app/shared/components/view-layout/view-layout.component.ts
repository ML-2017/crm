import { Component, Input, OnInit, AfterViewChecked, OnDestroy } from '@angular/core';
import BScroll from 'better-scroll';

@Component({
    selector: 'fs-view-layout',
    templateUrl: './view-layout.component.html',
    styleUrls: ['./view-layout.component.less'],
    host: {
        '[class.view-layout-warp]': 'true',
    },
})

export class ViewLayoutComponent implements OnInit, AfterViewChecked, OnDestroy {
    /** 是否展开右栏 */
    @Input() isExpandRightCol: boolean = true;
    /** 滚动插件 */
    bscroll: BScroll[] = [];
    /** 需要滚动的元素 */
    ele: string[] = ['left', 'right'];
    constructor() {}

    ngOnInit(): void {
        this.ele.forEach((item) => {
            // 如果右栏隐藏时则跳过
            if(!this.isExpandRightCol && item === 'right') return;
            this.bscroll.push(
                new BScroll(`#${item}`, {
                    preventDefault: false,
                    autoBlur: false,
                    mouseWheel: {
                        speed: 10,
                        invert: false,
                    },
                    scrollbar: {
                        fade: true,
                        interactive: true,
                    }
                })
            );
        });
    }

    /** 收缩展开右侧栏回调 */
    expandRight(): void {
        this.isExpandRightCol = !this.isExpandRightCol;
    }

    ngAfterViewChecked(): void {}

    ngOnDestroy(): void {
        this.bscroll.forEach((bs) => {
            bs.destroy();
        });
    }
}
