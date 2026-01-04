import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SettlementApplyBgzListComponent } from './apply-bgz/list/list.component';
import { SettlementApplyBgzViewComponent } from './apply-bgz/view/view.component';
import { SettlementApplyBgzFhdDetailComponent } from './apply-bgz/fhd-detail/fhd-detail.component';
import { SettlementApplyBgzCostDetailComponent } from './apply-bgz/cost-detail/cost-detail.component';
import { SettlementApplyBgzPayDetailComponent } from './apply-bgz/pay-detail/pay-detail.component';
import { SettlementApplyBgzEditCostDetailComponent } from './apply-bgz/edit-cost-detail/edit-cost-detail.component';
import { SettlementApplyBgzEditPayDetailComponent } from './apply-bgz/edit-pay-detail/edit-pay-detail.component';
import { SettlementDeptBalanceListComponent } from './dept-balance/list/list.component';
import { SettlementGoodsUnitpriceListComponent } from './goods-unitprice/list/list.component';
import { SettlementBgzCostTypeListComponent } from './cost-type/list/list.component';
import { SettlementBgzReceivablesDetailListComponent } from './receivables-detail/list/list.component';
import { SettlementBgzApplyBgzCreateChargebackDetailComponent } from './apply-bgz/create-chargeback-detail/create-chargeback-detail.component';

const routes: Routes = [
  { path: 'dept-balance', data: { title: '部门余额' }, component: SettlementDeptBalanceListComponent },
  { path: 'goods-unitprice', data: { title: '产品结算单价' }, component: SettlementGoodsUnitpriceListComponent },
  { path: 'apply', data: { title: 'JS申请(包干制)' }, component: SettlementApplyBgzListComponent },
  { path: 'apply/:id', data: { title: 'JS申请-查看(包干制)', reuse: true }, component: SettlementApplyBgzViewComponent },
  { path: 'fhd-detail', component: SettlementApplyBgzFhdDetailComponent },
  { path: 'cost-detail', component: SettlementApplyBgzCostDetailComponent },
  { path: 'pay-detail', component: SettlementApplyBgzPayDetailComponent },
  { path: 'edit-cost-detail', component: SettlementApplyBgzEditCostDetailComponent },
  { path: 'edit-pay-detail', component: SettlementApplyBgzEditPayDetailComponent },
  { path: 'cost-type', data: { title: '费用类型' }, component: SettlementBgzCostTypeListComponent },
  { path: 'receivables-detail', component: SettlementBgzReceivablesDetailListComponent },
  { path: 'create-chargeback-detail', component: SettlementBgzApplyBgzCreateChargebackDetailComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettlementBgzRoutingModule { }
