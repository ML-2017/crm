import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { SettlementJcRoutingModule } from './settlement-jc-routing.module';
import { SettlementApplyJcClientTaskListComponent } from './client-task/list/list.component';
import { SettlementApplyJcClientTaskEditComponent } from './client-task/edit/edit.component';
import { SettlementApplyJcClientTaskViewComponent } from './client-task/view/view.component';
import { SettlementApplyJcClientTaskEditDtlComponent } from './client-task/edit-dtl/edit-dtl.component';
import { SettlementApplyJcClientTaskTerminalComponent } from './client-task/terminal/terminal.component';
import { SettlementApplyJcClientTaskTerminalEditComponent } from './client-task/terminal-edit/edit.component';
import { SettlementApplyJcStandingBookListComponent } from './standing-book/list/list.component';
import { SettlementApplyJcStandingBookDetailComponent } from './standing-book/detail/detail.component';
import { SettlementJcApplyListComponent } from './apply/list/list.component';
import { SettlementJcApplyListEditComponent } from './apply/edit/edit.component';
import { SettlementApplyViewComponent } from './apply/view/view.component';
import { SettlementApplyListEditMoneyComponent } from './apply/edit-money/edit.component';
import { SettlementApplyPayeeDetailListComponent } from './apply/payee-detail/list.component';
import { SettlementApplyEditComponent } from './apply/payee-form/payee-form.component';
import { SettlementApplyJcfFinalPaymentListComponent } from './final-payment/list/list.component';
import { SettlementApplyApplyDetailComponent } from './apply/apply-detail/list.component';
import { SettlementApplyApplyDetailFhdComponent } from './apply/apply-detail-fhd/list.component';
import { SettlementApplyDetailedListComponent } from './apply/detailed-list/edit.component';
import { SettlementApplyPayDetailComponent } from './apply/pay-detail/list.component';
import { SettlementApplyJcFinalPaymentDetailComponent } from './final-payment/detail/detail.component';
import { SettlementPayeeListComponent } from './payee/list/list.component';
import { SettlementPayeeEditComponent } from './payee/edit-pk/edit.component';
import { SettlementPayeeEditOAComponent } from './payee/edit-oa/edit.component';
import { SettlementPayeeEditMergeComponent } from './payee/edit-merge/edit-merge.component';
import { SettlementMergeListComponent } from './merge/list/list.component';
import { SettlementMergePayComponent } from './merge/pay/pay.component';
import { SettlementFinalPaymentEditComponent } from './final-payment/detail-edit/edit.component';
import { SettlementApplyJcClientTaskEditBatchComponent } from './client-task/edit-batch/edit-batch.component';


const COMPONENTS = [
  SettlementApplyJcClientTaskListComponent,
  SettlementApplyJcStandingBookListComponent,
  SettlementJcApplyListComponent,
  SettlementApplyJcfFinalPaymentListComponent,
  SettlementPayeeListComponent,
  SettlementMergeListComponent
];
const COMPONENTS_NOROUNT = [
  SettlementApplyJcClientTaskEditComponent,
  SettlementApplyJcClientTaskViewComponent,
  SettlementApplyJcClientTaskEditDtlComponent,
  SettlementApplyJcClientTaskTerminalComponent,
  SettlementApplyJcClientTaskTerminalEditComponent,
  SettlementApplyJcStandingBookDetailComponent,
  SettlementJcApplyListEditComponent,
  SettlementApplyListEditMoneyComponent,
  SettlementApplyViewComponent,
  SettlementApplyPayeeDetailListComponent,
  SettlementApplyEditComponent,
  SettlementApplyApplyDetailComponent,
  SettlementApplyApplyDetailFhdComponent,
  SettlementApplyDetailedListComponent,
  SettlementApplyPayDetailComponent,
  SettlementApplyJcFinalPaymentDetailComponent,
  SettlementPayeeEditComponent,
  SettlementPayeeEditOAComponent,
  SettlementPayeeEditMergeComponent,
  SettlementMergePayComponent,
  SettlementFinalPaymentEditComponent,
  SettlementApplyJcClientTaskEditBatchComponent
];

@NgModule({
  imports: [
    SharedModule,
    SettlementJcRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class SettlementJcModule { }
