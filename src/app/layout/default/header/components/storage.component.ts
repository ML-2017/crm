import { Component, HostListener, Injector } from '@angular/core';
import { NzNotificationService } from 'ng-zorro-antd';
import { StartupService } from '../../../../core/startup/startup.service';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';

@Component({
  selector: 'header-storage',
  template: `
  <i nz-icon nzType="tool" nzTheme="outline"></i>
  更新本地缓存
  `,
  providers: [FullSpinService],
})
export class HeaderStorageComponent {
  

  constructor(
      private _injector: Injector,
      private _notification: NzNotificationService,
      public fullSpinService: FullSpinService,
  ) {
  }

  @HostListener('click')
  _click() {
    this.fullSpinService.createOpen();
    this._injector.get(StartupService).getCacheData(() => {
      this._notification.create('success', '操作成功', '本地缓存更新成功');
    }, () => {
      this.fullSpinService.close();
    }, () => {
      this.fullSpinService.close();
    });
  }
}
