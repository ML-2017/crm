import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { RecognitionRoutingModule } from './recognition-routing.module';
import { RecognitionPaymentconfirmListComponent } from './paymentconfirm/list/list.component';
import { RecognitionPaymentconfirmEditComponent } from './paymentconfirm/edit/edit.component';
import { RecognitionPaymentconfirmCorrectBankComponent } from './paymentconfirm/correct-bank/correct-bank.component';
import { RecognitionHkhxListComponent } from './hkhx/list/list.component';
import { RecognitionBeginbalanceListComponent } from './beginbalance/list/list.component';
import { RecognitionBeginbalanceEditComponent } from './beginbalance/edit/edit.component';
import { RecognitionHonorcheckListComponent } from './honorcheck/list/list.component';
import { RecognitionHonorcheckEditComponent } from './honorcheck/edit/edit.component';
import { RecognitionPaymentconfirmlistListComponent } from './paymentconfirmitem/list/list.component';
import { RecognitionHonorcheckitemListComponent } from './honorcheckitem/list/list.component';
import { RecognitionReportXclbbListComponent } from './reportXclbb/list/list.component';
import { RecognitionJzdlbListComponent } from './jzdlb/list/list.component';
import { RecognitionZjyebListComponent } from './zjyeb/list/list.component';
import { RecognitionPaymentconfirmlistEditComponent } from './paymentconfirmitem/edit/edit.component';
import { RecognitionHonorcheckitemEditComponent } from './honorcheckitem/edit/edit.component';
import { RecognitionHonorcheckViewComponent } from './honorcheck/view/view.component';
import { RecognitionPaymentconfirmViewComponent } from './paymentconfirm/view/view.component';
import { RecognitionBeginbalanceRechargeEditComponent } from './beginbalance/recharge-edit/recharge-edit.component';
import { RecognitionBeginbalanceViewComponent } from './beginbalance/view/view.component';
import { RecognitionZjyebAdvancedQueryComponent } from './zjyeb/advanced-query/advanced-query.component';
import { RecognitionHonorcheckitemEditBatchComponent } from './honorcheckitem/edit-batch/edit-batch.component';
import { RecognitionPaymentconfirmitemEditBatchComponent } from './paymentconfirmitem/edit-batch/edit-batch.component';
import { RecognitionHkhxEditTimeComponent } from './hkhx/edit-time/edit-time.component';
import { RecognitionHkhxEditComponent } from './hkhx/edit/edit.component';
import { TransfersKdkCheckSingle } from './check-single/kdk-check-single';

const COMPONENTS = [
  RecognitionPaymentconfirmListComponent,
  RecognitionHkhxListComponent,
  RecognitionBeginbalanceListComponent,
  RecognitionHonorcheckListComponent,
  RecognitionPaymentconfirmlistListComponent,
  RecognitionHonorcheckitemListComponent,
  RecognitionReportXclbbListComponent,
  // RecognitionPaymentconfirmlistEditComponent,
  RecognitionJzdlbListComponent,
  RecognitionZjyebListComponent];
const COMPONENTS_NOROUNT = [
  RecognitionBeginbalanceEditComponent,
  RecognitionPaymentconfirmlistEditComponent,
  RecognitionHonorcheckitemEditComponent,
  RecognitionHonorcheckViewComponent,
  RecognitionPaymentconfirmViewComponent,
  RecognitionBeginbalanceRechargeEditComponent,
  RecognitionBeginbalanceViewComponent,
  RecognitionZjyebAdvancedQueryComponent,
  RecognitionHonorcheckitemEditBatchComponent,
  RecognitionPaymentconfirmitemEditBatchComponent,
  RecognitionHkhxEditTimeComponent,
  RecognitionHkhxEditComponent,
  RecognitionHonorcheckEditComponent,
  RecognitionPaymentconfirmEditComponent,
  RecognitionPaymentconfirmCorrectBankComponent,
  TransfersKdkCheckSingle];

@NgModule({
  imports: [
    SharedModule,
    RecognitionRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class RecognitionModule { }
