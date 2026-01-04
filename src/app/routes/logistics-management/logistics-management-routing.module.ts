import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LogisticsManagementLogisticsTagsListComponent } from './logistics-tags/list/list.component';
import { LogisticsManagementFeeExemptionListComponent } from './fee-exemption/list/list.component';
import { LogisticsManagementLogisticsHandoverListComponent } from './logistics-handover/list/list.component';


const routes: Routes = [
  {
    path: 'logistics-tags',
    data: { title: '物流标签' },
    component: LogisticsManagementLogisticsTagsListComponent,
  },
  {
    path: 'fee-exemption',
    data: { title: '送货上门费用豁免明细' },
    component: LogisticsManagementFeeExemptionListComponent,
  },
  {
    path: 'logistics-handover',
    data: { title: '物流交接单' },
    component: LogisticsManagementLogisticsHandoverListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LogisticsManagementRoutingModule { }
