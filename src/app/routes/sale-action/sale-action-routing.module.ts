import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BasisCustomerVisitComponent } from './customer-visit/list/list.component';
import { BasisHospitalVisitComponent } from './hospital-visit/list/list.component';
import { BasisEvectionComponent } from './evection/list/list.component';
import { BasisEvectionViewComponent } from './evection/view/view.component';
import { BasisConferenceComponent } from './conference/list/list.component';
import { BasisConferenceViewComponent } from './conference/view/view.component';
import { BasisHospitalExploitComponent } from './hospital-exploit/list/list.component';
import { SaleActionHospitalExploitViewComponent } from './hospital-exploit/view/view.component';
import { SaleActionBusinessVisitListComponent } from './business-visit/list/list.component';
import { SaleActionTerminalVisitListComponent } from './terminal-visit/list/list.component';
import { SaleActionOutgoingAnagementComponent } from './outgoing-anagement/list/list.component';
import { SaleActionHospitalHelpComponent } from './hospital-help/list/list.component';
import { SaleActionHospitalHelpViewComponent } from './hospital-help/view/view.component';
import { SaleActionTwoRateListComponent } from './two-rate/list/list.component';


const routes: Routes = [
  {
    path: 'customer-visit',
    data: { title: '客户拜访' },
    component: BasisCustomerVisitComponent,
  },
  {
    path: 'hospital-visit',
    data: { title: '医院拜访' },
    component: BasisHospitalVisitComponent,
  },
  {
    path: 'evection-plan',
    data: { title: '出差管理' },
    component: BasisEvectionComponent,
  },
  {
    path: 'evection-plan/:id',
    data: { title: '出差管理-查看', reuse: true },
    component: BasisEvectionViewComponent,
  },
  {
    path: 'conference',
    data: { title: '会议申请' },
    component: BasisConferenceComponent,
  },
  {
    path: 'conference/:id',
    data: { title: '会议申请-查看', reuse: true },
    component: BasisConferenceViewComponent,
  },
  {
    path: 'hospital-exploit',
    data: { title: '终端开发' },
    component: BasisHospitalExploitComponent,
  },
  {
    path: 'hospital-exploit/:id',
    data: { title: '终端开发-查看', reuse: true },
    component: SaleActionHospitalExploitViewComponent,
  },
  {
    path: 'business-visit',
    data: { title: '商业拜访' },
    component: SaleActionBusinessVisitListComponent,
  },
  {
    path: 'terminal-visit',
    data: { title: '终端拜访' },
    component: SaleActionTerminalVisitListComponent,
  },
  {
    path: 'outgoing-anagement',
    data: { title: '外出管理' },
    component: SaleActionOutgoingAnagementComponent,
  },
  {
    path: 'hospital-help',
    data: { title: '医院协访管理' },
    component: SaleActionHospitalHelpComponent,
  },
  {
    path: 'hospital-help/:id',
    data: { title: '医院协访管理-查看', reuse: true },
    component: SaleActionHospitalHelpViewComponent,
  },
  {
    path: 'two-rate',
    data: { title: '两率表管理' },
    component: SaleActionTwoRateListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BasisRoutingModule { }
