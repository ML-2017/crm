import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { DiscountRoutingModule } from './discount-routing.module';
import { DiscountSumListComponent } from './sum/list/list.component';
import { DiscountSumViewComponent } from './sum/view/view.component';
import { DiscountSumDtlListComponent } from './sum/dtl-list/dtl-list.component';
import { DiscountSumEditComponent } from './sum/edit/edit.component';
import { DiscountSaleBookListComponent } from './sale-book/list/list.component';
import { DiscountSaleBookRechargeComponent } from './sale-book/recharge/recharge.component';
import { DiscountSaleBookEditComponent } from './sale-book/edit/edit.component';
import { DiscountSaleBookBatchAuditComponent } from './sale-book/batch-audit/batch-audit.component';
import { DiscountSaleBookDetailListComponent } from './sale-book/detail-list/detail-list.component';
import { DiscountHospitalReservationListComponent } from "./hospital-reservation/list/list.component";
import { DiscountSaleBookDetailTableListComponent } from './sale-book-detail/list/list.component';
import { DiscountGenerateTicketBargainListComponent } from './generate-ticket-bargain/list/list.component';
import { DiscountGenerateTicketBargainImportTicketDiscountListComponent } from './generate-ticket-bargain/import-ticket-discount/list.component';
import { DiscountGenerateTicketBargainAffirmTicketDiscountListComponent } from './generate-ticket-bargain/affirm-ticket-discount/list.component';
import { DiscountGenerateTicketBargainRecordLedgerListComponent } from './generate-ticket-bargain/record-ledger/list.component';
import { DiscountGenerateTicketBargainBusinessDataEditComponent } from './generate-ticket-bargain/business-data-edit/edit.component';
import { DiscountGenerateTicketBargainGoodsDataEditComponent } from './generate-ticket-bargain/goods-data-edit/edit.component';
import { DiscountGenerateTicketBargainTerminalDataEditComponent } from './generate-ticket-bargain/terminal-data-edit/edit.component';
import { DiscountGenerateTicketBargainAdjustDeptEditComponent } from './generate-ticket-bargain/adjust-dept/edit.component';
import { DiscountGenerateTicketStockListComponent } from './generate-ticket-stock/list/list.component';
import { DiscountGenerateTicketStockImportTicketDiscountListComponent } from './generate-ticket-stock/import-ticket-discount/list.component';
import { DiscountGenerateTicketStockAffirmTicketDiscountListComponent } from './generate-ticket-stock/affirm-ticket-discount/list.component';
import { DiscountGenerateTicketStockRecordLedgerListComponent } from './generate-ticket-stock/record-ledger/list.component';
import { DiscountTicketDiscountLedgerListComponent } from './ticket-discount-ledger/list/list.component';
import { DiscountTicketDiscountLedgerEditComponent } from './ticket-discount-ledger/edit/edit.component';
import { DiscountTicketDiscountLedgerDtlListComponent } from './ticket-discount-ledger/dtl-list/dtl-list.component';
import { DiscountTicketDiscountLedgerRechargeComponent } from './ticket-discount-ledger/recharge/recharge.component';
import { DiscountTicketDiscountDetailsPriceListComponent } from './ticket-discount-details-price/list/list.component';
import { DiscountTicketDiscountDetailsStockListComponent } from './ticket-discount-details-stock/list/list.component';

const COMPONENTS = [
  DiscountSumListComponent,
  DiscountSumDtlListComponent,
  DiscountSaleBookListComponent,
  DiscountSaleBookDetailTableListComponent,
  DiscountGenerateTicketBargainListComponent,
  DiscountGenerateTicketStockListComponent,
  DiscountTicketDiscountLedgerListComponent,
  DiscountTicketDiscountDetailsPriceListComponent,
  DiscountTicketDiscountDetailsStockListComponent];

const COMPONENTS_NOROUNT = [
  DiscountSumViewComponent,
  DiscountSumDtlListComponent,
  DiscountSumEditComponent,
  DiscountSaleBookRechargeComponent,
  DiscountSaleBookEditComponent,
  DiscountSaleBookBatchAuditComponent,
  DiscountSaleBookDetailListComponent,
  DiscountHospitalReservationListComponent,
  DiscountGenerateTicketBargainImportTicketDiscountListComponent,
  DiscountGenerateTicketBargainAffirmTicketDiscountListComponent,
  DiscountGenerateTicketBargainRecordLedgerListComponent,
  DiscountGenerateTicketBargainBusinessDataEditComponent,
  DiscountGenerateTicketBargainGoodsDataEditComponent,
  DiscountGenerateTicketBargainTerminalDataEditComponent,
  DiscountGenerateTicketBargainAdjustDeptEditComponent,
  DiscountGenerateTicketStockImportTicketDiscountListComponent,
  DiscountGenerateTicketStockAffirmTicketDiscountListComponent,
  DiscountGenerateTicketStockRecordLedgerListComponent,
  DiscountTicketDiscountLedgerEditComponent,
  DiscountTicketDiscountLedgerDtlListComponent,
  DiscountTicketDiscountLedgerRechargeComponent];

@NgModule({
  imports: [
    SharedModule,
    DiscountRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class DiscountModule { }
