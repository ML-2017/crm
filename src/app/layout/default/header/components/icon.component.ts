import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'header-icon',
  template: `
  <div class="alain-default__nav-item" nz-dropdown [nzDropdownMenu]="icon" [nzTrigger]="'click'" nzPlacement="bottomRight" (nzVisibleChange)="change()">
    <i nz-icon nzType="appstore" theme="outline"></i>
  </div>
  <nz-dropdown-menu #icon="nzDropdownMenu">
    <div nz-menu class="wd-xl animated jello">
      <nz-spin [nzSpinning]="loading" [nzTip]="'正在读取数据...'">
        <div nz-row [nzType]="'flex'" [nzJustify]="'center'" [nzAlign]="'middle'" [nzGutter]="32" class="app-icons">
          <div nz-col [nzSpan]="countColWidth()" *ngFor="let item of listIcon" nz-tooltip [nzTitle]="item.tip">
            <a [href]="item.link" [target]="item.target">
              <img [_src]="item.src" size="46">
            </a>
            <small class="text">{{item.text}}</small>
          </div>
        </div>
      </nz-spin>
    </div>
  </nz-dropdown-menu>
  `,
  styles: [`
  .text { white-space: nowrap; }
  `]
})
export class HeaderIconComponent {
  loading: boolean = true;

  constructor(private _router: Router) {}

  listIcon: any[] = [
    { src: './assets/images/icon/fs.png', target: '_blank', link: 'http://www.fangsheng.com.cn/', text: '方盛官网', tip: '方盛官网地址' },
    { src: './assets/images/icon/oa.png', target: '_blank', link: 'http://10.60.1.229:8083/wui/index.html#/?logintype=1&_key=d0vniq', text: 'OA办公', tip: '新版OA地址' },
  ];

  countColWidth(): number {
    return this.listIcon.length < 4 ? 24 / this.listIcon.length : 6;
  }

  change() {
    setTimeout(() => (this.loading = false), 500);
  }
}
