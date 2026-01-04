import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BehavioralIndicatorReleaseBehavioTargetListComponent } from './release-behavio-target/list/list.component';

const routes: Routes = [
  {
    path: 'release-behavio-target',
    data: { title: 'OTC自营指标管理' },
    component: BehavioralIndicatorReleaseBehavioTargetListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class behavioralIndicatorRoutingModule {}
