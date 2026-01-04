import { Inject, Injectable, Injector } from '@angular/core';
import { Router } from '@angular/router';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpErrorResponse,
  HttpSentEvent,
  HttpHeaderResponse,
  HttpProgressEvent,
  HttpResponse,
  HttpUserEvent,
} from '@angular/common/http';
import { isEmpty, includes, join } from 'lodash';
import { Observable, of, throwError, TimeoutError } from 'rxjs';
import { mergeMap, catchError } from 'rxjs/operators';
import { NzMessageService } from 'ng-zorro-antd';
import { _HttpClient } from '@delon/theme';
import { environment } from '@env/environment';
import { DA_SERVICE_TOKEN, TokenService } from '@delon/auth';
import { ErrorService } from '../../service/error.service';
import store from 'store';
import { intercpeptorUrl, globalCacheUrl } from './interceptor-url.config';
// import { SocketService } from '@core/socket/socket.service';
import { StartupService } from '../startup/startup.service';

/**
 * 默认HTTP拦截器，其注册细节见 `app.module.ts`
 */
@Injectable()
export class DefaultInterceptor implements HttpInterceptor {
  /** 超时时间毫秒 */
  // DEFAULTTIMEOUT = 8000;
  /** 最大重试次数 */
  // MAXRETRYCOUNT = 3;
  constructor(
    private injector: Injector,
    private _errorService: ErrorService,
    // private socketService : SocketService
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService,
  ) {}

  get msg(): NzMessageService {
    return this.injector.get(NzMessageService);
  }

  private goTo(url: string): void {
    store.clearAll();
    this.tokenService.clear();
    this.injector.get(Router).navigateByUrl(url);
  }

  private messageError(
    event: HttpResponse<any> | HttpErrorResponse,
    msg: string,
    callback?: Function,
  ): Observable<never> {
    if (event instanceof HttpErrorResponse) {
      this.msg.error(msg);
      if (typeof callback === 'function') {
        callback();
      }
      return throwError(event);
    }
  }

  /**
   * 指定路由更新全局缓存
   * @param {string[]} debarRoutes 手动配置的排除路由
   * @param {string} currentUrl 当前请求的路由
   */
  updateCache(debarRoutes, currentUrl): void {
    const url = debarRoutes.filter(v => currentUrl.indexOf(v) !== -1);
    if (!isEmpty(url)) {
      this.injector.get(StartupService).getCacheData();
    }
  }

  private handleData(
    event: HttpResponse<any> | HttpErrorResponse,
    req?: HttpRequest<any>,
  ): Observable<any> {
    // 可能会因为 `throw` 导出无法执行 `_HttpClient` 的 `end()` 操作
    if (event.status > 0) {
      this.injector.get(_HttpClient).end();
    }
    // 业务处理：一些通用操作
    switch (event.status) {
      case 200:
        if (event instanceof HttpResponse) {
          const body: any = event.body;
          if (body) {
            if (req.method === 'POST' && body.code === 0) {
              if (isEmpty(body.data.errors)) {
                this.updateCache(globalCacheUrl, req.url);
                // 过滤指定URL提示信息
                if (!includes(intercpeptorUrl, req.url)) {
                  this.msg.success(body.msg);
                }
              } else {
                this.msg.error(join(body.data.errors, ','));
              }
            }
            if (body.code === 10001 && body.msg !== '') {
              this.msg.error(body.msg);
              this.goTo('/passport/login');
            } else if (body.code === 10002) {
              this._errorService.validateSplitError(body.data);
            } else if (body.code === 1 && body.msg !== '') {
              this.msg.error(body.msg);
              // 当前用户无角色强制退出
              if (
                (Array.isArray(store.get('user').roles) &&
                  store.get('user').roles.length < 1) ||
                event.url.indexOf('/auth/logout') != -1
              ) {
                this.goTo('/passport/login');
              }
            }
          }
        }
        break;
      case 400:
        if (event instanceof HttpErrorResponse) {
          this.msg.error(event.message);
        }
        break;
      case 401:
        this.messageError(event, '用户没有权限(令牌、用户名、密码错误)', () => {
          this.goTo('/passport/login');
        });
        break;
      case 429:
        this.messageError(event, '操作太过频繁, 请稍后再试...');
        break;
      case 403:
        this.messageError(event, '用户得到授权，但是访问是被禁止');
        break;
      case 404:
        this.messageError(event, '你访问的资源不存在');
        break;
      case 500:
        this.messageError(event, '服务器发生错误，请联系管理员');
        break;
      default:
        if (event instanceof HttpErrorResponse) {
          this.messageError(event, '服务器暂无响应, 请稍后再试...');
          return throwError(event);
        }
        break;
    }
    return of(event);
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<
    | HttpSentEvent
    | HttpHeaderResponse
    | HttpProgressEvent
    | HttpResponse<any>
    | HttpUserEvent<any>
  > {
    // 统一加上服务端前缀
    let url = req.url;
    if (
      !url.startsWith('https://') &&
      !url.startsWith('http://') &&
      url.indexOf('/assets/') !== 0
    ) {
      // 判断是不是客户端桌面应用
      if (window && window['bjxAppsClient']) {
        url = '/api' + url;
      } else {
        url = environment.SERVER_URL + url;
      }
    }

    const newReq = req.clone({
      url: url,
    });
    return next.handle(newReq).pipe(
      // 超时设置
      // timeout(this.DEFAULTTIMEOUT),
      // 超时处理
      // retryWhen(err$ => {
      //   return err$.pipe(
      //       scan((errCount, err: TimeoutError) => {
      //         if (errCount >= this.MAXRETRYCOUNT) {
      //           throw err
      //         }
      //         return errCount + 1
      //       }, 0),
      //       delay(3000),
      //       tap(errCount => {
      //         // 副作用
      //         if(errCount == 1) {
      //           // 第一次重试时显示友好信息
      //           this.msg.info('请求数据超时,正在重新请求中...', {nzDuration: 100000});
      //         } else if(errCount === this.MAXRETRYCOUNT) {
      //           this.msg.remove();
      //         }
      //       })
      //   )
      // }),
      mergeMap((event: any) => {
        // 允许统一对请求错误处理，这是因为一个请求若是业务上错误的情况下其HTTP请求的状态是200的情况下需要
        if (event instanceof HttpResponse && event.status === 200)
          return this.handleData(event, req);
        // 若一切都正常，则后续操作
        return of(event);
      }),
      catchError((err: HttpErrorResponse) => {
        if (err instanceof TimeoutError) {
          this.msg.error('网络超时请重试');
        }
        return this.handleData(err);
      }),
    );
  }
}
