import { Component, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SettingsService } from '@delon/theme';
import { DA_SERVICE_TOKEN, ITokenService } from '@delon/auth';
import { UserService } from '../../../../service/user.service';
import { DataSendService } from '../../../../service/data-send.service';
import store from 'store';

@Component({
  selector: 'header-user',
  template: `
  <div class="alain-default__nav-item d-flex align-items-center px-sm" nz-dropdown [nzDropdownMenu]="user" [nzTrigger]="'click'" nzPlacement="bottomRight">
    <nz-avatar nzIcon="user" [nzSrc]="dataSendService.userData" nzSize="small" class="mr-sm"></nz-avatar>
    {{settingsService.user.name}}
  </div>
  <nz-dropdown-menu #user="nzDropdownMenu">
    <div nz-menu class="width-sm">
      <div acl [acl-ability]="'user.index'" nz-menu-item (click)="logoutAll()"><i nz-icon nzType="usergroup-delete" theme="outline"></i>下线所有用户</div>
      <li acl [acl-ability]="'user.index'" nz-menu-divider></li>
      <div nz-menu-item (click)="goIndividual()"><i nz-icon nzType="user" nzTheme="outline"></i>个人中心</div>
      <li nz-menu-divider></li>
      <div nz-menu-item (click)="logout()"><i nz-icon nzType="logout" theme="outline"></i>退出登录</div>
    </div>
  </nz-dropdown-menu>
  `,
})
export class HeaderUserComponent implements OnInit {
  constructor(
    public settingsService: SettingsService,
    private _userService: UserService,
    public dataSendService: DataSendService,
    private router: Router,
    @Inject(DA_SERVICE_TOKEN) private tokenService: ITokenService,
  ) { }

  /**
   * 跳转个人中心
   */
  goIndividual(): void {
    this.router.navigateByUrl('/account/individual-center');
  }

  ngOnInit(): void { }

  /**
   * 下线所有在线用户
   */
  logoutAll(): void {
    this._userService.logoutAll().subscribe();
  }

  logout() {
    this._userService.logout()
      .subscribe((res) => {
        if (res.code === 0) {
          // 桌面应用代码
          if (window['bjxWinSetSize']) {
            window['bjxWinSetSize'](window['screen'].width, window['screen'].height);
          }
          this.tokenService.clear();
          store.each((value, key) => {
            switch (key) {
              case 'user':
                store.remove(key);
                break;
              case 'permission':
                store.remove(key);
                break;
              case 'currentRole':
                store.remove(key);
                break;
              case 'app':
                store.remove(key);
                break;
              case 'layout':
                store.remove(key);
                break;
              case 'currentChangeUser':
                store.remove(key);
                break;
              case 'managers':
                store.remove(key);
                break;
              case 'clerkUser':
                store.remove(key);
                break;
              case 'manager_roles':
                store.remove(key);
                break;
              case 'sys_company':
                store.remove(key);
                break;
              case 'rk_default':
                store.remove(key);
                break;
              case 'bi_yingxi_token':
                store.remove(key);
                break;
              default:
                break;
            }
          });
          this.router.navigateByUrl(this.tokenService.login_url);
          // 销毁AI
          (window as any).ai.destroy()
        }
      });
  }
}
