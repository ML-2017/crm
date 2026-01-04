import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FlowImportComponent } from './import/import.component';
import { FlowCleanComponent } from './clean/clean.component';
import { FlowConfirmComponent } from './confirm/confirm.component';
import { FlowDrugflowListComponent } from './drugflow/list/list.component';
import { FlowDrugflowViewComponent } from './drugflow/view/view.component';
import { FlowDrugflowformalListComponent } from './drugflowformal/list/list.component';
import { FlowDrugflowverifyListComponent } from './drugflowverify/list/list.component';
import { FlowDrugflowverifyViewComponent } from './drugflowverify/view/view.component';
import { FlowTableHeadListComponent } from './table-head/list/list.component';
import { FlowCompanyListComponent } from './company/list/list.component';
import { FlowTerminalListComponent } from './terminal/list/list.component';
import { FlowProductSpecListComponent } from './product-spec/list/list.component';
import { FlowCalculateUnitListComponent } from './calculate-unit/list/list.component';
import { FlowMultImportListComponent } from './mult-import/list/list.component';
import { FlowBusinessConnectionListComponent } from './business-connection/list/list.component';
import { FlowSalesFlowListComponent } from './sales-flow/list/list.component';
import { FlowCompPurchaseListComponent } from './comp-purchase/list/list.component';
import { FlowPurchaseListComponent } from './purchase/list/list.component';
import { FlowSalesListComponent } from './sales/list/list.component';
import { FlowInventoryListComponent } from './inventory/list/list.component';
import { FlowAccountBookListComponent } from './account-book/list/list.component';
import { FlowWarehousingRegistrationListComponent } from './warehousing-registration/list/list.component';

const routes: Routes = [
  {
    path: 'import',
    data: { title: '流向导入' },
    component: FlowImportComponent,
  },
  { path: 'clean', data: { title: '流向清洗' }, component: FlowCleanComponent },
  {
    path: 'confirm',
    data: { title: '流向归属确认' },
    component: FlowConfirmComponent,
  },
  {
    path: 'import',
    data: { title: '流向导入' },
    component: FlowDrugflowListComponent,
  },
  {
    path: 'import/:id',
    data: { title: '流向导入-查看', reuse: true },
    component: FlowDrugflowViewComponent,
  },
  {
    path: 'mult-import',
    data: { title: '多级流向导入' },
    component: FlowMultImportListComponent,
  },
  {
    path: 'drugflowformal',
    data: { title: '正式流向' },
    component: FlowDrugflowformalListComponent,
  },
  {
    path: 'drugflowverify',
    data: { title: '流向核实' },
    component: FlowDrugflowverifyListComponent,
  },
  {
    path: 'drugflowverify/:id',
    data: { title: '流向核实-查看', reuse: true },
    component: FlowDrugflowverifyViewComponent,
  },
  {
    path: 'table-head',
    data: { title: '智能表头' },
    component: FlowTableHeadListComponent,
  },
  {
    path: 'company',
    data: { title: '商业公司' },
    component: FlowCompanyListComponent,
  },
  {
    path: 'terminal',
    data: { title: '智能终端' },
    component: FlowTerminalListComponent,
  },
  {
    path: 'product-spec',
    data: { title: '产品规格' },
    component: FlowProductSpecListComponent,
  },
  {
    path: 'calculate-unit',
    data: { title: '计量单位' },
    component: FlowCalculateUnitListComponent,
  },
  {
    path: 'business-connection',
    data: { title: '商业直连管理' },
    component: FlowBusinessConnectionListComponent,
  },
  {
    path: 'sales-flow',
    data: { title: '销售流向' },
    component: FlowSalesFlowListComponent,
  },
  {
    path: 'comp-purchase',
    data: { title: '商业购进' },
    component: FlowCompPurchaseListComponent,
  },
  {
    path: 'purchase',
    data: { title: '原始流向-购进(月)' },
    component: FlowPurchaseListComponent,
  },
  {
    path: 'sales',
    data: { title: '原始流向-销售(月)' },
    component: FlowSalesListComponent,
  },
  {
    path: 'inventory',
    data: { title: '原始流向-库存(月)' },
    component: FlowInventoryListComponent,
  },
  {
    path: 'account-book',
    data: { title: '进销存台账' },
    component: FlowAccountBookListComponent,
  },
  {
    path: 'warehousing-registration',
    data: { title: '其他出入库登记' },
    component: FlowWarehousingRegistrationListComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlowRoutingModule { }
