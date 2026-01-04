import { Inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import Echo from 'laravel-echo';
import { DA_SERVICE_TOKEN, TokenService } from '@delon/auth';
import { SettingsService } from '@delon/theme';

(<any>window).io = require('socket.io-client');

@Injectable()
export class SocketService {
  echo: any;

  constructor(
    private settingService: SettingsService,
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService) { }

  public init(): void {
    if (!environment.production) {
      console.log(
        `%c SOCKET: 初始化 `,
        `background:blue;color:#fff`,
      );
    }

    // 记得获取新的token后也要更新
    const token = this.tokenService.get().token;
    this.echo = new Echo({
      broadcaster: 'socket.io',
      host: window.location.hostname + ':6001',
      auth: {headers: {Authorization: 'Bearer ' + token}}
    });
  }


  public destroy(): void {
    if (!this.echo) return;
    const userId = this.settingService.user.id;
    this.echo.leave(`message.send`);
    this.echo.leave(`private.message.send.${userId}`);

    this.echo.disconnect();
  }
}
