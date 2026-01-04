import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { IndustryTerminalListComponent } from './terminal/list/list.component';

const routes: Routes = [
  {
    path: 'terminal',
    data: { title: '终端大数据' },
    component: IndustryTerminalListComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IndustryRoutingModule {}
