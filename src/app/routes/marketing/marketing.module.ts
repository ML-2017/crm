import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { MarketingRoutingModule } from './marketing-routing.module';
import { MarketingCustomerContactComponent } from './customer-contact/list/customer-contact.component';
import { MarketingVisitComponent } from './visit/list/visit.component';
import { MarketingPricereqComponent } from './pricereq/list/pricereq.component';
import { MarketingViewComponent } from './pricereq/view/view.component';
import { MarketingVisitViewComponent } from './visit/view/view.component';
import { MarketingPriceListComponent } from './price/list/list.component';
import { MarketingPriceViewComponent } from './price/view/view.component';
import { MarketingSalereqListComponent } from './salereq/list/list.component';
import { MarketingSalereqViewComponent } from './salereq/view/view.component';
import { MarketingSalerecordAgreementEditComponent } from './salerecord/agreement-edit/agreement-edit.component';
import { MarketingSaleagreementListComponent } from './saleagreement/list/list.component';
import { MarketingSaleagreementViewComponent } from './saleagreement/view/view.component';
import { MarketingDrugstorenetListComponent } from './drugstorenet/list/list.component';
import { MarketingHospitalnetListComponent } from './hospitalnet/list/list.component';
import { MarketingPostListComponent } from './post/list/list.component';
import { MarketingSalerecordListComponent } from './salerecord/list/list.component';
import { MarketingSalerecordViewComponent } from './salerecord/view/view.component';
// import { MarketingSalerecordTransferComponent } from './salerecord/business-transfer/business-transfer.component';
import { MarketingPostViewComponent } from './post/view/view.component';
import { MarketingSalereqDetailEditComponent } from './salereq/detail-edit/detail-edit.component';
import { MarketingSalerecordDetailEditComponent } from './salerecord/detail-edit/detail-edit.component';
import { MarketingInvoiceListComponent } from './invoice/list/list.component';
import { MarketingSalerecordPayeeEditComponent } from './salerecord/payee-edit/payee-edit.component';
import { MarketingInvoiceHxComponent } from './invoice/hx/hx.component';
import { MarketingSalereqHxComponent } from './salereq/hx/hx.component';
import { MarketingInvoiceCloseRecordComponent } from './invoice/close-record/close-record.component';
import { MarketingInvoiceHxRecordComponent } from './invoice/hx-record/hx-record.component';
import { MarketingSaleagreementEditDtlComponent } from './saleagreement/edit-dtl/edit-dtl.component';
import { MarketingInvoiceGenerateFhdComponent } from './invoice/generate-fhd/generate-fhd.component';
import { MarketingSalerecordDetailListComponent } from './salerecord/detail-list/detail-list.component';
import { MarketingInvoiceCloseQuantityComponent } from './invoice/close-quantity/close-quantity.component';
import { MarketingSaleagreementBatchEditDtlComponent } from './saleagreement/batch-edit-dtl/batch-edit-dtl.component';
import { MarketingSaleagreementPriceGoodsDtlComponent } from './saleagreement/price-goods-dtl/price-goods-dtl.component';
import { MarketingInvoiceValueAdjustComponent } from './invoice/value-adjust/value-adjust.component';
import { MarketingInvoiceValueAdjustListComponent } from './invoice/value-adjust-list/value-adjust-list.component';
import { MarketingSalereqDetailListComponent } from './salereq/detail-list/detail-list.component';
import { MarketingSalerecordPartnerEditComponent } from './salerecord/partner-edit/partner-edit.component';
import { MarketingSalerecordDisabledPayeeComponent } from './salerecord/disabled-payee/disabled-payee.component';
import { MarketingSalereqEditDtlBondComponent } from './salereq/edit-dtl-bond/edit-dtl-bond.component';
import { MarketingSalerecordTerminalsModalComponent } from './salerecord/terminals-modal/terminals-modal.component';
import { MarketingSalereqEditFlowStateComponent } from './salereq/edit-flow-state/edit-flow-state.component';
import { MarketingSalerecordQuerySalerecordPayeeComponent } from './salerecord/query-salerecord-payee/query-salerecord-payee.component';
import { MarketingInvoiceEditComponent } from './invoice/edit/edit.component';
import { MarketingSalerecordPromoterChangeListComponent } from './salerecord/promoter-change-list/promoter-change-list.component';
import { MarketingSalerecordPromoterRepeatListComponent } from './salerecord/promoter-repeat-list/promoter-repeat-list.component';
import { MarketingSalerecordPromoterNamesListComponent } from './salerecord/promoter-names-list/promoter-names-list.component';
import { MarketingSalerecordPromoterMobilesListComponent } from './salerecord/promoter-mobiles-list/promoter-mobiles-list.component';
import { MarketingSalerecordPromoterOperationListComponent } from './salerecord/promoter-operation-list/promoter-operation-list.component';
import { MarketingReceiptListComponent } from './receipt/list/list.component';
import { MarketingInvoiceReceiptListComponent } from './invoice/receipt-list/receipt-list.component';
import { MarketingSaleagreementMothTaskComponent } from './saleagreement/moth-task/moth-task.component';
import { MarketingSaleagreementQuarterProgressComponent } from './saleagreement/quarter-progress/quarter-progress.component';
import { MarketingSalereqEditProvisAgreementComponent } from './salereq/edit-provis-agreement/edit-provis-agreement.component';
import { MarketingSaleagreementEditHospitalQuarterComponent } from './saleagreement/edit-hospital-quarter/edit-hospital-quarter.component';
import { MarketingSaleagreementHospitalQuarterComponent } from './saleagreement/hospital-quarter/hospital-quarter.component';
import { MarketingSaleagreementHospitalPromoteComponent } from './saleagreement/hospital-promote/hospital-promote.component';
// 新增收款人重复数据PX
import { MarketingSalerecordPromoterPayeeListComponent } from './salerecord/promoter-payee-list/promoter-payee-list.component';
// 新增终端备案PX
import { MarketingSalerecordPromoterPutRecordsComponent } from './salerecord/promoter-put-records/promoter-put-records.component';
import { MarketingInvoiceBorrowTicketComponent } from './invoice/borrow-ticket/borrow-ticket.component';
import { DeployComponent } from './salereq/deploy/deploy.component';
import { MarketingSalereqHxDataComponent } from './salereq/hx-data/hx-data.component';
import { MarketingSalereqBatchSelectComponent } from './salereq/batch-select/batch-select.component'; // 销售申请
import { MarketingSalereqEditQuantityComponent } from './salereq/edit-quantity/edit-quantity.component';
import { MarketingSalereqRepaymentListComponent } from './salereq/repayment/repayment-list.component';
import { MarketingInvoiceJzpzGenerateComponent } from './invoice/jzpz-generate/jzpz-generate.component';
import { MarketingSalereqYsbOrderComponent } from './salereq/ysb-order/ysb-order.component';
import { MarketingSalereqDetailCodeComponent } from './salereq/detail-code/detail-code.component';
import { MarketingSalereqSalesReturnCodeComponent } from './salereq/sales-return-code/sales-return-code.component';
import { MarketingCustomerContactChangeLogComponent } from './customer-contact/change-log/change-log.component';
import { MarketingUnderwritingTaskComponent } from './underwriting-task/list/underwriting-task.component';
import { MarketingUnderwritingTaskEditComponent } from './underwriting-task/edit/edit.component';
import { MarketingUnderwritingTaskViewComponent } from './underwriting-task/view/view.component';
import { MarketingUnderwritingTaskDtlEditComponent } from './underwriting-task/task-dtl-edit/task-dtl-edit.component';
import { MarketingUnderwritingTaskDeliveryDtlComponent } from './underwriting-task/delivery-dtl/delivery-dtl.component';
import { MarketingBorrowingAgreementComponent } from './borrowing-agreement/list/list.component';
import { MarketingBorrowingAgreementAdjustmentComponent } from './borrowing-agreement/adjustment/adjustment.component';
import { MarketingBorrowingAgreementEditComponent } from './borrowing-agreement/edit/edit.component';
import { MarketingPricePriceAdjustmentComponent } from './price/price-adjustment/price-adjustment.component';
import { MarketingPriceAdjustmentLogComponent } from './price/price-adjustment-log/price-adjustment-log.component';
import { MarketingPriceScopeDataComponent } from './price/scope-data/scope-data.component';
import { MarketingPriceAffectDataComponent } from './price/affect-data/affect-data.component';
import { MarketingSalereqDiscountDetailComponent } from './salereq/discount-detail/discount-detail.component';
import { MarketingSalereqDiscountAddComponent } from './salereq/discount-add/discount-add.component';
import { MarketingUnderwritingTaskCancelComponent } from './underwriting-task/cancel/cancel.component';
import { MarketingSalerecordPriceAdjustmentComponent } from './salerecord/price-adjustment/price-adjustment.component';
import { MarketingSalerecordPriceAdjustmentLogComponent } from './salerecord/price-adjustment-log/price-adjustment-log.component';
import { MarketingSalereqOrderOccupancyListComponent } from './salereq/order-occupancy-list/order-occupancy-list.component';
import { MarketingSaleagreementDeliveryDetailComponent } from './saleagreement/delivery-detail/delivery-detail.component';
import { MarketingEcommerceOrderComponent } from './e-commerce-order/list/list.component';
import { MarketingSalereqDispatchListComponent } from './salereq/dispatch-list/dispatch-list.component';
import { MarketingSalereqFhdBatchSelectComponent } from './salereq/fhd-batch-select/fhd-batch-select.component';
import { MarketingSalereqGoodsAwaitingReturnListComponent } from './salereq/goods-awaiting-return/list.component';
import { MarketingShipAddressListComponent } from './ship-address/list/list.component';
import { MarketingShipAddressEditComponent } from './ship-address/edit/edit.component';
import { MarketingSalereqEditWarehouseAddressComponent } from './salereq/edit-warehouse-address/edit.component';

