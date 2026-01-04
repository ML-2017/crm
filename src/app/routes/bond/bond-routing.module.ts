import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BondListListComponent } from './list/list/list.component';
import { BondListDtlListComponent } from './list/dtl-list/dtl-list.component';
import { BondAccountsDetailListComponent } from './accounts-detail/list/list.component';
import { BondGSDetailListComponent } from './gs-detail/list/list.component';

const routes: Routes = [
  { path: 'list', data: {title: '推广保证金' }, component: BondListListComponent },
  { path: 'dtl-list', data: {title: '推广保证金明细' }, component: BondListDtlListComponent },
  { path: 'accounts-detail', data: {title: '推广保证金台账' }, component: BondAccountsDetailListComponent },
  { path: 'gs-detail', data: {title: 'GS明细表' }, component: BondGSDetailListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BondRoutingModule { }
