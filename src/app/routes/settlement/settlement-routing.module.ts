import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SettlementApplyListComponent } from './apply/list/list.component';
import { SettlementApplyViewComponent } from './apply/view/view.component';
import { SettlementPayeeListComponent } from './payee/list/list.component';
import { SettlementMergeListComponent } from './merge/list/list.component';
import { SettlementRestListComponent } from './rest/list/list.component';
import { SettlementRestLogListComponent } from './rest-log/list/list.component';
import { SettlementApplyFlowListComponent } from './apply/flow-list/flow-list.component';
import { SettlementApplyApplyDetailComponent } from './apply/apply-detail/apply-detail.component';
import { SettlementApplyApplyPayeeAllotComponent } from './apply/apply-payee-allot/apply-payee-allot.component';
import { SettlementApplyApplyUnsettledComponent } from './apply/apply-unsettled/apply-unsettled.component';
import { SettlementAccountListComponent } from './account/list/list.component';

const routes: Routes = [
  { path: 'apply', data: { title: '结算申请(两票制)' }, component: SettlementApplyListComponent },
  { path: 'apply/:id', data: { title: '结算申请-查看(两票制)', reuse: true }, component: SettlementApplyViewComponent },
  { path: 'payee', data: { title: '付款明细(两票制)' }, component: SettlementPayeeListComponent },
  { path: 'merge', data: { title: '付款汇总(两票制)' }, component: SettlementMergeListComponent },
  { path: 'rest', data: { title: '剩余尾款(两票制)' }, component: SettlementRestListComponent },
  { path: 'rest_log', data: { title: '尾款记录(两票制)' }, component: SettlementRestLogListComponent },
  { path: 'account', data: { title: '结算台账(两票制)' }, component: SettlementAccountListComponent },
  { path: 'flow-list', component: SettlementApplyFlowListComponent },
  { path: 'apply-detail', component: SettlementApplyApplyDetailComponent },
  { path: 'apply-payee-allot', component: SettlementApplyApplyPayeeAllotComponent },
  { path: 'apply-unsettled', component: SettlementApplyApplyUnsettledComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettlementRoutingModule { }
