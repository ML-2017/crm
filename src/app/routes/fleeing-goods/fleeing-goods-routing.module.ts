import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FleeingGoodsApplyListComponent } from './apply/list/list.component';
import { FleeingGoodsApplyViewComponent } from './apply/view/view.component';
import { FleeingGoodsDisposeListComponent } from './dispose/list/list.component';
import { FleeingGoodsDisposeViewComponent } from './dispose/view/view.component';
import { FleeingGoodsRegisterListComponent } from './register/list/list.component';


const routes: Routes = [
  { path: 'apply', data: { title: '窜货申请' }, component: FleeingGoodsApplyListComponent },
  { path: 'apply/:id', data: { title: '窜货申请-查看', reuse: true }, component: FleeingGoodsApplyViewComponent },
  { path: 'dispose', data: { title: '窜货处理' }, component: FleeingGoodsDisposeListComponent },
  { path: 'dispose/:id', data: { title: '窜货处理-查看', reuse: true }, component: FleeingGoodsDisposeViewComponent },
  { path: 'register', data: { title: '窜货登记表' }, component: FleeingGoodsRegisterListComponent }
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FleeingGoodsRoutingModule { }
