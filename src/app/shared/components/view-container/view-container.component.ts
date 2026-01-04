import { Component, Input, Output, TemplateRef, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { listenKey } from '../../../utils/utils';
import { Subscription } from 'rxjs';

@Component({
    selector: 'fs-view-container',
    templateUrl: './view-container.component.html',
    styleUrls: ['./view-container.component.less'],
    host: {
        '[class.view-container-warp]': 'true',
        '[class.is-route]': 'isRoute',
        '[class.open]': 'isOpen',
    },
})

export class ViewContainerComponent implements OnInit, OnDestroy {
    @Input() title: TemplateRef<void>;
    @Input() extraContent: TemplateRef<void>;
    @Input() loading: boolean;
    @Input() styles: object = null;
    @Input() className: string = null;
    @Input() alert: TemplateRef<any>;
    @Input() showPage: boolean = true;
    @Output() closeAfter = new EventEmitter();
    @Output() refresh = new EventEmitter();
    @Output() prev = new EventEmitter();
    @Output() next = new EventEmitter();
    @Input() isRoute: boolean = true; // 是否路由形式打开
    $listenKey: Subscription;
    isOpen: boolean;
    time: NodeJS.Timer[] = [];
    tooltip: boolean;
    constructor() {}

    ngOnInit(): void {
        document.querySelector('body').className = 'overflow-hidden';
        this.$listenKey = listenKey(27).subscribe(() => {
            if (document.querySelector('.view-container-warp')) {
                if (!this.isRoute) {
                    this.closeAfter.emit('closeAfter');
                }
            }
        });
        this.time.push(setTimeout(() => {
            this.isOpen = true;
            this.tooltip = true;
        }, 1000));
        this.time.push(setTimeout(() => {
            this.tooltip = false;
        }, 3000));
    }

    ngOnDestroy(): void {
        document.querySelector('body').className = '';
        this.isOpen = false;
        this.$listenKey.unsubscribe();
        this.time.forEach((time) => {
            clearTimeout(time);
        });
    }

    /** 刷新 */
    refreshChange(): void {
        this.refresh.emit('refresh');
    }

    /** 上一页 */
    prevPage(): void {
        this.prev.emit('prev');
    }

    /** 下一页 */
    nextPage(): void {
        this.next.emit('next');
    }

    /** 关闭 */
    close(): void {
        this.closeAfter.emit('closeAfter');
    }
}
