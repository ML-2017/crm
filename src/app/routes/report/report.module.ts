import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { ReportRoutingModule } from './report-routing.module';
import { ReportSaleReqDetailListComponent } from './saleReqDetail/list/list.component';
import { ReportVisitMonthListComponent } from './visitMonth/list/list.component';
import { ReportVisitWeekListComponent } from './visitWeek/list/list.component';
import { ReportPostListComponent } from './post/list/list.component';
import { ReportSaleRecordDetailListComponent } from './saleRecordDetail/list/list.component';
import { ReportYjsmxbListComponent } from './yjsmxb/list/list.component';
import { ReportFhdhkjsbListComponent } from './fhdhkjsb/list/list.component';
import { ReportSendoutListComponent } from './sendout/list/list.component';
import { ReportMailingInfoListComponent } from './mailing-info/list/list.component';
import { PostMailingInfoViewComponent } from './mailing-info/view/view.component';
import { ReportCostsummaryListComponent } from './costsummary/list/list.component';
import { ReportSaleagreementDetailComponent } from './saleagreement-detail/saleagreement-detail.component';
import { ReportFhdhxDetailComponent } from './fhdhx-detail/fhdhx-detail.component';
import { ReportInvoiceDiscountDetailListComponent } from './invoiceDiscount-detail/list/list.component';
import { ReportPaymentDetailListComponent } from './payment-detail/list/list.component';
import { ReportCdPoundageDetailListComponent } from './cd-poundage-detail/list/list.component';
import { ReportCostDetailListComponent } from './cost-detail/list/list.component';
import { ReportShouldSettleDetailListComponent } from './should-settle-detail/list/list.component';
import { ReportFinishsettleDetailListComponent } from './finish-settle-detail/list/list.component';
import { ReportAccrualListComponent } from './accrual/list/list.component';
import { ReportWagesListComponent } from './wages/list/list.component';
import { ReportWagesDtlComponent } from './wages/dtl/dtl.component';
import { ReportAccrualDtlComponent } from './accrual/dtl/dtl.component';
import { ReportAccrualExportComponent } from './accrual/export/export.component';
import { ReportWagesExportComponent } from './wages/export/export.component';
import { ReportComponentsMonthSearchComponent } from './components/month-search/month-search.component';
import { ReportAccrualDtlModalComponent } from './accrual/dtl-modal/dtl-modal.component';
import { ReportAccrualDtlTableComponent } from './accrual/dtl-table/dtl-table.component';
import { ReportCommerceStockListComponent } from './commerce-stock/list/list.component';
import { ReportDispatchCloseFormComponent } from './dispatch-close-form/list/list.component';
import { ReportDispatchScoreFormComponent } from './dispatch-score-form/list/list.component';
import { ReportYjsmxbjcListComponent } from './yjsmxbjc/list/list.component';
import { ReportFhdhkjsbjcListComponent } from './fhdhkjsbjc/list/list.component';
import { ReportFundBalanceListComponent } from './fund-balance/list/list.component';
import { ReportZjyebAdvancedQueryComponent } from './fund-balance/advanced-query/advanced-query.component';
import { ReportHkhxDetailComponent } from './hkhx-detail/list/list.component';
import { ReportSaleReqDetailStairListComponent } from './sale-req-detail-stair/list/list.component';
import { ReportAccountForSalesListComponent } from './accountForSales/list/list.component';

const COMPONENTS = [
  ReportSaleReqDetailListComponent,
  ReportVisitMonthListComponent,
  ReportVisitWeekListComponent,
  ReportPostListComponent,
  ReportSaleRecordDetailListComponent,
  ReportYjsmxbListComponent,
  ReportFhdhkjsbListComponent,
  ReportSendoutListComponent,
  ReportMailingInfoListComponent,
  PostMailingInfoViewComponent,
  ReportCostsummaryListComponent,
  ReportSaleagreementDetailComponent,
  ReportFhdhxDetailComponent,
  ReportInvoiceDiscountDetailListComponent,
  ReportPaymentDetailListComponent,
  ReportCdPoundageDetailListComponent,
  ReportCostDetailListComponent,
  ReportShouldSettleDetailListComponent,
  ReportFinishsettleDetailListComponent,
  ReportAccrualListComponent,
  ReportWagesListComponent,
  ReportWagesDtlComponent,
  ReportAccrualDtlComponent,
  ReportComponentsMonthSearchComponent,
  ReportAccrualDtlTableComponent,
  ReportCommerceStockListComponent,
  ReportDispatchCloseFormComponent,
  ReportDispatchScoreFormComponent,
  ReportYjsmxbjcListComponent,
  ReportFhdhkjsbjcListComponent,
  ReportFundBalanceListComponent,
  ReportHkhxDetailComponent,
  ReportSaleReqDetailStairListComponent,
  ReportAccountForSalesListComponent
];
const COMPONENTS_NOROUNT = [
  PostMailingInfoViewComponent,
  ReportAccrualExportComponent,
  ReportWagesExportComponent,
  ReportAccrualDtlModalComponent,
  ReportZjyebAdvancedQueryComponent
];

@NgModule({
  imports: [
    SharedModule,
    ReportRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class ReportModule { }
