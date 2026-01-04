import { NgModule } from '@angular/core';
import { QRCodeModule } from 'angular2-qrcode';
import { SharedModule } from '@shared/shared.module';
import { RouteRoutingModule } from './routes-routing.module';
import { MarketingModule } from './marketing/marketing.module';
import { SettlementModule } from './settlement/settlement.module';
import { SettlementJcModule } from './settlement-jc/settlement-jc.module';
import { BondModule } from './bond/bond.module';
import { RecognitionModule } from './recognition/recognition.module';
import { TransfersMoneyModule } from './transfers-money/transfers-money.module';
import { FleeingGoodsModule } from './fleeing-goods/fleeing-goods.module';

// dashboard pages
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardAgreementComponent } from './dashboard/component/agreement/agreement.component';
import { DashboardObtainComponent } from './dashboard/component/obtain/obtain.component';
import { DashboardLicenseComponent } from './dashboard/component/license/license.component';
import { SalesAnalysisComponent } from './sales-analysis/sales-analysis.component';
// passport pages
import { UserLoginComponent } from './passport/login/login.component';
import { UserRegisterComponent } from './passport/register/register.component';
import { UserRegisterResultComponent } from './passport/register-result/register-result.component';
// single pages
import { CallbackComponent } from './callback/callback.component';
import { UserLockComponent } from './passport/lock/lock.component';
import { Exception403Component } from './exception/403.component';
import { Exception404Component } from './exception/404.component';
import { Exception500Component } from './exception/500.component';
// edit
import { MarketingCustomerContactEditComponent } from './marketing/customer-contact/edit/edit.component'; // 客户联系人
import { MarketingVisitEditComponent } from './marketing/visit/edit/edit.component'; // 客户商机
import { MarketingPricereqEditComponent } from './marketing/pricereq/edit/edit.component'; // 价格申请
import { MarketingSaleagreementEditComponent } from './marketing/saleagreement/edit/edit.component'; // 销售协议
import { MarketingSalereqEditComponent } from './marketing/salereq/edit/edit.component'; // 销售申请
import { MarketingSalereqStatementEditComponent } from './marketing/salereq/statement-edit/statement-edit.component'; // 销售申请
import { MarketingSalerecordEditComponent } from './marketing/salerecord/edit/edit.component'; // 备案申请
import { MarketingSalerecordTransferComponent } from './marketing/salerecord/business-transfer/business-transfer.component'; // 备案申请
import { MarketingDrugstorenetEditComponent } from './marketing/drugstorenet/edit/edit.component'; // 药店网络
import { MarketingHospitalnetEditComponent } from './marketing/hospitalnet/edit/edit.component'; // 医院网络
import { MarketingPostEditComponent } from './marketing/post/edit/edit.component'; // 快递信息
import { SettlementApplyListEditComponent } from './settlement/apply/edit/edit.component'; // 结算申请
import { TransfersMoneyRefundmentBailEditComponent } from './transfers-money/refundment-bail/edit/edit.component'; // 保证金退款
import { TransfersMoneyMarginTurnGoodsMoneyEditComponent } from './transfers-money/margin-turn-goods-money/edit/edit.component'; // 保证金转货款

// settlement apply view
import { SettlementApplyDetailedListComponent } from './settlement/apply/detailed-list/detailed-list.component';
import { SettlementApplyDetailedEditComponent } from './settlement/apply/detailed-edit/detailed-edit.component';
// marketing print
import { PrintComponent } from './marketing/salereq/print/print.component';
// marketing print-contract
import { PrintContractComponent } from './marketing/salereq/print-contract/print.component';
// 附件上传
import { AttachUploadComponent } from './other/attach/upload/upload.component';
// 票折
import { DiscountSumEditDtlComponent } from './discount/sum/edit-dtl/edit-dtl.component';
// 系统维护日志查看
import { OtherArticleViewComponent } from './other/article/view/view.component';

import { TransfersMoneySalePaymentEditComponent } from './transfers-money/sale-payment/recognition-edit/recognition-edit.component';
import { TransfersMoneyCustomerPaymentRecognitionEditComponent } from './transfers-money/customer-payment/recognition-edit/recognition-edit.component';
import { TransfersMoneyRefundmentBailRecognitionEditComponent } from './transfers-money/refundment-bail/recognition-edit/recognition-edit.component';
import { TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent } from './transfers-money/goods-money-turn-margin/recognition-edit/recognition-edit.component';
import { TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent } from './transfers-money/margin-turn-goods-money/recognition-edit/recognition-edit.component';

import { ObtainFundBalanceDetailComponent } from './obtain/fund-balance/fund-balance-detail/detail.component';

import { FleeingGoodsDisposeUntreatedFleeingGoodsListComponent } from './fleeing-goods/dispose/untreated-fleeing-goods/list.component';
import { LogisticsManagementLogisticsTagsEditComponent } from './logistics-management/logistics-tags/edit/edit.component';

const COMPONENTS = [
  DashboardComponent,
  SalesAnalysisComponent,
  // passport pages
  UserLoginComponent,
  UserRegisterComponent,
  UserRegisterResultComponent,
  // single pages
  CallbackComponent,
  UserLockComponent,
  Exception403Component,
  Exception404Component,
  Exception500Component,
];
const COMPONENTS_NOROUNT = [
  MarketingCustomerContactEditComponent,
  MarketingVisitEditComponent,
  MarketingPricereqEditComponent,
  MarketingSalerecordEditComponent,
  MarketingSalerecordTransferComponent,
  MarketingSaleagreementEditComponent,
  MarketingSalereqEditComponent,
  MarketingSalereqStatementEditComponent,
  MarketingDrugstorenetEditComponent,
  MarketingHospitalnetEditComponent,
  MarketingPostEditComponent,
  SettlementApplyListEditComponent,
  SettlementApplyDetailedListComponent,
  SettlementApplyDetailedEditComponent,
  PrintComponent,
  PrintContractComponent,
  AttachUploadComponent,
  DiscountSumEditDtlComponent,
  OtherArticleViewComponent,
  TransfersMoneyRefundmentBailEditComponent,
  TransfersMoneyMarginTurnGoodsMoneyEditComponent,
  TransfersMoneySalePaymentEditComponent,
  TransfersMoneyCustomerPaymentRecognitionEditComponent,
  TransfersMoneyRefundmentBailRecognitionEditComponent,
  TransfersMoneyGoodsMoneyTurnMarginRecognitionEditComponent,
  TransfersMoneyMarginTurnGoodsMoneyRecognitionEditComponent,
  DashboardAgreementComponent,
  DashboardObtainComponent,
  DashboardLicenseComponent,
  ObtainFundBalanceDetailComponent,
  FleeingGoodsDisposeUntreatedFleeingGoodsListComponent,
  LogisticsManagementLogisticsTagsEditComponent
];

@NgModule({
  imports: [
    SharedModule,
    MarketingModule,
    SettlementModule,
    SettlementJcModule,
    BondModule,
    RecognitionModule,
    TransfersMoneyModule,
    RouteRoutingModule,
    QRCodeModule,
    FleeingGoodsModule
  ],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class RoutesModule { }
