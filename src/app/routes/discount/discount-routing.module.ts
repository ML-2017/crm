import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DiscountSumListComponent } from './sum/list/list.component';
import { DiscountSumViewComponent } from './sum/view/view.component';
import { DiscountSaleBookListComponent } from './sale-book/list/list.component';
import { DiscountHospitalReservationListComponent } from "./hospital-reservation/list/list.component";
import { DiscountSaleBookDetailTableListComponent } from './sale-book-detail/list/list.component';
import { DiscountGenerateTicketBargainListComponent } from './generate-ticket-bargain/list/list.component';
import { DiscountGenerateTicketStockListComponent } from './generate-ticket-stock/list/list.component';
import { DiscountTicketDiscountLedgerListComponent } from './ticket-discount-ledger/list/list.component';
import { DiscountTicketDiscountDetailsPriceListComponent } from './ticket-discount-details-price/list/list.component';
import { DiscountTicketDiscountDetailsStockListComponent } from './ticket-discount-details-stock/list/list.component';

const routes: Routes = [
  { path: 'sum', data: { title: '医院预留' }, component: DiscountSumListComponent },
  { path: 'sum/:id', data: { title: '医院预留查看', reuse: true }, component: DiscountSumViewComponent },
  { path: 'sale-book', data: { title: '销售折扣台账' }, component: DiscountSaleBookListComponent },
  { path: 'hospital-reservation', data: { title: '医院预留明细表' }, component: DiscountHospitalReservationListComponent },
  { path: 'sale-book-detail', data: { title: '销售折扣明细表' }, component: DiscountSaleBookDetailTableListComponent },
  { path: 'generate-ticket-bargain', data: { title: '生成票折(议价)' }, component: DiscountGenerateTicketBargainListComponent },
  { path: 'generate-ticket-stock', data: { title: '生成票折(补差)' }, component: DiscountGenerateTicketStockListComponent },
  { path: 'ticket-discount-ledger', data: { title: '票折台账' }, component: DiscountTicketDiscountLedgerListComponent },
  { path: 'ticket-discount-details-price', data: { title: '票折明细(议价)' }, component: DiscountTicketDiscountDetailsPriceListComponent },
  { path: 'ticket-discount-details-stock', data: { title: '票折明细(补差)' }, component: DiscountTicketDiscountDetailsStockListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DiscountRoutingModule { }
