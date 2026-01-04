import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AchieReachListComponent } from './reach/list/list.component';
import { AchieSettingListComponent } from './setting/list/list.component';
import { AchieDevListListComponent } from './dev/list/list.component';
import { AchieDevReachComponent } from './dev/reach/reach.component';
import { AchieListListComponent } from './list/list/list.component';
import { AchieReachDtlComponent } from './reach/dtl/dtl.component';
import { AchieHospitalQuantityListComponent } from './hospital-quantity/list/list.component';
import { AchiePerformanceScoreListComponent } from './performanceScore/list/list.component';
import { AchiePerformanceMoneyListComponent } from './performanceMoney/list/list.component';
import { AchieScoreTranslationListComponent } from './scoreTranslation/list/list.component';
import { AchieScoreReprintListComponent } from './scoreReprint/list/list.component';
import { AchieTargetTerminalListComponent } from './target-terminal/list/list.component';
import { AchieThreeTerminalSomListComponent } from './three-terminal-som/list/list.component';
import { AchieSecondControlTargetListComponent } from './second-control-target/list/list.component';
import { AchieBehaviorDailyComponent } from './behavior-daily/list/list.component';
import { AchieTerminalDevListComponent } from './terminal-dev-list/list/list.component';
import { AchieMeetingListComponent } from './meeting/list/list.component';
import { AchieTerminalDevTargetExecuteListComponent } from './terminal-dev-target-execute/list/list.component';
import { AchieMajorProductsListComponent } from './major-products/list/list.component';
import { AchieBehaviorMedicalListComponent } from './behavior-medical/list/list.component';
import { AchieWorkDailyListComponent } from './work-daily/list/list.component';

const routes: Routes = [
  { path: 'list', data: { title: '业绩指标管理' }, component: AchieListListComponent },
  { path: 'setting', data: { title: '业绩指标配置' }, component: AchieSettingListComponent },
  { path: 'dev-list', data: { title: '开发指标管理' }, component: AchieDevListListComponent },
  { path: 'reach', data: { title: '业绩指标达成' }, component: AchieReachListComponent },
  { path: 'dev-reach', data: { title: '开发指标达成' }, component: AchieDevReachComponent },
  { path: 'reach-dtl/:id', data: { title: '业绩指标达成' }, component: AchieReachDtlComponent },
  { path: 'hospital-quantity', data: { title: '终端上量' }, component: AchieHospitalQuantityListComponent },
  { path: 'performance-score', data: { title: '业绩明细分值' }, component: AchiePerformanceScoreListComponent },
  { path: 'performance-money', data: { title: '业绩明细金额' }, component: AchiePerformanceMoneyListComponent },
  { path: 'score-translation', data: { title: '分值平调' }, component: AchieScoreTranslationListComponent },
  { path: 'score-reprint', data: { title: '分值补扣' }, component: AchieScoreReprintListComponent },
  { path: 'target-terminal', data: { title: '目标终端' }, component: AchieTargetTerminalListComponent },
  {
    path: 'three-terminal-som',
    data: { title: '三终端指标管理' },
    component: AchieThreeTerminalSomListComponent,
  },
  {
    path: 'second-control-target',
    data: { title: '行为指标达成' },
    component: AchieSecondControlTargetListComponent,
  },
  {
    path: 'behavior-daily',
    data: { title: '工作事项统计' },
    component: AchieBehaviorDailyComponent,
  },
  { path: 'terminal-dev-list', data: { title: '终端开发指标管理' }, component: AchieTerminalDevListComponent },
  { path: 'meeting', data: { title: '会议指标管理' }, component: AchieMeetingListComponent },
  { path: 'terminal-dev-target-execute', data: { title: '终端开发指标/计划/执行' }, component: AchieTerminalDevTargetExecuteListComponent },
  { path: 'major-products', data: { title: '重点产品达成报表' }, component: AchieMajorProductsListComponent },
  { path: 'behavior-medical', data: { title: '医学市场部' }, component: AchieBehaviorMedicalListComponent },
  { path: 'work-daily', data: { title: '工作日报' }, component: AchieWorkDailyListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AchieRoutingModule { }
