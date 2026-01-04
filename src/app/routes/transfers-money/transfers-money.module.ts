import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { TransfersMoneyRoutingModule } from './transfers-money-routing.module';
import { TransfersMoneyCustomerPaymentListComponent } from './customer-payment/list/list.component';
import { TransfersCustomerPaymentViewComponent } from './customer-payment/view/view.component';
import { TransfersMoneyCustomerPaymentEditComponent } from './customer-payment/edit/edit.component';
import { TransfersMoneyTransferPaymentListComponent } from './transfer-payment/list/list.component';
import { TransfersPaymentViewComponent } from './transfer-payment/view/view.component';
import { TransfersMoneyTransferPaymentEditComponent } from './transfer-payment/edit/edit.component';
import { TransfersMoneySalePaymentListComponent } from './sale-payment/list/list.component';
import { TransfersMoneySalePaymentEditComponent } from './sale-payment/edit/edit.component';
import { TransfersSalePaymentViewComponent } from './sale-payment/view/view.component';
import { TransfersMoneyGoodsMoneyTurnMarginListComponent } from './goods-money-turn-margin/list/list.component';
import { TransfersMoneyGoodsMoneyTurnMarginEditComponent } from './goods-money-turn-margin/edit/edit.component';
import { TransfersMoneyMarginTurnGoodsMoneyListComponent } from './margin-turn-goods-money/list/list.component';
import { TransfersGoodsMoneyTurnMarginViewComponent } from './goods-money-turn-margin/view/view.component';
import { TransfersMarginTurnGoodsMoneyViewComponent } from './margin-turn-goods-money/view/view.component';
import { TransfersMoneyRefundmentBailListComponent } from './refundment-bail/list/list.component';
import { TransfersRefundmentBailViewComponent } from './refundment-bail/view/view.component';
import { TransfersMoneyMarginTurnGoodsMoneyDetailListComponent } from './margin-turn-goods-money/detail-list/detail-list.component';
import { TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent } from './margin-turn-goods-money/detail-edit/detail-edit.component';
import { TransfersMoneySelectListCdListComponent } from './select-list/cd-list/cd-list.component';
import { TransfersMoneySelectListDhListComponent } from './select-list/dh-list/dh-list.component';
import { TransfersMoneySelectListQcListComponent } from './select-list/qc-list/qc-list.component';
import { TransfersMoneySelectListZkListComponent } from './select-list/zk-list/zk-list.component';
import { TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent } from './goods-money-turn-margin/detail-edit/detail-edit.component';
import { TransfersMoneyGoodsMoneyTurnMarginDetailListComponent } from './goods-money-turn-margin/detail-list/detail-list.component';
import { TransfersMoneyRefundmentBailDetailListComponent } from './refundment-bail/detail-list/detail-list.component';
import { TransfersMoneyRefundmentBailDetailEditComponent } from './refundment-bail/detail-edit/detail-edit.component';
import { TransfersMoneyTransferPaymentDetailListComponent } from './transfer-payment/detail-list/detail-list.component';
import { TransfersMoneyTransferPaymentDetailEditComponent } from './transfer-payment/detail-edit/detail-edit.component';
import { TransfersMoneySalePaymentDetailListComponent } from './sale-payment/detail-list/detail-list.component';
import { TransfersMoneySalePaymentDetailEditComponent } from './sale-payment/detail-edit/detail-edit.component';
import { TransfersMoneyCustomerPaymentDetailEditComponent } from './customer-payment/detail-edit/detail-edit.component';
import { TransfersMoneyCustomerPaymentDetailListComponent } from './customer-payment/detail-list/detail-list.component';
import { TransfersMoneyTransferListComponent } from './transfer/list/list.component';
import { TransfersMoneyTransferEditComponent } from './transfer/edit/edit.component';
import { TransfersCheckSingle } from './check-single/check-single';
import { TransfersKdkCheckSingle } from './check-single/kdk-check-single';
import { TransfersMoneyMarketingTransferComponent } from './marketing-transfer/marketing-transfer.component';

const COMPONENTS = [
  TransfersMoneyCustomerPaymentListComponent,
  TransfersMoneyTransferPaymentListComponent,
  TransfersMoneySalePaymentListComponent,
  TransfersMoneyGoodsMoneyTurnMarginListComponent,
  TransfersMoneyMarginTurnGoodsMoneyListComponent,
  TransfersMoneyRefundmentBailListComponent,
  TransfersMoneyMarginTurnGoodsMoneyDetailListComponent,
  TransfersMoneySelectListCdListComponent,
  TransfersMoneySelectListDhListComponent,
  TransfersMoneySelectListQcListComponent,
  TransfersMoneySelectListZkListComponent,
  TransfersMoneyGoodsMoneyTurnMarginDetailListComponent,
  TransfersMoneyRefundmentBailDetailListComponent,
  TransfersMoneyTransferPaymentDetailListComponent,
  TransfersMoneySalePaymentDetailListComponent,
  TransfersMoneyCustomerPaymentDetailListComponent,
  TransfersMoneyTransferListComponent];
const COMPONENTS_NOROUNT = [
  TransfersMoneyCustomerPaymentEditComponent,
  TransfersCustomerPaymentViewComponent,
  TransfersMoneyTransferPaymentEditComponent,
  TransfersMoneySalePaymentEditComponent,
  TransfersSalePaymentViewComponent,
  TransfersMoneyGoodsMoneyTurnMarginEditComponent,
  TransfersPaymentViewComponent,
  TransfersGoodsMoneyTurnMarginViewComponent,
  TransfersMarginTurnGoodsMoneyViewComponent,
  TransfersRefundmentBailViewComponent,
  TransfersMoneyMarginTurnGoodsMoneyDetailEditComponent,
  TransfersMoneySelectListCdListComponent,
  TransfersMoneySelectListDhListComponent,
  TransfersMoneySelectListQcListComponent,
  TransfersMoneyGoodsMoneyTurnMarginDetailEditComponent,
  TransfersMoneyRefundmentBailDetailEditComponent,
  TransfersMoneyTransferPaymentDetailEditComponent,
  TransfersMoneySalePaymentDetailEditComponent,
  TransfersMoneyCustomerPaymentDetailEditComponent,
  TransfersMoneyTransferEditComponent,
  TransfersCheckSingle,
  TransfersKdkCheckSingle,
  TransfersMoneyMarketingTransferComponent];

@NgModule({
  imports: [
    SharedModule,
    TransfersMoneyRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class TransfersMoneyModule { }
