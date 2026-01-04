import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { LogisticsManagementRoutingModule } from './logistics-management-routing.module';
import { LogisticsManagementLogisticsTagsListComponent } from './logistics-tags/list/list.component';
import { LogisticsManagementLogisticsTagsBatchGenerateComponent } from './logistics-tags/batch-generate/batch-generate.component';
import { LogisticsManagementFeeExemptionListComponent } from './fee-exemption/list/list.component';
import { LogisticsManagementFeeExemptionEditComponent } from './fee-exemption/edit/edit.component';
import { LogisticsManagementFeeExemptionBindGoodsComponent } from './fee-exemption/bind-goods/bind-goods.component';
import { LogisticsManagementFeeExemptionBindProductsComponent } from './fee-exemption/bind-products/bind-products.component';
import { LogisticsManagementLogisticsHandoverListComponent } from './logistics-handover/list/list.component';
import { LogisticsManagementPrintHandoverComponent } from './logistics-handover/print/print.component';
import { LogisticsManagementHandoverCheckSingle } from './logistics-handover/print/handover-check-single';

const COMPONENTS = [
  LogisticsManagementLogisticsTagsListComponent,
  LogisticsManagementFeeExemptionListComponent,
  LogisticsManagementLogisticsHandoverListComponent,
];
const COMPONENTS_NOROUNT = [
  LogisticsManagementLogisticsTagsBatchGenerateComponent,
  LogisticsManagementFeeExemptionEditComponent,
  LogisticsManagementFeeExemptionBindGoodsComponent,
  LogisticsManagementFeeExemptionBindProductsComponent,
  LogisticsManagementPrintHandoverComponent,
  LogisticsManagementHandoverCheckSingle,
];

@NgModule({
  imports: [
    SharedModule,
    LogisticsManagementRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class LogisticsManagementModule { }
