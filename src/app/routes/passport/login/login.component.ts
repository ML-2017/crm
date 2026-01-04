import { Component, Inject, Optional, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NzModalService, NzMessageService } from 'ng-zorro-antd';
import { SocialService, TokenService, DA_SERVICE_TOKEN } from '@delon/auth';
import { ReuseTabService } from '@delon/abc';
import { StartupService } from '@core/startup/startup.service';
import { HttpClient } from '@angular/common/http';
import store from 'store';
import { first, isEmpty, clone } from 'lodash';
import { ResponseData } from '../../../interface/basis.interface';
import { FullSpinService } from '../../../shared/components/full-spin/full-spin.service';

@Component({
  selector: 'passport-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.less'],
  providers: [SocialService, FullSpinService],
})
export class UserLoginComponent implements OnInit {
  form: FormGroup;
  error: string = '';
  type: number = 0;
  loading: boolean = false;
  isSkipCockpit: boolean = false;

  constructor(
    fb: FormBuilder,
    private router: Router,
    public route: ActivatedRoute,
    public msg: NzMessageService,
    private modalSrv: NzModalService,
    private fullSpinService: FullSpinService,
    @Optional()
    @Inject(ReuseTabService)
    private reuseTabService: ReuseTabService,
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService,
    private startupSrv: StartupService,
    private httpClient: HttpClient) {
    this.form = fb.group({
      username: [store.get('username'), [Validators.required, Validators.minLength(1)]],
      password: [store.get('password'), Validators.required],
      remember: [store.get('remember')],
    });
    this.modalSrv.closeAll();
  }

  ngOnInit(): void {
    if (window['bjxCrmMacAddress']) {
      // 根据设备直接跳转到驾驶舱
      this.httpClient.get(`/auth/login_mac/${window['bjxCrmMacAddress']}`).subscribe((res: ResponseData) => {
        if (res.code === 0) {
          this.setLoginData(res, res.url, true);
        } else if(!isEmpty(store.get('user'))) {
          this.router.navigate(['/']);
        } else {
          this.isSkipCockpit = true;
        }
      }, () => {
        this.router.navigate(['/']);
      });
    } else {
      if(!isEmpty(store.get('user'))) {
        this.router.navigate(['/']);
      }
      this.isSkipCockpit = true;
    }
  }

  rememberLoginStatus(): void {
    if (this.remember.value) {
      store.set('username', this.username.value);
      store.set('password', this.password.value);
      store.set('remember', this.remember.value);
    } else {
      store.remove('username');
      store.remove('password');
      store.remove('remember', this.remember.value);
    }
  }

  get username() {
    return this.form.controls.username;
  }
  get password() {
    return this.form.controls.password;
  }

  get remember() {
    return this.form.controls.remember;
  }

  submit() {
    this.error = '';
    if (this.type === 0) {
      this.username.markAsDirty();
      this.username.updateValueAndValidity();
      this.password.markAsDirty();
      this.password.updateValueAndValidity();
      if (this.username.invalid || this.password.invalid) return;
    }

    this.loading = true;
    const params: any = {
      username: this.username.value,
      password: this.password.value,
    };
    if (window['bjxCrmMacAddress']) {
      params.mac = window['bjxCrmMacAddress'];
    }
    this.httpClient.post('/auth/login', params).subscribe(
      (res: ResponseData) => {
        this.setLoginData(res, '/');
      },
      () => {
        this.error = `账户或密码错误`;
        this.loading = false;
      },
      () => {
        this.loading = false;
      }
    );
  }

  /**
   * 存储登录数据
   * @param {ResponseData} res
   * @param {string} routePath
   * @param {boolean} isAppPort
   * @returns {viod}
   */
  setLoginData(res: ResponseData, routePath: string, isAppPort?: boolean): void {
    const user = res.data.user, roles = user && user.roles;
    if (isAppPort) {
      store.set('isSkipCockpit', true);
      store.set('skipUrl', res.url);
    }

    if (res.code === 0) {
      this.rememberLoginStatus();
      this.reuseTabService.clear();
      this.tokenService.set({
        token: res.data.token,
      });
      this.httpClient.post(
          '/auth/permissions',
          { 'user_id': user.id },
          { headers: {'Current-Role': String(first(roles).id)}
        }).subscribe((permission) => {
        // 备份TOKEN
        store.set('cToken', clone(res.data.token));
        // 设置当前登录用户
        store.set('user', user);
        // 设置权限点
        store.set('permission', permission['data']);
        // 设置当前角色, 默认取角色列表的第一个
        store.set('currentRole', first(roles));
        this.startupSrv.load().then(() => {
          this.router.navigate([routePath]);
        });
      });
    }
  }
}
