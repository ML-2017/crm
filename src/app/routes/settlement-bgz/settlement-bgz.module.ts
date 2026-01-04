import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { SettlementBgzRoutingModule } from './settlement-bgz-routing.module';
import { SettlementApplyBgzCreateFhdDetailComponent } from './apply-bgz/create-fhd-detail/create-fhd-detail.component';
import { SettlementDeptBalanceListComponent } from './dept-balance/list/list.component';
import { SettlementDeptBalanceEditComponent } from './dept-balance/edit/edit.component';
import { SettlementDeptBalanceDetailListComponent } from './dept-balance/detail-list/detail-list.component';
import { SettlementGoodsUnitpriceListComponent } from './goods-unitprice/list/list.component';
import { SettlementApplyBgzListComponent } from './apply-bgz/list/list.component';
import { SettlementApplyBgzEditComponent } from './apply-bgz/edit/edit.component';
import { SettlementApplyBgzViewComponent } from './apply-bgz/view/view.component';
import { SettlementApplyBgzFhdDetailComponent } from './apply-bgz/fhd-detail/fhd-detail.component';
import { SettlementApplyBgzEditFhdDetailComponent } from './apply-bgz/edit-fhd-detail/edit-fhd-detail.component';
import { SettlementApplyBgzCostDetailComponent } from './apply-bgz/cost-detail/cost-detail.component';
import { SettlementApplyBgzPayDetailComponent } from './apply-bgz/pay-detail/pay-detail.component';
import { SettlementApplyBgzEditCostDetailComponent } from './apply-bgz/edit-cost-detail/edit-cost-detail.component';
import { SettlementApplyBgzEditPayDetailComponent } from './apply-bgz/edit-pay-detail/edit-pay-detail.component';
import { SettlementBgzGoodsUnitpriceEditComponent } from './goods-unitprice/edit/edit.component';
import { SettlementBgzCostTypeListComponent } from './cost-type/list/list.component';
import { SettlementBgzCostTypeEditComponent } from './cost-type/edit/edit.component';
import { SettlementBgzGoodsUnitpriceBatchCreateComponent } from './goods-unitprice/batch-create/batch-create.component';
import { SettlementBgzReceivablesDetailListComponent } from './receivables-detail/list/list.component';
import { SettlementBgzApplyBgzCreateChargebackDetailComponent } from './apply-bgz/create-chargeback-detail/create-chargeback-detail.component';
import { SettlementApplyBgzEditReserveComponent } from './apply-bgz/edit-reserve/edit-reserve.component';

const COMPONENTS = [
  SettlementApplyBgzListComponent,
  SettlementApplyBgzFhdDetailComponent,
  SettlementApplyBgzCostDetailComponent,
  SettlementApplyBgzPayDetailComponent,
  SettlementApplyBgzEditCostDetailComponent,
  SettlementApplyBgzEditPayDetailComponent,
  SettlementDeptBalanceListComponent,
  SettlementDeptBalanceDetailListComponent,
  SettlementGoodsUnitpriceListComponent,
  SettlementBgzCostTypeListComponent,
  SettlementBgzReceivablesDetailListComponent,
  SettlementBgzApplyBgzCreateChargebackDetailComponent];
const COMPONENTS_NOROUNT = [
  SettlementApplyBgzEditComponent,
  SettlementApplyBgzViewComponent,
  SettlementApplyBgzEditFhdDetailComponent,
  SettlementApplyBgzCreateFhdDetailComponent,
  SettlementDeptBalanceEditComponent,
  SettlementBgzGoodsUnitpriceEditComponent,
  SettlementBgzCostTypeEditComponent,
  SettlementDeptBalanceDetailListComponent,
  SettlementBgzGoodsUnitpriceBatchCreateComponent,
  SettlementApplyBgzEditReserveComponent];

@NgModule({
  imports: [
    SharedModule,
    SettlementBgzRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class SettlementBgzModule { }
