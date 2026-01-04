import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  TemplateRef,
} from '@angular/core';
import { deepGet } from '@delon/util';
import { merge } from 'lodash';
import { CacheService } from '@delon/cache';
import { _HttpClient, Menu } from '@delon/theme';
import { Router } from '@angular/router';
import { DataSendService } from '../../service/data-send.service';
import { SettingsService, ModalHelper } from '@delon/theme';
import { MarketingVisitEditComponent } from '../marketing/visit/edit/edit.component';
import { Subscription } from 'rxjs';
import store from 'store';
import { MarketingVisitComponent } from '../marketing/visit/list/visit.component';
import { format } from 'date-fns';
import { DashboardService } from '../../service/dashboard.service';
import { OtherArticleViewComponent } from '../other/article/view/view.component';
import { DashboardAgreementComponent } from './component/agreement/agreement.component';
import { DashboardObtainComponent } from './component/obtain/obtain.component';
import { DashboardLicenseComponent } from './component/license/license.component';

import * as echarts from 'echarts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.less'],
})
export class DashboardComponent implements OnInit, OnDestroy {
  deepGet: (
    obj: any,
    path: string | string[] | null | undefined,
  ) => any = deepGet;
  /** Unsub DataSend */
  $unsubDataSend: Subscription;
  /** 当前用户 */
  user: any = {};
  /** 当前角色 */
  currentRole: any = store.get('currentRole');
  /** 菜单列表 */
  boardMenuList: any[] = [];
  /** 中心驾驶舱权限*/
  centreCockpitLimit: any[] = [];
  /** 重点产品驾驶舱权限 */
  productCockpitLimit: any[] = [];
  /** 待结算销售单 */
  stay_salereq: number = 25;
  /** 我的备案数量 */
  salerecord_num: number = 0;
  /** 我的结算单数量 */
  settlement_num: number = 0;
  /** 我的协议数量 */
  agreement_num: number = 0;
  /** 模块统计数据 */
  moduleStatistics: any = {};
  /** 日程数据 */
  calendarData: any = {};
  /** 提示数据 */
  tipsLists: any[] = [];
  /** 系统维护日志 */
  sysLogs: any[] = [];
  /** 技术人员 */
  technicalAssistance: any[] = [];
  /** 问题查询选择值 */
  questionQuery: number = null;
  /** 问题查询结果 */
  queryMsg: string = null;
  /** 货款核销 */
  hkhxForm: any = {
    type: 'hx',
    ktype: 'qc',
    fid: null,
    kid: null,
  };
  /** 流向 */
  drugflowForm: any = {
    type: 'drug_flow',
    settlement_dtl_id: null,
    drug_flow_formal_id: null,
  };
  /** 协议 */
  agreementForm: any = {
    type: 'jsxy',
    settlement_dtl_id: null,
    agreement_id: null,
  };
  /** 发货单 */
  fhdForm: any = {
    type: 'jsfhd',
    settlement_id: null,
    fhd_id: null,
  };

  /** 用户 */
  userColumn: any[] = [
    { title: '帐号', index: 'username' },
    { title: '部门', index: 'dept_name' },
    { title: '身份权限', index: 'current_role' },
    { title: '职位', index: 'position' },
  ];
  /** 销售年度数据统计 */
  targetMoney: any = {
    rate: 0,
    target: 0,
    actualValue: 0,
    targetUnit: '万元',
    actualUnit: '万元',
  };

  /** 重点产品销售统计 */
  majorProductRate: any = {
    rate: 0,
    companySale: 0,
    majorProductRateSale: 0,
    companyUnit: '万元',
    majorUnit: '万元',
  };

  // 随机echartId 避免页面出现重复id的Dom
  cockpitId: string = Math.random().toFixed(10);

  focusId: string = Math.random().toFixed(10);

  /** echart构造器*/
  EC: any = echarts;

  /** chart*/
  chart: any = null;

  /** 预警导出 */
  exportUrl: string = '';
  /** 预警导出参数 */
  exportParams: any = {};
  /** 当前标签下标 */
  tabIndex: number = 0;
  /** 标签 */
  tabs: any[] = [
    { name: '协议-效期预警(0)' },
    { name: '协议-借支未归还(0)' },
    { name: '商业-证照预警(0)' }
  ];
  //协议-效期预警
  @ViewChild('agreement', { static: true })
  agreement: DashboardAgreementComponent;
  //借支未归还
  @ViewChild('obtain', { static: true })
  obtain: DashboardObtainComponent;
  //证照预警
  @ViewChild('license', { static: true })
  license: DashboardLicenseComponent;
  @ViewChild('calendrTitle', { static: true }) calendrTitle: TemplateRef<any>;

