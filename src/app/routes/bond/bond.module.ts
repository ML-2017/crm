import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { BondRoutingModule } from './bond-routing.module';
import { BondListListComponent } from './list/list/list.component';
import { BondListEditComponent } from './list/edit/edit.component';
import { BondListDtlListComponent } from './list/dtl-list/dtl-list.component';
import { BondListEditDtlComponent } from './list/edit-dtl/edit-dtl.component';
import { BondAccountsDetailListComponent } from './accounts-detail/list/list.component';
import { BondGSDetailListComponent } from './gs-detail/list/list.component';
import { BondTransferEditComponent } from './list/transfer-edit/edit.component';
import { BondRefundEditComponent } from './list/refund-edit/edit.component';
const COMPONENTS = [
  BondListListComponent,
  BondListDtlListComponent,
  BondAccountsDetailListComponent,
  BondGSDetailListComponent];
const COMPONENTS_NOROUNT = [
  BondListEditComponent,
  BondListEditDtlComponent,
  BondTransferEditComponent,
  BondRefundEditComponent];

@NgModule({
  imports: [
    SharedModule,
    BondRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class BondModule { }
