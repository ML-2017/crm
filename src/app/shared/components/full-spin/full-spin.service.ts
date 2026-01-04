import { ViewContainerRef, Injectable, Injector } from '@angular/core';
import { Overlay, OverlayConfig, OverlayRef } from '@angular/cdk/overlay';
import {ComponentPortal} from '@angular/cdk/portal';
import { FullSpinComponent } from './full-spin.component';

interface FullSpin {
    /** 自定义描述文案 */
    tip: string;
}

@Injectable()
export class FullSpinService {
    /** 弹层实例 */
    overlayRef: OverlayRef;

    constructor(
        public overlay: Overlay,
        public injector: Injector,
        public viewContainerRef: ViewContainerRef) {}

    /** 创建弹层 */
    createOpen(params?: FullSpin): void {
        const config = new OverlayConfig();
        // 弹层位置
        config.positionStrategy = this.overlay.position().global().centerHorizontally().centerVertically();
        // 弹层遮罩
        config.hasBackdrop = true;
        // 创建弹层
        this.overlayRef =  this.overlay.create(config);
        this.overlayRef.attach(new ComponentPortal(FullSpinComponent, this.viewContainerRef));
    }

    /** 关闭弹层 */
    close(): void {
        this.overlayRef.dispose();
    }
}
