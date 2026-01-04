import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { InquireFpInfoListComponent } from './fpInfo/list/list.component';
import { InquireLogisticsListComponent } from './logistics/list/list.component';
import { RegulatoryCodeListComponent } from './regulatory-code/list/list.component';

const routes: Routes = [
  {
    path: 'fpInfo',
    data: { title: '发票邮寄信息' },
    component: InquireFpInfoListComponent,
  },
  {
    path: 'logistics',
    data: { title: '物流信息查询' },
    component: InquireLogisticsListComponent,
  },
  {
    path: 'regulatory-code',
    data: { title: '监管码上传查询' },
    component: RegulatoryCodeListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InquireRoutingModule {}
