import { Component, OnInit, OnDestroy, Renderer2, ElementRef, Inject, Injector } from '@angular/core';
import { Router, NavigationEnd, RouteConfigLoadStart, NavigationError, NavigationCancel } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { ACLService } from '@delon/acl';
import { updateHostClass } from '@delon/util';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { ScrollService, MenuService, SettingsService, Menu } from '@delon/theme';
import { ReuseTabService } from '@delon/abc';
import { environment } from '../../../environments/environment';
import { CacheService } from '@delon/cache';
import { DomSanitizer } from '@angular/platform-browser';
import { DataSendService } from '../../service/data-send.service';
@Component({
  selector: 'layout-default',
  templateUrl: './default.component.html',
  preserveWhitespaces: false,
  host: {
    '[class.alain-default]': 'true',
  },
  styles: [
    `
    .env {position: fixed; min-width:520px; height: 34px; line-height:34px; pointer-events: none; background: rgba(0,0,0,0.8); top: -4px; right: calc(50% - 260px); color: #fff; font-size: 18px; z-index: 999999; text-align: center; border-radius: 6px;}
    iframe {width: 100%;height: 80vh;border: none;}
    `
  ],
})
export class LayoutDefaultComponent implements OnInit, OnDestroy {
  env: any = environment;
  isFetching = false;
  menus: Menu[] = [];
  bi_yingxi_token: string = '';
  currentUrl: string = '';
  private notify$: Subscription;

  constructor(
    router: Router,
    scroll: ScrollService,
    _message: NzMessageService,
    private _reuseTabService: ReuseTabService,
    public menuSrv: MenuService,
    public settings: SettingsService,
    private el: ElementRef,
    private renderer: Renderer2,
    private baseInjector: Injector,
    private _aclService: ACLService,
    private _sanitizer: DomSanitizer,
    private dataSend: DataSendService,
    @Inject(DOCUMENT) private doc: any,
  ) {
    // scroll to top in change page
    router.events.subscribe(evt => {
      this.bi_yingxi_token = this.baseInjector.get(CacheService).getNone('bi_yingxi_token')
      if (!this.isFetching && evt instanceof RouteConfigLoadStart) {
        this.isFetching = true;
      }
      if (evt instanceof NavigationError || evt instanceof NavigationCancel) {
        this.isFetching = false;
        if (evt instanceof NavigationError) {
          _message.error(`无法加载${evt.url}路由`, { nzDuration: 1000 * 3 });
        }
        return;
      }
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      setTimeout(() => {
        scroll.scrollToTop();
        this.isFetching = false;
      }, 100);
      this.currentUrl = evt.url;
    });
  }

  private setClass() {
    const { el, renderer, settings } = this;
    const layout = settings.layout;
    updateHostClass(
      el.nativeElement,
      renderer,
      {
        ['alain-default']: true,
        [`alain-default__fixed`]: layout.fixed,
        [`alain-default__boxed`]: layout.boxed,
        [`alain-default__collapsed`]: layout.collapsed,
      },
      true,
    );

    this.doc.body.classList[layout.colorWeak ? 'add' : 'remove']('color-weak');
  }

  ngOnInit() {
    this.notify$ = this.settings.notify.subscribe(() => this.setClass());
    this.setClass();
    this._reuseTabService.change.subscribe((list) => {
      setTimeout(() => {
        if (document.querySelector('.view-container-warp')) {
          document.querySelector('body').className = 'overflow-hidden';
        } else {
          document.querySelector('body').className = '';
        }
      }, 100);
    });

    this.dataSend.listen.subscribe(event => {
      if (event.event === 'yingxiReq') {
        if (this._aclService.canAbility('bi.index') && this.currentUrl === '/sales-analysis') {
          this.menuSrv.change.subscribe(menus => {
            if (menus.length > 0) {
              this.menus = this.menuSrv
                .getPathByUrl('/external-link')[0]
                .children.filter(v => {
                  return this._aclService.canAbility(v.acl);
                })
                .map(m => {
                  m.url = this._sanitizer.bypassSecurityTrustResourceUrl(
                    m.externalLink,
                  );
                  return m;
                });
            }
            if (this.menus.length > 0) {
              this.menus.forEach(ele => {
                ele.url.changingThisBreaksApplicationSecurity = this.addTokenToUrls(ele.url.changingThisBreaksApplicationSecurity)
              });
            }
          });
        }
      }
    });

  }

  addTokenToUrls(url) {
    if (url.includes('?')) {
      const index = url.indexOf('?') + 1;
      return `${url.slice(0, index)}token=${this.bi_yingxi_token}&${url.slice(index)}`;
    } else {
      return `${url}?token=${this.bi_yingxi_token}`;
    }
  }

  ngOnDestroy() {
    this.notify$.unsubscribe();
  }
}
