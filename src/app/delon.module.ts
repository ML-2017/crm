/**
 * 进一步对基础模块的导入提炼
 * 有关模块注册指导原则请参考：https://github.com/cipchk/ng-alain/issues/180
 */
import { NgModule, Optional, SkipSelf, ModuleWithProviders } from '@angular/core';
import { RouteReuseStrategy } from '@angular/router';
import { throwIfAlreadyLoaded } from '@core/module-import-guard';
import { DelonACLModule } from '@delon/acl';

import { NgZorroAntdModule, NZ_MESSAGE_CONFIG, NzConfigService } from 'ng-zorro-antd';
import { AlainThemeModule } from '@delon/theme';
import { ReuseTabService, ReuseTabStrategy } from '@delon/abc';
// mock
import { DelonMockModule } from '@delon/mock';
import * as MOCKDATA from '../../_mock';
import { environment } from '@env/environment';

const MOCKMODULE = [
  // !environment.production ? [DelonMockModule.forRoot({ data: MOCKDATA })] : []
  [DelonMockModule.forRoot({ data: MOCKDATA })]
];
// const MOCKMODULE = !environment.production ? [DelonMockModule.forRoot({ data: MOCKDATA })] : [];

// region: global config functions

import { AlainThemeConfig } from '@delon/theme';
export function fnAlainThemeConfig(): AlainThemeConfig {
  return Object.assign(new AlainThemeConfig(), <AlainThemeConfig>{
    http: {
      nullValueHandling: 'ignore',
    },
  });
}

import { DelonFormConfig } from '@delon/form';
export function fnDelonFormConfig(): DelonFormConfig {
  return Object.assign(new DelonFormConfig(), {
    firstVisual: true,
    liveValidate: true,
    uiDateStringFormat: 'YYYY-MM-DD',
  });
}

const REUSETAB_PROVIDES = [
  {
    // TIPS：若不需要路由复用需要移除以下代码及模板`<reuse-tab></reuse-tab>`
    provide: RouteReuseStrategy,
    useClass: ReuseTabStrategy,
    deps: [ReuseTabService],
  },
];

const FORM_PROVIDES = [
  { provide: DelonFormConfig, useFactory: fnDelonFormConfig },
];

/** 全局提示配置 */
const MESSAGE_CONFIG_PROVIDES = [
  {
    provide: NZ_MESSAGE_CONFIG,
    useValue: {
      nzDuration: 3000,
      nzMaxStack: 2,
      nzPauseOnHover: true,
      nzAnimate: true,
    }
  }
];

import { PageHeaderConfig } from '@delon/abc';
export function fnPageHeaderConfig(): PageHeaderConfig {
  return {
    ...new PageHeaderConfig(),
    ...{ homeI18n: '首页' } as PageHeaderConfig
  };
}

import { LodopConfig } from '@delon/abc';
export function fnPageLodopConfig(): LodopConfig {
  return {
    ...new LodopConfig(),
    ...{ url: `http://127.0.0.1:18000/CLodopfuncs.js?random=${Math.random()}`, license: '9E97260B904D46B797350BE025A9C2615AE' } as LodopConfig
  };
}

import { DelonAuthConfig } from '@delon/auth';
export function fnDelonAuthConfig(): DelonAuthConfig {
  return {
    ...new DelonAuthConfig(),
    ...({
      login_url: '/passport/login',
      token_invalid_redirect: true,
      token_exp_offset: 36000,
      ignores: [/\/login/, /\/user\/managers/, /assets\//, /passport\//, /\/boards\/visit-market/],
    } as DelonAuthConfig),
  };
}

import { STConfig } from '@delon/abc';
export function fnSTConfig(): STConfig {
  return {
    ...new STConfig(),
    ...{
      modal: { size: 'lg' },
      singleSort: { key: '_sort' },
    } as STConfig
  };
}

const GLOBAL_CONFIG_PROVIDES = [
  // TIPS：@delon/abc 有大量的全局配置信息，例如设置所有 `st` 的页码默认为 `20` 行
  // TIPS：@delon/abc 有大量的全局配置信息，例如设置所有 `simple-table` 的页码默认为 `20` 行
  // { provide: SimpleTableConfig, useFactory: simpleTableConfig }
  { provide: LodopConfig, useFactory: fnPageLodopConfig },
  { provide: STConfig, useFactory: fnSTConfig },
  { provide: PageHeaderConfig, useFactory: fnPageHeaderConfig },
  { provide: DelonAuthConfig, useFactory: fnDelonAuthConfig },
];

// endregion

@NgModule({
  imports: [
    NgZorroAntdModule,
    DelonACLModule.forRoot(),
    AlainThemeModule.forRoot(),
    // mock
    ...MOCKMODULE,
  ],
})
export class DelonModule {
  constructor(
    @Optional()
    @SkipSelf()
    parentModule: DelonModule,
  ) {
    throwIfAlreadyLoaded(parentModule, 'DelonModule');
  }

  static forRoot(): ModuleWithProviders {
    return {
      ngModule: DelonModule,
      providers: [
        // ...MESSAGE_CONFIG_PROVIDES,
        NzConfigService,
        ...REUSETAB_PROVIDES,
        ...GLOBAL_CONFIG_PROVIDES,
        ...FORM_PROVIDES,
      ],
    };
  }
}
