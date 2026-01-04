import { environment } from '@env/environment';
import {
  DA_SERVICE_TOKEN,
  DelonAuthConfig,
  JWTTokenModel,
  BaseInterceptor,
} from '@delon/auth';
import { Injectable } from '@angular/core';
import { HttpRequest } from '@angular/common/http';
import store from 'store';
import { isRouteWhite } from '../../utils/utils';

@Injectable()
export class JWTInterceptor extends BaseInterceptor {
  isAuth(options: DelonAuthConfig): boolean {
    try {
      this.model = this.injector
        .get(DA_SERVICE_TOKEN)
        .get<JWTTokenModel>(JWTTokenModel);
      if (!environment.production) {
        // 测试、开发环境下打印日志
        console.log(
          `%c JWT_START: JWT验证开始 `,
          `background:green;color:#fff`,
        );
      }
      if (this.model.token && window['bjxWinAppMax']) {
        window['bjxWinAppMax']();
      }
      if (isRouteWhite()) {
        return true;
      } else {
        return this.model && !!this.model.token;
      }
    } catch (event) {
      if (!environment.production) {
        // 测试、开发环境下打印日志
        console.log(`%c JWT_ERROR: JWT验证失败 `, `background:red;color:#fff`);
      }
      return false;
    }
  }

  setReq(req: HttpRequest<any>, options: DelonAuthConfig): HttpRequest<any> {
    const currentRole: any = store.get('currentRole');
    let headers = {
      Authorization: `Bearer ${this.model.token}`,
    };
    // 桌面应用MAC地址
    if (window['bjxCrmMacAddress']) {
      headers['Mac'] = window['bjxCrmMacAddress'];
      headers['Ip'] = window['bjxAppsClientIp'];
    }
    if (currentRole) {
      headers['Current-Role'] = currentRole.id;
    }
    return req.clone({
      setHeaders: headers,
    });
  }
}
