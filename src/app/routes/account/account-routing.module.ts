import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AccountIndividualCenterComponent } from './individual-center/individual-center.component';

const routes: Routes = [
  { path: 'individual-center', data: { title: '个人中心' }, component: AccountIndividualCenterComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule { }
