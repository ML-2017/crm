import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { FlowRoutingModule } from './flow-routing.module';
import { FlowImportComponent } from './import/import.component';
import { FlowCleanComponent } from './clean/clean.component';
import { FlowConfirmComponent } from './confirm/confirm.component';
import { FlowConfirmSpecifyFhdComponent } from './confirm/specify-fhd/specify-fhd.component';
import { FlowDrugflowListComponent } from './drugflow/list/list.component';
import { FlowDrugflowEditComponent } from './drugflow/edit/edit.component';
import { FlowDrugflowViewComponent } from './drugflow/view/view.component';
import { FlowDrugflowformalListComponent } from './drugflowformal/list/list.component';
import { FlowDrugflowformalEditComponent } from './drugflowformal/edit/edit.component';
import { FlowDrugflowverifyListComponent } from './drugflowverify/list/list.component';
import { FlowDrugflowverifyEditComponent } from './drugflowverify/edit/edit.component';
import { FlowDrugflowverifyViewComponent } from './drugflowverify/view/view.component';
import { FlowDrugflowDetailEditComponent } from './drugflow/detail-edit/detail-edit.component';
import { FlowTableHeadListComponent } from './table-head/list/list.component';
import { FlowTableHeadEditComponent } from './table-head/edit/edit.component';
import { FlowCompanyListComponent } from './company/list/list.component';
import { FlowCompanyEditComponent } from './company/edit/edit.component';
import { FlowProductSpecListComponent } from './product-spec/list/list.component';
import { FlowProductSpecEditComponent } from './product-spec/edit/edit.component';
import { FlowTerminalListComponent } from './terminal/list/list.component';
import { FlowTerminalEditComponent } from './terminal/edit/edit.component';
import { FlowCalculateUnitListComponent } from './calculate-unit/list/list.component';
import { FlowCalculateUnitEditComponent } from './calculate-unit/edit/edit.component';
import { FlowMultImportListComponent } from './mult-import/list/list.component';
import { FlowMultImportTwoFlowDetailComponent } from './mult-import/two-flow-detail/list.component';
import { FlowBusinessConnectionListComponent } from './business-connection/list/list.component';
import { FlowBatchVerifyComponent } from './confirm/batch-verify/batch-verify.component';
import { FlowBusinessConnectionEditComponent } from './business-connection/eidt/edit.component';
import { FlowSalesFlowListComponent } from './sales-flow/list/list.component';
import { FlowCompPurchaseListComponent } from './comp-purchase/list/list.component';
import { FlowPurchaseListComponent } from './purchase/list/list.component';
import { FlowSalesListComponent } from './sales/list/list.component';
import { FlowSalesBatchVerifyComponent } from './sales/batch-verify/batch-verify.component';
import { FlowInventoryListComponent } from './inventory/list/list.component';
import { FlowAccountBookListComponent } from './account-book/list/list.component';
import { FlowAccountBookEditComponent } from './account-book/edit/edit.component';
import { FlowWarehousingRegistrationListComponent } from './warehousing-registration/list/list.component';
import { FlowWarehousingRegistrationEditComponent } from './warehousing-registration/edit/edit.component';
import { FlowAccountBookRecountComponent } from './account-book/recount/recount.component';
import { FlowDataCorrectionComponent } from './data-correction/data-correction.component';
const COMPONENTS = [
  FlowImportComponent,
  FlowCleanComponent,
  FlowConfirmComponent,
  FlowDrugflowListComponent,
  FlowDrugflowformalListComponent,
  FlowDrugflowverifyListComponent,
  FlowTableHeadListComponent,
  FlowCompanyListComponent,
  FlowProductSpecListComponent,
  FlowTerminalListComponent,
  FlowCalculateUnitListComponent,
  FlowMultImportListComponent,
  FlowBusinessConnectionListComponent,
  FlowSalesFlowListComponent,
  FlowCompPurchaseListComponent,
  FlowPurchaseListComponent,
  FlowSalesListComponent,
  FlowInventoryListComponent,
  FlowAccountBookListComponent,
  FlowWarehousingRegistrationListComponent
];
const COMPONENTS_NOROUNT = [
  FlowConfirmSpecifyFhdComponent,
  FlowDrugflowEditComponent,
  FlowDrugflowViewComponent,
  FlowDrugflowverifyViewComponent,
  FlowDrugflowformalEditComponent,
  FlowDrugflowverifyEditComponent,
  FlowDrugflowDetailEditComponent,
  FlowTableHeadEditComponent,
  FlowCompanyEditComponent,
  FlowProductSpecEditComponent,
  FlowTerminalEditComponent,
  FlowCalculateUnitEditComponent,
  FlowMultImportTwoFlowDetailComponent,
  FlowBatchVerifyComponent,
  FlowBusinessConnectionEditComponent,
  FlowSalesBatchVerifyComponent,
  FlowAccountBookEditComponent,
  FlowWarehousingRegistrationEditComponent,
  FlowAccountBookRecountComponent,
  FlowDataCorrectionComponent
];

@NgModule({
  imports: [SharedModule, FlowRoutingModule],
  declarations: [...COMPONENTS, ...COMPONENTS_NOROUNT],
  entryComponents: COMPONENTS_NOROUNT,
})
export class FlowModule { }
