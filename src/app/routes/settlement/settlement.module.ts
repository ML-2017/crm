import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { SettlementRoutingModule } from './settlement-routing.module';
import { SettlementApplyListComponent } from './apply/list/list.component';
import { SettlementApplyViewComponent } from './apply/view/view.component';
import { SettlementPayeeListComponent } from './payee/list/list.component';
import { SettlementPayeeEditComponent } from './payee/edit-pk/edit.component';
import { SettlementPayeeEditOAComponent } from './payee/edit-oa/edit.component';
import { SettlementMergeListComponent } from './merge/list/list.component';
import { SettlementRestListComponent } from './rest/list/list.component';
import { SettlementApplyEditComponent } from './apply/payee-form/payee-form.component';
import { SettlementRestLogListComponent } from './rest-log/list/list.component';
import { SettlementMergePayComponent } from './merge/pay/pay.component';
import { SettlementRestQueryRestComponent } from './rest/query-rest/query-rest.component';
import { SettlementApplyFlowListComponent } from './apply/flow-list/flow-list.component';
import { SettlementApplyRelevanceFlowComponent } from './apply/relevance-flow/relevance-flow.component';
import { SettlementApplyPayeeDetailListComponent } from './apply/payee-detail/list.component';
import { DiscountSumDetailListComponent } from '../discount/sum-detail/list/list.component';
import { DiscountSumDetailDiffFormComponent } from '../discount/sum-detail/diff-form/diff-form.component';
import { DiscountSumDetailCreateComponent } from '../discount/sum-detail/create/create.component';
import { SettlementApplyApplyDetailComponent } from './apply/apply-detail/apply-detail.component';
import { SettlementApplyApplyPayeeAllotComponent } from './apply/apply-payee-allot/apply-payee-allot.component';
import { SettlementApplyApplyUnsettledComponent } from './apply/apply-unsettled/apply-unsettled.component';
import { SettlementRestLogEditComponent } from './rest-log/edit/edit.component';
import { SettlementPayeeEditMergeComponent } from './payee/edit-merge/edit-merge.component';
import { SettlementAccountListComponent } from './account/list/list.component';
import { SettlementAccountPromoterListComponent } from './account/promoter/promoter.component';
import { SettlementAccountInvoiceListComponent } from './account/invoice/invoice.component';
import { SettlementAccountTerminalListComponent } from './account/terminal/terminal.component';
import { SettlementAccountPromoterTerminalDetailComponent } from './account/promoter-terminal-detail/promoter-terminal-detail.component';
import { SettlementAccountCheckFlowComponent } from './account/check-flow/check-flow.component';
import { SettlementAccountAddStatementComponent } from './account/add-statement/add-statement.component';
import { SettlementAccountFlowComponent } from './account/flow/flow.component';
import { SettlementAccountStatementAccountComponent } from './account/statement-account/statement-account.component';
import { SettlementApplyAccountAdjustPromotionalPricesComponent } from './account/adjust-promotional-prices/adjust-promotional-prices.component';
import { SettlementApplyAccountRelatedReturnComponent } from './account/related-return/related-return.component';
import { SettlementAccountBatchEditPointComponent } from './account/batch-edit-point/batch-edit-point.component';
import { SettlementAccountAffirmCostComponent } from './account/affirm-cost/affirm-cost.component';
import { SettlementApplyAccountPayeeDetailListComponent } from './account/payee-detail/list.component';
import { SettlementAccountFormComponent } from './account/payee-form/payee-form.component';
import { SettlementAccountBatchingDetailComponent } from './account/batching-detail/batching-detail.component';
import { SettlementAccountFlowSelectComponent } from './account/flow-select/flow-select.component';
import { SettlementApplyDeductionDiscountListComponent } from './apply/deduction-discount-list/list.component';
import { SettlementApplyDeductionDiscountEditComponent } from './apply/deduction-discount-edit/deduction-discount-edit.component';

const COMPONENTS = [
  SettlementApplyListComponent,
  SettlementPayeeListComponent,
  SettlementMergeListComponent,
  SettlementRestListComponent,
  SettlementRestLogListComponent,
  SettlementApplyFlowListComponent,
  SettlementApplyApplyDetailComponent,
  SettlementApplyApplyPayeeAllotComponent,
  SettlementApplyApplyUnsettledComponent,
  SettlementAccountListComponent,
  SettlementAccountPromoterListComponent,
  SettlementAccountInvoiceListComponent,
  SettlementAccountTerminalListComponent
];
const COMPONENTS_NOROUNT = [
  SettlementPayeeEditComponent,
  SettlementPayeeEditOAComponent,
  SettlementMergePayComponent,
  SettlementApplyEditComponent,
  SettlementApplyViewComponent,
  SettlementRestQueryRestComponent,
  SettlementApplyRelevanceFlowComponent,
  SettlementApplyPayeeDetailListComponent,
  DiscountSumDetailListComponent,
  DiscountSumDetailCreateComponent,
  SettlementRestLogEditComponent,
  DiscountSumDetailDiffFormComponent,
  SettlementPayeeEditMergeComponent,
  SettlementAccountPromoterTerminalDetailComponent,
  SettlementAccountCheckFlowComponent,
  SettlementAccountAddStatementComponent,
  SettlementAccountFlowComponent,
  SettlementAccountStatementAccountComponent,
  SettlementApplyAccountAdjustPromotionalPricesComponent,
  SettlementApplyAccountRelatedReturnComponent,
  SettlementAccountBatchEditPointComponent,
  SettlementAccountAffirmCostComponent,
  SettlementApplyAccountPayeeDetailListComponent,
  SettlementAccountFormComponent,
  SettlementAccountBatchingDetailComponent,
  SettlementAccountFlowSelectComponent,
  SettlementApplyDeductionDiscountListComponent,
  SettlementApplyDeductionDiscountEditComponent
];

@NgModule({
  imports: [
    SharedModule,
    SettlementRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class SettlementModule { }
