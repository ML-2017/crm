import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MainDataBusinessManageListComponent } from './business-manage/list/list.component';
import { MainDataTerminalManageListComponent } from './terminal-manage/list/list.component';
import { MainDataBusinessMaintenanceListComponent } from './business-maintenance/list/list.component';
import { MainDataCommerceStockListComponent } from './commerce-stock/list/list.component';
import { MainDataQualificationManagementComponent } from './qualification-management/list/list.component';
import { MainDataSectionOfficeListComponent } from './section-office/list/list.component';
import { MainDataDoctorsListComponent } from './doctors/list/list.component';
import { MainDataHospitalChangeComponent } from './hospital-change/list/list.component';
import { MainDataDoctorChangeComponent } from './doctor-change/list/list.component';
import { BusinessMlistViewComponent } from './business-manage/view/view.component';

const routes: Routes = [
  { path: 'business-manage', data: { title: '商业管理' }, component: MainDataBusinessManageListComponent },
  { path: 'terminal-manage', data: { title: '终端管理' }, component: MainDataTerminalManageListComponent },
  { path: 'business-maintenance', data: { title: '二级商业维护' }, component: MainDataBusinessMaintenanceListComponent },
  { path: 'commerce-stock', data: { title: '商业库存管理' }, component: MainDataCommerceStockListComponent },
  { path: 'qualification-management', data: { title: '资质认定管理' }, component: MainDataQualificationManagementComponent },
  { path: 'section-office', data: { title: '科室大数据管理' }, component: MainDataSectionOfficeListComponent },
  { path: 'doctors', data: { title: '医生大数据管理' }, component: MainDataDoctorsListComponent },
  { path: 'hospital-change', data: { title: '医院变更申请' }, component: MainDataHospitalChangeComponent },
  { path: 'doctor-change', data: { title: '医生变更申请' }, component: MainDataDoctorChangeComponent },
  { path: 'business-manage/:id', data: { title: '商业公司-查看', reuse: true }, component: BusinessMlistViewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainDataRoutingModule { }
