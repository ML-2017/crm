import {
  Component,
  OnInit,
  Inject,
  ViewChild,
  TemplateRef,
} from '@angular/core';
import { SettingsService, MenuService, _HttpClient, Menu } from '@delon/theme';
import { ACLService } from '@delon/acl';
import { CacheService } from '@delon/cache';
import { first, isEmpty, pickBy, isNull } from 'lodash';
import { DA_SERVICE_TOKEN, TokenService } from '@delon/auth';
import { NzMessageService, NzNotificationService } from 'ng-zorro-antd';
import { SocketService } from '@core/socket/socket.service';
import { StartupService } from '@core/startup/startup.service';
import { UserService } from '../../../service/user.service';
import { DataSendService } from '../../../service/data-send.service';
import store from 'store';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { NzModalService } from 'ng-zorro-antd';
@Component({
  selector: 'layout-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.less'],
})
export class HeaderComponent implements OnInit {
  /** 配置文件 */
  env: any = environment;
  /** 当前角色 */
  currentRole: any = store.get('currentRole');
  /** 搜索状态 */
  searchToggleStatus: boolean;
  /** 当前切换用户数据 */
  currentChangeUser: any;
  /** 用户切换列表 */
  managers: any[] = [];

  /**异步导出列表 */
  exportList: any[] = [];
  /**待办事项列表 */
  commissionList: any[] = [];
  exportLoading: any = false;
  /** 当前页码 */
  pi: number = 1;
  /** 每页数量 */
  ps: number = 999;
  /**驾驶舱菜单列表 */
  boardMenuList: any[] = [];
  /** 中心驾驶舱权限*/
  centreCockpitLimit: any[] = [];
  /** 重点产品驾驶舱权限 */
  productCockpitLimit: any[] = [];
  /** 纯销看板驾驶舱权限*/
  pureCockpitLimit: any[] = [];
  /** 销售行为看板驾驶舱权限 */
  visitCockpitLimit: any[] = [];
  /** 流程 */
  flowList: any = this._cacheService.getNone('flow_list');
  @ViewChild('exportTpl', { static: true }) exportTpl: TemplateRef<any>;
  @ViewChild('commissionTpl', { static: true }) commissionTpl: TemplateRef<any>;
  /** 模块名称搜索参数 */
  params: any = {
    name: '',
  };
  /** 版本号 */
  versionCode: string = store.get('versionCode');
  /** 版本提示框ID */
  notificationId: string = '';

  /** 是否客户端环境 */
  get isClientEvn(): boolean {
    return window && window['bjxAppsClient'];
  }

  /**
   * 获取发布版本
   * @param {(data) => void} callback
   */
  callVersion(callback: (data) => void) {
    this._http
      .get(
        `${location.origin
        }/assets/version/config.json?date=${new Date().getTime().toString()}`,
      )
      .subscribe(data => {
        if (typeof callback === 'function') {
          callback(data);
        }
      });
  }

  /**
   * 比对本地与服务端版本号
   */
  async compareVersion() {
    await this.callVersion(data => {
      this.versionCode = data.version;
      store.set('versionCode', data.version);
    });

    const checkVersion = () => {
      const now = new Date();
      if (now.getHours() === 9 && now.getMinutes() === 0) {
        this.callVersion(data => {
          if (data.version !== this.versionCode) {
            this.notification.remove(this.notificationId);
            this.notificationId = this.notification.warning(
              '有新版本啦！~~',
              `最新版本号为：${data.version}， ${window && window['bjxAppsClient'] ? '请按F5或右键点击刷新' : '请按Ctrl+F5刷新'}`,
              { nzDuration: 0 },
            ).messageId;
          }
        });
      }
    };

    // 每分钟检查一次是否到达9:00
    await setInterval(checkVersion, 60000);
  }

  ngOnInit(): void {
    this.managers = this._cacheService.getNone('managers');
    this.currentChangeUser = this._cacheService.getNone('currentChangeUser');
    // 解绑|绑定文员事件监听, 刷新数据
    this._dataSendService.listen.subscribe(event => {
      if (event.event === 'unboundClerk' || event.event === 'bindClerk') {
        this.updateUserManager(event);
      }
    });

    this.setBoardMenuList();

    // 代办事项
    this.getCommissionList();
    if (!window['bjxAppsClient'] && this.env.env == 'prod') {
      setInterval(() => {
        this.getCommissionList();
      }, 120000);
    }

    this.compareVersion();
    if (this._aclService.canAbility('ai.floating-window')) {
      let staffNo = this.settingService.user.staff_no;
      let port = this.env.env == 'prod' ? 32000 : 32001;
      // 初始化AI
      (window as any).ai.loadJquery().then(() => {
        (window as any).initFunction((window as any).jQuery, function () {
          (window as any).$('body').ai({
            floatingBallWidth: 56,
            floatingBallHeight: 56,
            modalHeight: 700,
            modalTitle: 'Deepseek查数据',
            modalIframeSrc: `http://chat.fangsheng.com.cn:${port}/single-robot/1904428443603099649?workId=${staffNo}`,
            floatingBallBg: '#135efb',
            floatingBallIconSrc: 'https://fsoss.ice90.cn/ai-front/icons/robot.gif',
            floatingBallDes: 'Hi！我是Deepseek[查数据]小助理，可以回复你权限内的业绩数据哦！'
          });
        });
      });
    }

  }

  constructor(
    private _http: _HttpClient,
    public settingService: SettingsService,
    public msg: NzMessageService,
    public notification: NzNotificationService,
    public socketService: SocketService,
    public startupService: StartupService,
    private _aclService: ACLService,
    private router: Router,
    private _cacheService: CacheService,
    public menuService: MenuService,
    @Inject(DA_SERVICE_TOKEN) private tokenService: TokenService,
    private _dataSendService: DataSendService,
    private _userService: UserService,
    private modal: NzModalService,
  ) { }

  /** 切换侧边栏 */
  toggleCollapsedSidebar(): void {
    this.settingService.setLayout(
      'collapsed',
      !this.settingService.layout.collapsed,
    );
  }

  /** 筛选无效参数 */
  filterParams(params: any): { [key: string]: unknown } {
    return pickBy(params, v => !isNull(v) && v !== '');
  }

  /**
   * 切换用户
   * @param {any} user
   */
  changeUser(user: any): void {
    this._http
      .post('/auth/login_user', { user_id: user.id }, null, {
        headers: {
          Authorization: `Bearer ${store.get('cToken')}`,
          'Current-Role': String(
            first(
              this._cacheService
                .getNone<any[]>('manager_roles')
                .filter(v => v.name === 'wy'),
            ).id,
          ),
        },
      })
      .subscribe(res => {
        if (res.code === 0) {
          if (isEmpty(this._cacheService.getNone('clerkUser'))) {
            this._cacheService.set('clerkUser', this.settingService.user);
          }
          const companies =
            (res.data.user && res.data.user.bind_sys_company) || [];
          // 刷新所属公司
          companies.length &&
            this._cacheService.set(
              'companies',
              companies.map(item =>
                Object.assign(item, { label: item.name, value: item.id }),
              ),
            );
          // 设置当前切换操作用户的token
          this.tokenService.set({ token: res.data.token });
          // 设置当前切换用户
          this._cacheService.set('currentChangeUser', user);
          this.currentChangeUser = user;
          this.settingService.setUser(res.data.user);
          // 设置当前切换用户角色
          this.changeRole(res.data.user.roles[0]);
          // 发送切换通知
          this._dataSendService.notify('changeuser');
        }
      });
  }

  /**
   * 更新文员管理的区域经理数据, 并处理切换相应的token
   * @param {event: string, data: any} event 监听器返回的数据
   */
  updateUserManager(event: { event: string; data: any }): void {
    this._userService
      .queryUserManagers(null, {
        Authorization: `Bearer ${store.get('cToken')}`,
        'Current-Role': String(
          first(
            this._cacheService
              .getNone<any[]>('manager_roles')
              .filter(v => v.name === 'wy'),
          ).id,
        ),
      })
      .subscribe(res => {
        if (res.code === 0) {
          // 设置当前可切换区域经理
          this.managers = res.data && res.data.managers;
          this._cacheService.set('managers', this.managers);
          if (event.event === 'bindClerk') {
            // 如果是绑定事件
            // 监听设置当前用户
            this.currentChangeUser = event.data && event.data;
          } else if (event.event === 'unboundClerk') {
            // 如果是解绑事件
            // 清除当前用户切换并切换到文员帐号及设置关联数据
            const clerkUser = this._cacheService.getNone('clerkUser');
            this.currentChangeUser = null;
            this._cacheService.remove('currentChangeUser');
            if (!isEmpty(clerkUser)) {
              this.tokenService.set({ token: store.get('cToken') });
              this.settingService.setUser(clerkUser);
              this.changeRole(clerkUser['roles'][0]);
            }
          }
        }
      });
  }

  /**
   * 切换角色时触发
   * @param {object} role 当前角色
   */
  changeRole(role): void {
    // 赋值当前角色
    this.currentRole = role;
    // 设置当前角色
    store.set('currentRole', role);
    this.startupService.load()
    // // 设置权限
    // this._userService
    //   .getUserPermissions(this.settingService.user.id)
    //   .subscribe(permission => {
    //     this._aclService.set({
    //       role: [role.name],
    //       ability: permission,
    //     });
    //     // 覆盖权限点
    //     store.set('permission', permission);
    //     // 重置菜单
    //     this.menuService.resume();
    //     //重置驾驶舱菜单
    //     this.setBoardMenuList();
    //     // 切换角色发送通知
    //     this._dataSendService.changeRoleSend(role);
    //   });
  }

  /**
   * @description: 配置驾驶舱菜单列表
   */
  setBoardMenuList(): void {
    const role = this.currentRole;
    const nav: Menu[] = this._cacheService.getNone('nav') || [];
    if (!nav || !nav.length) return;
    //提取驾驶舱菜单
    const boardParent: Menu[] = nav.filter(
      item => item.text.indexOf('驾驶舱') != -1,
    );
    if (!boardParent.length) {
      this.boardMenuList = [];
    } else {
      this.boardMenuList = boardParent[0].children.filter(item => {
        //判断为部门驾驶舱
        if (item.text.indexOf('部门') != -1) {
          //获取当前登录账号的部门ID
          const { dept_id, dept_name } = store.get('user');
          item.actLink = [item.link, dept_id];
          item.params = { name: dept_name };
        }
        return item.acl.role && item.acl.role.indexOf(role.id) != -1;
      });
    }
    this._cacheService.set('boardList', this.boardMenuList);

    this.boardMenuList.forEach(el => {
      if (el.text == '重点产品驾驶舱') {
        this.productCockpitLimit = el.acl.role;
      } else if (el.text == '中心驾驶舱') {
        this.centreCockpitLimit = el.acl.role;
      } else if (el.text == '纯销看板') {
        this.pureCockpitLimit = el.acl.role;
      } else if (el.text == '销售行为看板') {
        this.visitCockpitLimit = el.acl.role;
      }
    });
  }

  /**获取导出数据 */
  getExportList() {
    this.exportLoading = true;
    this._userService.getExportList().subscribe(res => {
      if (res.code === 0) {
        this.exportList = res.data;
        this.exportLoading = false;
      }
    });
  }
  /**导出中心 */
  export() {
    this.getExportList();
    this.modal.confirm({
      nzTitle: '导出列表',
      nzIconType: 'ordered-list',
      nzWidth: 800,
      nzBodyStyle: {
        padding: '20px',
      },
      nzContent: this.exportTpl,
      nzOkText: '关闭',
      nzCancelText: null,
      nzOnOk: () => { },
      nzOnCancel: () => { },
    });
  }

  /**获取代办数据 */
  getCommissionList() {
    this.exportLoading = true;
    this._userService
      .getCommissionList(this.filterParams(this.params))
      .subscribe(res => {
        if (res.code === 0) {
          this.commissionList = res.data;
          this.exportLoading = false;
        }
      });
  }
  /**导出中心 */
  commission() {
    this.getCommissionList();
    this.modal.confirm({
      nzTitle: '待办事项列表',
      nzIconType: 'ordered-list',
      nzWidth: 800,
      nzBodyStyle: {
        padding: '20px',
      },
      nzContent: this.commissionTpl,
      nzOkText: '关闭',
      nzCancelText: null,
      nzOnOk: () => { },
      nzOnCancel: () => { },
    });
  }

  /**办理 */
  transaction(item) {
    // flow_id 24 发货地址申请列表
    if (item.flow_id === 24) {
      this.router.navigate([`${item.todo_redirect.path}`], { queryParams: { id: item.todo_redirect.id, pi: 1 } });
    } else {
      this.router.navigate([item.todo_redirect.path, item.todo_redirect.id]);
    }
    this.modal.closeAll();
  }
  searchReset() {
    this.params.name = '';
    this.getCommissionList();
  }
}
