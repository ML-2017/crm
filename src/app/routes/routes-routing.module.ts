import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { environment } from '@env/environment';
// layout
import { LayoutDefaultComponent } from '../layout/default/default.component';
// import {LayoutFullScreenComponent} from '../layout/fullscreen/fullscreen.component';
import { LayoutPassportComponent } from '../layout/passport/passport.component';
// dashboard pages
import { DashboardComponent } from './dashboard/dashboard.component';
import { SalesAnalysisComponent } from './sales-analysis/sales-analysis.component';
// passport pages
import { UserLoginComponent } from './passport/login/login.component';
import { UserRegisterComponent } from './passport/register/register.component';
import { UserRegisterResultComponent } from './passport/register-result/register-result.component';
// single pages
import { CallbackComponent } from './callback/callback.component';
import { Exception403Component } from './exception/403.component';
import { Exception404Component } from './exception/404.component';
import { Exception500Component } from './exception/500.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutDefaultComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        component: DashboardComponent,
        data: { title: '个人面板' },
      },
      {
        path: 'sales-analysis',
        component: SalesAnalysisComponent,
        data: { title: '销售分析' },
      },
      /** 基本信息 */
      { path: 'basis', loadChildren: './basis/basis.module#BasisModule' },
      /** 营销管理 */
      {
        path: 'marketing',
        loadChildren: './marketing/marketing.module#MarketingModule',
      },
      /** 认款管理 */
      {
        path: 'recognition',
        loadChildren: './recognition/recognition.module#RecognitionModule',
      },
      /** 结算申请二票制 */
      {
        path: 'settlement',
        loadChildren: './settlement/settlement.module#SettlementModule',
      },
      /** 结算申请包干制 */
      {
        path: 'settlement-bgz',
        loadChildren:
          './settlement-bgz/settlement-bgz.module#SettlementBgzModule',
      },
      /** 结算申请包干制 */
      {
        path: 'settlement-jc',
        loadChildren:
          './settlement-jc/settlement-jc.module#SettlementJcModule',
      },
      /** 票折 */
      {
        path: 'discount',
        loadChildren: './discount/discount.module#DiscountModule',
      },
      /** 保证金 */
      { path: 'bond', loadChildren: './bond/bond.module#BondModule' },
      /** 行业大数据 */
      {
        path: 'industry',
        loadChildren: './industry/industry.module#IndustryModule',
      },
      /** 查询工具 */
      {
        path: 'inquire',
        loadChildren: './inquire/inquire.module#InquireModule',
      },
      /** 转款到款 */
      {
        path: 'transfers',
        loadChildren:
          './transfers-money/transfers-money.module#TransfersMoneyModule',
      },
      // 借支授信
      {
        path: 'obtain',
        loadChildren: './obtain/obtain.module#ObtainModule',
      },
      // 窜货管理
      {
        path: 'fleeing-goods',
        loadChildren: './fleeing-goods/fleeing-goods.module#FleeingGoodsModule',
      },
      /** 流向管理 */
      { path: 'flows', loadChildren: './flow/flow.module#FlowModule' },
      /** 报表查看 */
      { path: 'report', loadChildren: './report/report.module#ReportModule' },
      /** 主数据管理 */
      {
        path: 'main-data',
        loadChildren: './main-data/main-data.module#MainDataModule',
      },
      /** 权限管理 */
      { path: 'auths', loadChildren: './auths/auths.module#AuthsModule' },
      /** 系统管理 */
      { path: 'system', loadChildren: './system/system.module#SystemModule' },
      /** 其他 */
      { path: '', loadChildren: './other/other.module#OtherModule' },
      /** 账户管理 */
      {
        path: 'account',
        loadChildren: './account/account.module#AccountModule',
      },
      /** 日志管理 */
      { path: 'log', loadChildren: './log/log.module#LogModule' },
      /** 绩效指标 */
      { path: 'achie', loadChildren: './achie/achie.module#AchieModule' },
      /** 销售行为 */
      {
        path: 'sale-action',
        loadChildren: './sale-action/sale-action.module#saleActionModule',
      },
      /** 行为指标 */
      {
        path: 'behavioral-indicator',
        loadChildren:
          './behavioral-indicator/behavioral-indicator.module#behavioralIndicatorModule',
      },
      /** sg认款管理 */
      {
        path: 'sg-recognition',
        loadChildren:
          './sg-recognition/sg-recognition.module#SgRecognitionModule',
      },
      /** 窜货管理 */
      {
        path: 'fleeing-goods',
        loadChildren: './fleeing-goods/fleeing-goods.module#FleeingGoodsModule',
      },
      /** 物流管理 */
      {
        path: 'logistics-management',
        loadChildren:
          './logistics-management/logistics-management.module#LogisticsManagementModule',
      },
    ],
  },
  // 全屏布局
  // {
  //     path: 'fullscreen',
  //     component: LayoutFullScreenComponent,
  //     children: [
  //     ]
  // },
  /** 大屏数据看板 */
  { path: 'boards', loadChildren: './boards/boards.module#BoardsModule' },
  {
    path: 'passport',
    component: LayoutPassportComponent,
    children: [
      { path: 'login', component: UserLoginComponent, data: { title: '登录' } },
      {
        path: 'register',
        component: UserRegisterComponent,
        data: { title: '注册' },
      },
      {
        path: 'register-result',
        component: UserRegisterResultComponent,
        data: { title: '注册结果' },
      },
    ],
  },
  /** 单页不包裹Layout */
  { path: 'callback/:type', component: CallbackComponent },
  { path: '403', component: Exception403Component },
  { path: '404', component: Exception404Component },
  { path: '500', component: Exception500Component },
  { path: '**', redirectTo: 'dashboard' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: environment.useHash })],
  exports: [RouterModule],
})
export class RouteRoutingModule { }
