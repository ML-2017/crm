import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ObtainIntersetRateListComponent } from './interset-rate/list/list.component';
import { ObtainQuotaListComponent } from './quota/list/list.component';
import { ObtainQuotaBookListComponent } from './quota-book/list/list.component';
import { ObtainJzdlbListComponent } from './jzdlb/list/list.component';
import { ObtainJzdlbViewComponent } from './jzdlb/view/view.component';
import { ObtainHkdlbListComponent } from './hkdlb/list/list.component';
import { ObtainHkdlbViewComponent } from './hkdlb/view/view.component';
import { ObtainJzhkylbListComponent } from './jzhkylb/list/list.component';
import { ObtainJzhkhzbListComponent } from './jzhkhzb/list/list.component';
import { ObtainInterestDetailListComponent } from './interest-detail/list/list.component';
import { ObtainInterestCalculateListComponent } from './interest-calculate/list/list.component';
import { ObtainCustomerBalanceSheetListComponent } from './customer-balance-sheet/list/list.component';
import { ObtainFundBalanceListComponent } from './fund-balance/list/list.component';
import { ObtainStandingStockListComponent } from './standing-stock/list/list.component';
import { ObtainInterestFreeListComponent } from './interest-free/list/list.component';


const routes: Routes = [
  { path: 'interest-rate', data: { title: '计息利率维护' }, component: ObtainIntersetRateListComponent },
  { path: 'quota', data: { title: '借支额度申请' }, component: ObtainQuotaListComponent },
  { path: 'book', data: { title: '借支额度台账' }, component: ObtainQuotaBookListComponent },
  { path: 'jzdlb', data: { title: '借支单列表' }, component: ObtainJzdlbListComponent },
  { path: 'jzdlb/:id', data: { title: '借支单-查看', reuse: true }, component: ObtainJzdlbViewComponent },
  { path: 'hkdlb', data: { title: '还款单列表' }, component: ObtainHkdlbListComponent },
  { path: 'hkdlb/:id', data: { title: '还款单-查看', reuse: true }, component: ObtainHkdlbViewComponent },
  { path: 'jzhkylb', data: { title: '借支还款一览表' }, component: ObtainJzhkylbListComponent },
  { path: 'jzhkhzb', data: { title: '借支还款汇总表' }, component: ObtainJzhkhzbListComponent },
  { path: 'interest-detail', data: { title: '利息明细表' }, component: ObtainInterestDetailListComponent },
  { path: 'interest-calculate', data: { title: '利息计算' }, component: ObtainInterestCalculateListComponent },
  { path: 'customer-balance-sheet', data: { title: '业务员客户余额表' }, component: ObtainCustomerBalanceSheetListComponent },
  { path: 'fund-balance', data: { title: '资金余额表' }, component: ObtainFundBalanceListComponent },
  { path: 'standing-stock', data: { title: '现存量查询' }, component: ObtainStandingStockListComponent },
  { path: 'interest-free', data: { title: '免息额度录入' }, component: ObtainInterestFreeListComponent },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ObtainRoutingModule { }
