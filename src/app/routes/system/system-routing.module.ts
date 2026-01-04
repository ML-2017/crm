import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ApprovalStreamListComponent } from './approval-stream/list/list.component';
import { ApprovalStreamViewComponent } from './approval-stream/view/view.component';
import { DdlListComponent } from './ddl/list/list.component';
import { SettingListComponent } from './setting/list/list.component';
import { CustomerMigrateListComponent } from './customer-migrate/list/list.component';
import { SystemDeptSettingListComponent } from './dept-setting/list/list.component';
import { SystemBusinessGroupListComponent } from './business-group/list/list.component';

const routes: Routes = [
  { path: 'approval-stream', data: { title: '审批流' }, component: ApprovalStreamListComponent },
  { path: 'approval-stream/:id', data: { title: '审批流-查看', reuse: true }, component: ApprovalStreamViewComponent },
  { path: 'ddl', data: { title: '系统选项' }, component: DdlListComponent },
  { path: 'setting', data: { title: '系统设置' }, component: SettingListComponent },
  { path: 'customer-migrate', data: { title: '资料转移' }, component: CustomerMigrateListComponent },
  { path: 'dept-setting', data: { title: '部门设置' }, component: SystemDeptSettingListComponent },
  { path: 'business-group', data: { title: '事业群设置' }, component: SystemBusinessGroupListComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SystemRoutingModule { }
