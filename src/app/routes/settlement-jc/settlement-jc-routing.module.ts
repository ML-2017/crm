import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SettlementApplyJcClientTaskListComponent } from './client-task/list/list.component';
import { SettlementApplyJcClientTaskViewComponent } from './client-task/view/view.component';
import { SettlementApplyJcStandingBookListComponent } from './standing-book/list/list.component';
import { SettlementJcApplyListComponent } from './apply/list/list.component';
import { SettlementApplyViewComponent } from './apply/view/view.component';
import { SettlementApplyJcfFinalPaymentListComponent } from './final-payment/list/list.component';
import { SettlementPayeeListComponent } from './payee/list/list.component';
import { SettlementMergeListComponent } from './merge/list/list.component';

const routes: Routes = [
  { path: 'client-task', data: { title: '客户任务表(集采)' }, component: SettlementApplyJcClientTaskListComponent },
  { path: 'client-task/:id', data: { title: '客户任务表(集采)', reuse: true }, component: SettlementApplyJcClientTaskViewComponent },
  { path: 'standing-book', data: { title: '客户任务台账(集采)' }, component: SettlementApplyJcStandingBookListComponent },
  { path: 'apply', data: { title: 'JS申请(集采)' }, component: SettlementJcApplyListComponent },
  { path: 'apply/:id', data: { title: 'JS申请-查看(集采)', reuse: true }, component: SettlementApplyViewComponent },
  { path: 'final-payment', data: { title: '尾款管理(集采)' }, component: SettlementApplyJcfFinalPaymentListComponent },
  { path: 'payee', data: { title: '付款明细(集采)' }, component: SettlementPayeeListComponent },
  { path: 'merge', data: { title: '付款汇总(集采)' }, component: SettlementMergeListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettlementJcRoutingModule { }
