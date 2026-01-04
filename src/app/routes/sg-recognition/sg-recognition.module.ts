import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { SgRecognitionRoutingModule } from './sg-recognition-routing.module';
import { payerManagementListComponent } from './payer-management/list/list.component';
import { payerManagementEditComponent } from './payer-management/edit/edit.component';
import { SgRecognitionAffirmFundListComponent } from './affirm-fund/list/list.component';
import { SgRecognitionAffirmFundEditmponent } from './affirm-fund/edit/edit.component';
import { SgRecognitionAffirmFundCorrectBankComponent } from './affirm-fund/correct-bank/correct-bank.component';
import { SgRecognitionAffirmFundViewComponent } from './affirm-fund/view/view.component';
import { SgRecognitionPaymentconfirmlistListListComponent } from './affirm-fund-list/list/list.component';
import { SgRecognitionBeginbalanceListComponent } from './beginbalance/list/list.component';
import { SgRecognitionBeginbalanceEditComponent } from './beginbalance/edit/edit.component';
import { SgRecognitionBeginbalanceRechargeEditComponent } from './beginbalance/recharge-edit/recharge-edit.component';
import { SgRecognitionBeginbalanceViewComponent } from './beginbalance/view/view.component';
import { SgTransfersMoneyTransferListComponent } from './transfer/list/list.component';
import { SgRecognitionTransferApplyListComponent } from './transfer-apply/list/list.component';
import { SgRecognitionBatchAffirmFundComponent } from './affirm-fund/batch-affirm-fund/batch-affirm-fund.component';
import { SgRecognitionAffirmFundEditDtlmponent } from './affirm-fund/edit-dtl/edit-dtl.component';
import { SgRecognitionRefundApplyListComponent } from './refund-apply/list/list.component';
import { SgRecognitionTransferApplyEditComponent } from './transfer-apply/edit/edit.component';
import { SgRecognitionRefundApplyEditComponent } from './refund-apply/edit/edit.component';
import { SgRecognitionTransferApplyViewComponent } from './transfer-apply/view/view.component';
import { SgRecognitionTransferApplyEditDtlComponent } from './transfer-apply/edit-dtl/edit-dtl.component';
import { SgRecognitionRefundApplyViewComponent } from './refund-apply/view/view.component';
import { SgRecognitionRefundApplyEditDtlComponent } from './refund-apply/edit-dtl/edit-dtl.component';
import { SgRecognitionTransferSgRefundApplyEditComponent } from './transfer/refund-edit/edit.component';
import { SgRecognitionTransferSgEditComponent } from './transfer/transfer-edit/edit.component';
import { TransfersKdkCheckSingle } from './check-single/kdk-check-single';
import { TransfersCheckSingle } from './check-single/check-single';
import { TransfersSgdkCheckSingle } from './check-single/sgdk-check-single';

const COMPONENTS = [payerManagementListComponent,
  SgRecognitionAffirmFundListComponent,
  SgRecognitionPaymentconfirmlistListListComponent,
  SgRecognitionBeginbalanceListComponent,
  SgTransfersMoneyTransferListComponent,
  SgRecognitionRefundApplyListComponent];
const COMPONENTS_NOROUNT = [payerManagementEditComponent,
  SgRecognitionAffirmFundEditmponent,
  SgRecognitionAffirmFundCorrectBankComponent,
  SgRecognitionAffirmFundViewComponent,
  SgRecognitionBeginbalanceEditComponent,
  SgRecognitionBeginbalanceRechargeEditComponent,
  SgRecognitionBeginbalanceViewComponent,
  SgRecognitionTransferApplyListComponent,
  SgRecognitionBatchAffirmFundComponent,
  SgRecognitionAffirmFundEditDtlmponent,
  SgRecognitionTransferApplyEditComponent,
  SgRecognitionRefundApplyEditComponent,
  SgRecognitionTransferApplyViewComponent,
  SgRecognitionTransferApplyEditDtlComponent,
  SgRecognitionRefundApplyViewComponent,
  SgRecognitionRefundApplyEditDtlComponent,
  SgRecognitionTransferSgRefundApplyEditComponent,
  SgRecognitionTransferSgEditComponent,
  TransfersKdkCheckSingle,
  TransfersCheckSingle,
  TransfersSgdkCheckSingle];

@NgModule({
  imports: [SharedModule, SgRecognitionRoutingModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class SgRecognitionModule { }