  /** 问题查询loading */
  questionQueryLoading: boolean = false;
  /** 提示信息loading */
  tipsLoading: boolean = false;
  /** 数据统计loading */
  blockDataLoading: boolean = false;
  /** 系统维护日志loading */
  sysLogsLoading: boolean = false;

  constructor(
    public http: _HttpClient,
    private _modal: ModalHelper,
    private _router: Router,
    private _dataSendService: DataSendService,
    private _cacheService: CacheService,
    public dashboardService: DashboardService,
    public setting: SettingsService,
  ) {
    // 切换角色时接收通知
    this.$unsubDataSend = this._dataSendService.getData$.subscribe(data => {
      this.user.current_role = data.data;
      this.currentRole = store.get('currentRole');
      this.getBlockData();
      this.setBoardMenuList();
      this.refreshWarning();
      //获取目标金额完成情况
      if (this.centreCockpitLimit.indexOf(this.currentRole.id) > -1) {
        this.getTargetMoney();
      }
      //获取重点产品销量占比
      if (this.productCockpitLimit.indexOf(this.currentRole.id) > -1) {
        this.getMajorProduct();
      }
    });
  }

  ngOnInit(): void {
    this.getWarningInfo();
    // 获取提示列表数据
    this.getTipsList();
    // 获取系统维护日志数据
    this.getTipsLists({ type: 2, status: 1, pi: 1, ps: 10 }, data => {
      this.sysLogs = data;
    });
    this.getTipsLists({ type: 3, status: 1 }, data => {
      this.technicalAssistance = data;
    });
    // 获取统计数据
    this.getBlockData();
    // 获取日程数据
    this.getCalenderData(new Date());
    // 获取并入当前角色
    this.user = merge(this.setting.user, {
      current_role: store.get('currentRole'),
    });
    //菜单权限
    this.setBoardMenuList();
    //获取目标金额完成情况
    if (this.centreCockpitLimit.indexOf(this.currentRole.id) > -1) {
      this.getTargetMoney();
    }
    //获取重点产品销量占比
    if (this.productCockpitLimit.indexOf(this.currentRole.id) > -1) {
      this.getMajorProduct();
    }
    this.tabSelectChange();
  }

  /** 获取预警信息 */
  getWarningInfo(): void {
    this.dashboardService.getWarningInfo().subscribe(res => {
      this.tabs = [
        { name: `协议-效期预警(${res.data.agreement_expired_count})` },
        { name: `协议-借支未归还(${res.data.loan_agreement_not_return_count})` },
        { name: `商业-证照预警(${res.data.delivery_company_expired_count})` }
      ];
    });
  }

  refreshWarning(): void {
    this.getWarningInfo();
    this.agreement.st.reload();
    this.obtain.st.reload();
    this.license.st.reload();
    this.tabSelectChange();
  }

  goToPage(): void {
    switch (this.tabIndex) {
      case 0: {
        this._router.navigateByUrl('/marketing/saleagreement');
        break;
      }
      case 1: {
        this._router.navigateByUrl('/marketing/borrowing-agreement');
        break;
      }
      case 2: {
        this._router.navigateByUrl('/main-data/business-manage');
        break;
      }
    }
  }

  tabSelectChange(): void {
    switch (this.tabIndex) {
      case 0: {
        const today = new Date();
        const end_date_from = format(today, 'YYYY-MM-DD');
        const end_date_to = format(new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000), 'YYYY-MM-DD');
        this.exportUrl = `/agreement/export_warning?relation_shipment_fhd_company=true&end_date_from=${end_date_from}&end_date_to=${end_date_to}`;
        break;
      }
      case 1: {
        this.exportUrl = '/agreement/loan/export_warning?return_status=0';
        break;
      }
      case 2: {
        this.exportUrl = '/uf/sync/company-bind-sys/export_warning?relation_shipment_company_id=true&relation_30day_expired=true';
        break;
      }
    }
  }

  set currentCalendar(date) {
    this.getCalenderData(date);
  }

  /** 跳转到个人中心 */
  goAccount(): void {
    this._router.navigateByUrl('/account/individual-center');
  }

  /** 新增商机 */
  visitAdd(): void {
    this._modal
      .createStatic(
        MarketingVisitEditComponent,
        { i: { id: 0 } },
        { size: 'md' },
      )
      .subscribe(() => this.getCalenderData(new Date()));
  }

  /**
   * 日程面板变化回调
   * @param {Date} date
   */
  selectDay(e, date): void {
    e.stopPropagation();
    this._modal
      .createStatic(
        MarketingVisitComponent,
        {
          listQueryParams: {
            y: format(date, 'YYYY'),
            m: format(date, 'MM'),
            d: format(date, 'DD'),
          },
        },
        {
          size: 'lg',
          modalOptions: {
            nzTitle: `查看日程[${format(date, 'YYYY-MM-DD')}]`,
          },
        },
      )
      .subscribe();
  }

  /**
   * 选择日程变化回调
   * @param {Date} date
   */
  scheduleSelectChange(date: Date): void {
    this._modal
      .createStatic(
        MarketingVisitEditComponent,
        {
          i: {
            id: 0,
            return_date: date,
          },
        },
        { size: 'md' },
      )
      .subscribe(() => this.getCalenderData(new Date()));
  }

  /** 获取销售统计数据 */
  getBlockData(): void {
    this.blockDataLoading = true;
    this.dashboardService.blockData().subscribe(res => {
      if (res.code === 0) {
        this.moduleStatistics = res.data;
        this.blockDataLoading = false;
      } else {
        this.blockDataLoading = false;
      }
    });
  }

  /** 获取日程数据 */
  getCalenderData(date: Date): void {
    const d = new Date(date);
    this.dashboardService
      .getCalendarVisit(d.getFullYear(), d.getMonth() + 1)
      .subscribe(res => {
        if (res.code === 0) {
          this.calendarData = {};
          Object.keys(res.data).forEach((item: string) => {
            this.calendarData[item] = res.data[item][0];
          });
        }
      });
  }

  /**
   * 日期格式化
   * @param {Date} date
   * @returns {string}
   */
  dateFormat(date: Date): string {
    return format(date, 'YYYY-MM-DD');
  }

  /** 问题查询 */
  questionQuerySubmit(): void {
    let params: any = {};
    if (this.questionQuery === 0) {
      params = this.hkhxForm;
    } else if (this.questionQuery === 1) {
      params = this.drugflowForm;
    } else if (this.questionQuery === 2) {
      params = this.agreementForm;
    } else if (this.questionQuery === 3) {
      params = this.fhdForm;
    }
    this.questionQueryLoading = true;
    this.dashboardService.queryCheck(params).subscribe(res => {
      if (res.code === 0) {
        this.queryMsg = res.msg;
        this.questionQueryLoading = false;
      } else {
        this.questionQueryLoading = false;
      }
    });
  }

  /** 刷新提示信息 */
  tipsRef(): void {
    this.getTipsList();
  }

  /** 系统维护日志 */
  sysLogRef(): void {
    this.getTipsLists({ type: 2, status: 1, pi: 1, ps: 10 }, data => {
      this.sysLogs = data;
    });
  }

  /**
   * 查看单个维护日志
   * @param {any} item
   */
  sysLogView(item): void {
    this._modal
      .createStatic(OtherArticleViewComponent, { i: item }, { size: 'lg' })
      .subscribe();
  }

  /** 提示信息 */
  getTipsList(): void {
    this.http.get('/tips/show').subscribe(res => {
      if (res.code === 0) {
        this.tipsLists = res.data;
      }
    });
  }

  /**
   * 文章列表
   * @param {any} params
   */
  getTipsLists(params?: any, callback?: Function): void {
    this.tipsLoading = true;
    this.http.get('/tips/list', params).subscribe(res => {
      if (res.code === 0 && typeof callback === 'function') {
        callback(res.data);
        this.tipsLoading = false;
      } else {
        this.tipsLoading = false;
      }
    });
  }

  /** 当组件销毁时的回调 */
  ngOnDestroy(): void {
    this.$unsubDataSend.unsubscribe();
    // 销毁地图实例
    if (this.chart) {
      this.chart.dispose();
    }
  }

  /**获取目标金额完成情况 */
  getTargetMoney(): void {
    this.targetMoney.rate = 0;
    this.blockDataLoading = true;
    this.dashboardService.getTargetMoney().subscribe(res => {
      if (res.code == 0) {
        if (res.target_total_money > 0) {
          this.targetMoney.rate =
            (res.actual_total_money / res.target_total_money) * 100;
        }
        // 目标值
        if (res.target_total_money < 100000000) {
          this.targetMoney.target = (res.target_total_money / 10000).toFixed(2);
          this.targetMoney.targetUnit = '万元';
        } else {
          this.targetMoney.target = (res.target_total_money / 100000000).toFixed(2);
          this.targetMoney.targetUnit = '亿元';
        }
        // 实际值
        if (res.actual_total_money < 100000000) {
          this.targetMoney.actualValue = (res.actual_total_money / 10000).toFixed(2);
          this.targetMoney.actualUnit = '万元';
        } else {
          this.targetMoney.actualValue = (res.actual_total_money / 100000000).toFixed(2);
          this.targetMoney.actualUnit = '亿元';
        }

        this.chart = this.EC.init(
          document.getElementById(this.cockpitId),
          null,
          {
            renderer: 'svg',
          },
        );
        this.renderChart(this.cockpitId, this.targetMoney.rate);
        this.blockDataLoading = false;
      } else {
        this.blockDataLoading = false;
      }
    });
  }

  /**获取重点产品销量占比 */
  getMajorProduct(): void {
    this.majorProductRate.rate = 0;
    this.blockDataLoading = true;
    this.dashboardService.getMajorProduct().subscribe(res => {
      if (res.code == 0) {
        this.majorProductRate.rate = Number(res.data.rate.split('%')[0]);

        // 公司销售额
        if (res.data.sale_money_company < 100000000) {
          this.majorProductRate.companySale = (res.data.sale_money_company / 10000).toFixed(2);
          this.majorProductRate.companyUnit = '万元';
        } else {
          this.majorProductRate.companySale = (res.data.sale_money_company / 100000000).toFixed(2);
          this.majorProductRate.companyUnit = '亿元';
        }

        // 重点产品销售额
        if (res.data.sale_money_products < 100000000) {
          this.majorProductRate.majorProductRateSale = (res.data.sale_money_products / 10000).toFixed(2);
          this.majorProductRate.majorUnit = '万元';
        } else {
          this.majorProductRate.majorProductRateSale = (res.data.sale_money_products / 100000000).toFixed(2);
          this.majorProductRate.majorUnit = '亿元';
        }

        this.chart = this.EC.init(document.getElementById(this.focusId), null, {
          renderer: 'svg',
        });
        this.renderChart(this.focusId, this.majorProductRate.rate);
        this.blockDataLoading = false;
      } else {
        this.blockDataLoading = false;
      }
    });
  }

  renderChart(arg: String, value: number): void {
    const chartOption = {
      series: [
        {
          type: 'pie',
          grid: {
            containLabel: false,
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          },
          radius: ['80%', '100%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            color: '#fff',
            fontSize: 20,
            verticalAlign: 'middle',
            // formatter:'{c}%'
            formatter: (params: { dataIndex: number; percent: any }) => {
              return params.dataIndex == 0
                ? Math.floor(params.percent) + '%'
                : '';
            },
          },
          hoverAnimation: false,
          itemStyle: {
            borderRadius: 10,
            borderWidth: 2,
          },
          labelLine: {
            show: false,
          },
          data: [
            {
              value: value,
              itemStyle: {
                color: 'rgb(237,220,198)',
              },
            },
            {
              value: 100 - value,
              itemStyle: {
                color:
                  arg == this.cockpitId ? 'rgb(85,123,113)' : 'rgb(28,25,48)',
              },
            },
          ],
        },
      ],
    };
    this.chart.setOption(chartOption);
  }

  /**
   * @description: 根据数据渲染Echart
   */
  setEchartOption(option: any) {
    this.chart.setOption(option);
  }

  /**
   * @description: 刷新echart尺寸
   */
  resize(): void {
    this.chart && this.chart.resize();
  }

  /**
   * 驾驶舱权限控制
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
      }
    });
  }
}
