import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { KernelBoardComponent } from './kernel/kernel.board';
import { DeptBoardComponent } from './dept/dept.board';
import { DeptProductBoardComponent } from './dept-product/dept-product.board';
import { WeightProductBoardComponent } from './weight-product/weight-product.board';
import { ProductBoardComponent } from './product/product.board';
import { PureMarketBoardComponent } from './pure-market/pure-market.board';
import { VisitMarketBoardComponent } from './visit-market/visit-market.board';

const routes: Routes = [
  {
    path: 'kernel',
    data: { title: '中心驾驶舱' },
    component: KernelBoardComponent,
  },
  {
    path: 'dept/:id',
    data: { title: '部门驾驶舱' },
    component: DeptBoardComponent,
  },
  {
    path: 'dept-product/:id',
    data: { title: '部门重点产品驾驶舱' },
    component: DeptProductBoardComponent,
  },
  {
    path: 'weight-product',
    data: { title: '重点产品驾驶舱' },
    component: WeightProductBoardComponent,
  },
  {
    path: 'product/:id',
    data: { title: '产品销售驾驶舱' },
    component: ProductBoardComponent,
  },
  {
    path: 'pure-market',
    data: { title: '纯销看板' },
    component: PureMarketBoardComponent,
  },
  {
    path: 'visit-market',
    data: { title: '销售行为看板' },
    component: VisitMarketBoardComponent,
  },];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BoardsRoutingModule { }