const COMPONENTS = [
  MarketingCustomerContactComponent,
  MarketingVisitComponent,
  MarketingPricereqComponent,
  MarketingPriceListComponent,
  MarketingSalereqListComponent,
  MarketingSaleagreementListComponent,
  MarketingDrugstorenetListComponent,
  MarketingHospitalnetListComponent,
  MarketingPostListComponent,
  MarketingSalerecordListComponent,
  MarketingSalerecordViewComponent,
  // MarketingSalerecordTransferComponent,
  MarketingInvoiceListComponent,
  MarketingSalerecordAgreementEditComponent,
  MarketingSaleagreementEditDtlComponent,
  MarketingInvoiceHxComponent,
  MarketingSalereqHxComponent,
  MarketingInvoiceValueAdjustListComponent,
  MarketingSalereqDetailListComponent,
  MarketingSalerecordPromoterChangeListComponent,
  MarketingSalerecordPromoterRepeatListComponent,
  MarketingSalerecordPromoterNamesListComponent,
  MarketingSalerecordPromoterPayeeListComponent,
  MarketingSalerecordPromoterMobilesListComponent,
  MarketingSalerecordPromoterOperationListComponent,
  MarketingReceiptListComponent,
  MarketingSalerecordPromoterPutRecordsComponent,
  MarketingUnderwritingTaskComponent,
  MarketingBorrowingAgreementComponent,
  MarketingEcommerceOrderComponent,
  MarketingShipAddressListComponent,
];
const COMPONENTS_NOROUNT = [
  MarketingVisitViewComponent,
  MarketingPriceViewComponent,
  MarketingViewComponent,
  MarketingSalereqViewComponent,
  MarketingSaleagreementViewComponent,
  MarketingPostViewComponent,
  MarketingSalereqDetailEditComponent,
  MarketingSalerecordDetailEditComponent,
  MarketingSalerecordAgreementEditComponent,
  MarketingSalerecordPayeeEditComponent,
  MarketingInvoiceCloseRecordComponent,
  MarketingInvoiceHxRecordComponent,
  MarketingSaleagreementEditDtlComponent,
  MarketingInvoiceGenerateFhdComponent,
  MarketingSalerecordDetailListComponent,
  MarketingInvoiceCloseQuantityComponent,
  MarketingSaleagreementBatchEditDtlComponent,
  MarketingSaleagreementPriceGoodsDtlComponent,
  MarketingInvoiceValueAdjustComponent,
  MarketingSalerecordPartnerEditComponent,
  MarketingSalerecordDisabledPayeeComponent,
  MarketingSalereqEditDtlBondComponent,
  MarketingSalerecordTerminalsModalComponent,
  MarketingSalereqEditFlowStateComponent,
  MarketingSalerecordQuerySalerecordPayeeComponent,
  MarketingInvoiceEditComponent,
  MarketingInvoiceReceiptListComponent,
  MarketingSaleagreementMothTaskComponent,
  MarketingSaleagreementQuarterProgressComponent,
  MarketingSalereqEditProvisAgreementComponent,
  MarketingSaleagreementEditHospitalQuarterComponent,
  MarketingSaleagreementHospitalQuarterComponent,
  MarketingSaleagreementHospitalPromoteComponent,
  MarketingInvoiceBorrowTicketComponent,
  DeployComponent,
  MarketingSalereqHxDataComponent,
  MarketingSalereqBatchSelectComponent,
  MarketingSalereqEditQuantityComponent,
  MarketingSalereqRepaymentListComponent,
  MarketingInvoiceJzpzGenerateComponent,
  MarketingSalereqYsbOrderComponent,
  MarketingSalereqDetailCodeComponent,
  MarketingSalereqSalesReturnCodeComponent,
  MarketingCustomerContactChangeLogComponent,
  MarketingUnderwritingTaskEditComponent,
  MarketingUnderwritingTaskViewComponent,
  MarketingUnderwritingTaskDtlEditComponent,
  MarketingUnderwritingTaskDeliveryDtlComponent,
  MarketingPricePriceAdjustmentComponent,
  MarketingPriceAdjustmentLogComponent,
  MarketingPriceScopeDataComponent,
  MarketingPriceAffectDataComponent,
  MarketingBorrowingAgreementAdjustmentComponent,
  MarketingBorrowingAgreementEditComponent,
  MarketingSalereqDiscountDetailComponent,
  MarketingSalereqDiscountAddComponent,
  MarketingUnderwritingTaskCancelComponent,
  MarketingSalerecordPriceAdjustmentComponent,
  MarketingSalerecordPriceAdjustmentLogComponent,
  MarketingSalereqOrderOccupancyListComponent,
  MarketingSaleagreementDeliveryDetailComponent,
  MarketingSalereqDispatchListComponent,
  MarketingSalereqFhdBatchSelectComponent,
  MarketingSalereqGoodsAwaitingReturnListComponent,
  MarketingShipAddressEditComponent,
  MarketingSalereqEditWarehouseAddressComponent
];

@NgModule({
  imports: [
    SharedModule,
    MarketingRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class MarketingModule { }
