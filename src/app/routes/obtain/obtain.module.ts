import { NgModule } from '@angular/core';
import { SharedModule } from '@shared/shared.module';
import { ObtainRoutingModule } from './obtain-routing.module';
import { ObtainIntersetRateListComponent } from './interset-rate/list/list.component';
import { ObtainIntersetRateEditComponent } from './interset-rate/edit/edit.component';
import { ObtainQuotaListComponent } from './quota/list/list.component';
import { ObtainQuotaEditComponent } from './quota/edit/edit.component';
import { ObtainQuotaChangeComponent } from './quota/change/change.component';
import { ObtainQuotaChangeListComponent } from './quota/changeList/change-list.component';
import { ObtainQuotaBookListComponent } from './quota-book/list/list.component';
import { ObtainQuotaBookEditComponent } from './quota-book/edit/edit.component';
import { ObtainQuotaBookDetailComponent } from './quota-book/detail/detail.component';
import { ObtainQuotaBookBookLogComponent } from './quota-book/book-log/book-log.component';
import { ObtainQuotaBookCenterSetComponent } from './quota-book/center-set/center-set.component';
import { ObtainJzdlbListComponent } from './jzdlb/list/list.component';
import { ObtainJzdlbViewComponent } from './jzdlb/view/view.component';
import { ObtainHkdlbListComponent } from './hkdlb/list/list.component';
import { ObtainHkdlbViewComponent } from './hkdlb/view/view.component';
import { ObtainJzhkylbListComponent } from './jzhkylb/list/list.component';
import { ObtainJzhkhzbListComponent } from './jzhkhzb/list/list.component';
import { ObtainInterestDetailListComponent } from './interest-detail/list/list.component';
import { ObtainInterestCalculateListComponent } from './interest-calculate/list/list.component';
import { ObtainCustomerBalanceSheetListComponent } from './customer-balance-sheet/list/list.component';
import { ObtainFundBalanceListComponent } from './fund-balance/list/list.component';
import { ObtainStandingStockListComponent } from './standing-stock/list/list.component';
import { ObtainZjyebAdvancedQueryComponent } from './fund-balance/advanced-query/advanced-query.component';
import { ObtainInterestFreeListComponent } from './interest-free/list/list.component';
import { ObtainInterestFreeEditComponent } from './interest-free/edit/edit.component';
import { ObtainJzdlbUpdateCreatorComponent } from './jzdlb/update-creator/update-creator.component';

const COMPONENTS = [
  ObtainIntersetRateListComponent,
  ObtainQuotaListComponent,
  ObtainQuotaBookListComponent,
  ObtainQuotaBookDetailComponent,
  ObtainQuotaBookBookLogComponent,
  ObtainJzdlbListComponent,
  ObtainHkdlbListComponent,
  ObtainJzhkylbListComponent,
  ObtainJzhkhzbListComponent,
  ObtainInterestDetailListComponent,
  ObtainInterestCalculateListComponent,
  ObtainCustomerBalanceSheetListComponent,
  ObtainFundBalanceListComponent,
  ObtainStandingStockListComponent,
  ObtainInterestFreeListComponent];
const COMPONENTS_NOROUNT = [
  ObtainIntersetRateEditComponent,
  ObtainQuotaEditComponent,
  ObtainQuotaChangeComponent,
  ObtainQuotaChangeListComponent,
  ObtainQuotaBookBookLogComponent,
  ObtainQuotaBookDetailComponent,
  ObtainQuotaBookEditComponent,
  ObtainQuotaBookCenterSetComponent,
  ObtainJzdlbViewComponent,
  ObtainHkdlbViewComponent,
  ObtainZjyebAdvancedQueryComponent,
  ObtainInterestFreeEditComponent,
  ObtainJzdlbUpdateCreatorComponent];

@NgModule({
  imports: [
    SharedModule,
    ObtainRoutingModule
  ],
  declarations: [
    ...COMPONENTS,
    ...COMPONENTS_NOROUNT
  ],
  entryComponents: COMPONENTS_NOROUNT
})
export class ObtainModule { }
