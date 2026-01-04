import { Component, Input, OnInit, Output, EventEmitter, AfterViewInit, OnDestroy } from '@angular/core';
import Viewer from 'viewerjs';
import { ImagesInterface } from '../../../interface/component/viewer.interface';

@Component({
    selector: 'fs-viewer',
    templateUrl: './viewer.component.html',
    styleUrls: ['./viewer.component.less'],
    host: {
        '[class.viewer-wrapper]': 'true',
    }
})

export class ViewerComponent implements OnInit, AfterViewInit, OnDestroy {
    /** 图片列表 */
    @Input() images: ImagesInterface[];
    /** 初始化第几张 */
    @Input() initIndex: number = 0;
    /** 当隐藏时 */
    @Output() hide = new EventEmitter<{}>();
    /** 当显示时 */
    @Output() show = new EventEmitter<{}>();
    // 实例
    instance: Viewer;

    constructor() {}

    ngOnInit(): void {}

    ngAfterViewInit(): void {
        this.instance = new Viewer(document.getElementById('images'), {
            initialViewIndex: this.initIndex,
            hide: () => {
                this.hide.emit(this.instance);
            },
            show: () => {
                this.show.emit(this.instance);
            }
        }).show();
    }

    ngOnDestroy(): void {
        this.instance.destroy();
    }
}
