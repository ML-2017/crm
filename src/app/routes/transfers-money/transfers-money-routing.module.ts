import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TransfersMoneyCustomerPaymentListComponent } from './customer-payment/list/list.component';
import { TransfersCustomerPaymentViewComponent } from './customer-payment/view/view.component';
import { TransfersMoneyTransferPaymentListComponent } from './transfer-payment/list/list.component';
import { TransfersPaymentViewComponent } from './transfer-payment/view/view.component';
import { TransfersMoneySalePaymentListComponent } from './sale-payment/list/list.component';
import { TransfersSalePaymentViewComponent } from './sale-payment/view/view.component';
import { TransfersMoneyGoodsMoneyTurnMarginListComponent } from './goods-money-turn-margin/list/list.component';
import { TransfersGoodsMoneyTurnMarginViewComponent } from './goods-money-turn-margin/view/view.component';
import { TransfersMoneyMarginTurnGoodsMoneyListComponent } from './margin-turn-goods-money/list/list.component';
import { TransfersMarginTurnGoodsMoneyViewComponent } from './margin-turn-goods-money/view/view.component';
import { TransfersMoneyRefundmentBailListComponent } from './refundment-bail/list/list.component';
import { TransfersRefundmentBailViewComponent } from './refundment-bail/view/view.component';
import { TransfersMoneyMarginTurnGoodsMoneyDetailListComponent } from './margin-turn-goods-money/detail-list/detail-list.component';
import { TransfersMoneySelectListQcListComponent } from './select-list/qc-list/qc-list.component';
import { TransfersMoneySelectListZkListComponent } from './select-list/zk-list/zk-list.component';
import { TransfersMoneyGoodsMoneyTurnMarginDetailListComponent } from './goods-money-turn-margin/detail-list/detail-list.component';
import { TransfersMoneyRefundmentBailDetailListComponent } from './refundment-bail/detail-list/detail-list.component';
import { TransfersMoneyTransferPaymentDetailListComponent } from './transfer-payment/detail-list/detail-list.component';
import { TransfersMoneySalePaymentDetailListComponent } from './sale-payment/detail-list/detail-list.component';
import { TransfersMoneyCustomerPaymentDetailListComponent } from './customer-payment/detail-list/detail-list.component';
import { TransfersMoneyTransferListComponent } from './transfer/list/list.component';

const routes: Routes = [
  { path: 'customer-payment', data: {title: '客户到款通知单' }, component: TransfersMoneyCustomerPaymentListComponent },
  { path: 'customer-payment/:id', data: {title: '客户到款通知-查看', reuse: true }, component: TransfersCustomerPaymentViewComponent },
  { path: 'transfer-payment', data: {title: '营销转款申请' }, component: TransfersMoneyTransferPaymentListComponent },
  { path: 'transfer-payment/:id', data: {title: '营销转款-查看', reuse: true }, component: TransfersPaymentViewComponent },
  { path: 'sale-payment', data: {title: '营销付款申请' }, component: TransfersMoneySalePaymentListComponent },
  { path: 'sale-payment/:id', data: {title: '营销付款-查看', reuse: true }, component: TransfersSalePaymentViewComponent },
  { path: 'money-turn-margin', data: {title: '货款转保证金申请' }, component: TransfersMoneyGoodsMoneyTurnMarginListComponent },
  { path: 'money-turn-margin/:id', data: {title: '货款转保证金-查看', reuse: true }, component: TransfersGoodsMoneyTurnMarginViewComponent },
  { path: 'margin-turn-money', data: {title: '保证金转货款申请' }, component: TransfersMoneyMarginTurnGoodsMoneyListComponent },
  { path: 'margin-turn-money/:id', data: {title: '保证金转货款-查看', reuse: true }, component: TransfersMarginTurnGoodsMoneyViewComponent },
  { path: 'refundmment-bail', data: {title: '保证金退款申请' }, component: TransfersMoneyRefundmentBailListComponent },
  { path: 'refundmment-bail/:id', data: {title: '保证金退款-查看', reuse: true }, component: TransfersRefundmentBailViewComponent },
  { path: 'detail-list', component: TransfersMoneyMarginTurnGoodsMoneyDetailListComponent },
  { path: 'qc-list', component: TransfersMoneySelectListQcListComponent },
  { path: 'zk-list', component: TransfersMoneySelectListZkListComponent },
  { path: 'detail-list', component: TransfersMoneyGoodsMoneyTurnMarginDetailListComponent },
  { path: 'detail-list', component: TransfersMoneyRefundmentBailDetailListComponent },
  { path: 'detail-list', component: TransfersMoneyTransferPaymentDetailListComponent },
  { path: 'detail-list', component: TransfersMoneySalePaymentDetailListComponent },
  { path: 'detail-list', component: TransfersMoneyCustomerPaymentDetailListComponent },
  { path: 'transfer', data: {title: '转款明细' }, component: TransfersMoneyTransferListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransfersMoneyRoutingModule { }
