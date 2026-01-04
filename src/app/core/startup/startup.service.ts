import { Injectable, Injector, Inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  MenuService,
  SettingsService,
  TitleService,
  _HttpClient,
} from '@delon/theme';
import { UserService } from '../../service/user.service';
import { DA_SERVICE_TOKEN, TokenService } from '@delon/auth';
import { ACLService } from '@delon/acl';
import { CacheService } from '@delon/cache';
import { first, isEmpty } from 'lodash';
import store from 'store';
import { DataSendService } from '../../service/data-send.service';

// icon
import { NzIconService } from 'ng-zorro-antd';
import { ICONS_AUTO } from '../../../assets/icons/style-icons-auto';
import { ICONS } from '../../../assets/icons/style-icons';
import { MENUS_ICONS } from '../../../assets/icons/menus-icons';
import { ResponseData } from '../../interface/basis.interface';
import { catchError } from 'rxjs/operators';
import { isRouteWhite } from '../../utils/utils';

/**
 * 用于应用启动时
 * 一般用来获取应用所需要的基础数据等
 */
@Injectable()
export class StartupService {
  constructor(
    private _menuService: MenuService,
    iconSrv: NzIconService,
    private _settingService: SettingsService,
    private _aclService: ACLService,
    private _titleService: TitleService,
    private _cacheService: CacheService,
    private _userService: UserService,
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService,
    // private socketService: SocketService,
    private _http: _HttpClient,
    private _dataSendService: DataSendService,
    private _injector: Injector,
  ) {
    iconSrv.addIcon(...ICONS_AUTO, ...ICONS, ...MENUS_ICONS);
    iconSrv.fetchFromIconfont({
      scriptUrl: 'https://at.alicdn.com/t/font_1285868_0ueqahhoep2.js',
    });
  }

  private viaHttp(resolve: any) {
    const tokenData = this.tokenService.get();
    if (!tokenData.token || isEmpty(tokenData.token)) {
      if (!isRouteWhite()) {
        this._injector.get(Router).navigateByUrl('/passport/login');
      }

      resolve({});
      return;
    }
    this._http
      .get('/auth/init')
      .pipe(
        catchError(appData => {
          resolve(null);
          return appData;
        }),
      )
      .subscribe(
        (res: any) => {
          if (res.code === 0) {
            const app: any = {
              name: '北极星CRM',
              description: '方盛制药-营销管理系统',
            };
            // this.socketService.init();
            // 获取当前角色
            const currentRole = store.get('currentRole');
            // 设置页面标题的后缀
            this._titleService.suffix = app.name;
            // 应用信息：包括站点名、描述、年份
            this._settingService.setApp(app);
            // 用户信息：包括姓名、头像、邮箱地址
            this._settingService.setUser(res.data.user);
            // 设置头像
            this._dataSendService.sendUserData(
              `${res.data.user.avatar_full_path}?=${Math.random()}`,
            );
            // 认款默认
            this._cacheService.set(
              'rk_default',
              res.data && res.data.rk_default,
            );
            // bi_yingxi_token
            this._cacheService.set(
              'bi_yingxi_token',
              res.data && res.data.bi_yingxi_token,
            );
            // 存储切换用户列表数据, 此数据只有用户退出才会清空
            if (
              res.data &&
              res.data.user &&
              !isEmpty(res.data.user.manager_list)
            ) {
              this._cacheService.set(
                'managers',
                res.data.user && res.data.user.manager_list,
              );
              this._cacheService.set(
                'manager_roles',
                res.data.user && res.data.user.roles,
              );
            }

            this.getPermissions(res.data.user && res.data.user.id, data => {
              // 设置角色权限
              this._aclService.set({
                role: currentRole
                  ? [currentRole.name]
                  : [first(res.data.user.roles).name],
                ability: data,
              });
              this._menuService.resume();
              resolve(null);
            });

            this.getCacheData(() => {
              this._menuService.add(this._cacheService.getNone('nav'));
            });
          }
        },
        () => { },
        () => {
          if (store.get('isSkipCockpit') && store.get('skipUrl')) {
            this._injector.get(Router).navigate([store.get('skipUrl')]);
          }
        },
      );
  }

  /** 初始化加载 */
  load(): Promise<any> {
    return new Promise(resolve => {
      this.viaHttp(resolve);
    });
  }

  /**
   *  设置缓存数据
   * @param {Function} 成功回调
   * @param {Function} 失败回调
   * @param {Function} 完成时回调
   */
  getCacheData(
    callback?: Function,
    errorFun?: Function,
    completeFun?: Function,
  ): void {
    this._http.get('/auth/data').subscribe(
      (res: ResponseData) => {
        this.setCacheData(res.data);
        if (typeof callback === 'function') {
          callback(res.data);
        }
      },
      error => {
        if (typeof errorFun === 'function') {
          callback(error);
        }
      },
      () => {
        if (typeof completeFun === 'function') {
          completeFun();
        }
      },
    );
  }

  /**
   * 获取权限点
   * @param {number} userId
   * @param {Function} callback
   */
  getPermissions(userId: number, callback?: (data: string[]) => void): void {
    this._userService.getUserPermissions(userId).subscribe(data => {
      if (typeof callback === 'function') {
        callback(data);
      }
    });
  }

  /**
   * 缓存数据
   * @param {object} data
   * @returns {void}
   */
  setCacheData(data): void {
    const attribute: string[] = Object.keys(data);
    // 设置缓存
    attribute.forEach(attr => {
      if (data[attr]) {
        this._cacheService.set(attr, data[attr]);
      }
    });
  }
}
